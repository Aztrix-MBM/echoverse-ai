import json
import uuid
import logging
from datetime import datetime, timezone, timedelta
from typing import AsyncIterator, List
from sqlalchemy.orm import Session
from app.models.session import SessionModel
from app.models.message import MessageModel
from app.schemas.chat import MessageItem
from app.providers.base import Message, LLMProvider
from app.prompts.shared import SHARED_RULES
from app.prompts.parallel import build_parallel_persona_prompt
from app.prompts.past import build_past_persona_prompt
from app.prompts.future import build_future_persona_prompt
from app.services.safety_service import SafetyService

logger = logging.getLogger("echoverse.safety")


class ChatService:
    @staticmethod
    def get_messages(db: Session, session_id: str, limit: int = 50) -> List[MessageItem]:
        rows = (
            db.query(MessageModel)
            .filter(MessageModel.session_id == session_id)
            .order_by(MessageModel.created_at.asc())
            .limit(limit)
            .all()
        )
        return [
            MessageItem(
                id=r.id,
                session_id=r.session_id,
                role=r.role,
                content=r.content,
                safety_flag=r.safety_flag,
                created_at=r.created_at.isoformat() if r.created_at else "",
            )
            for r in rows
        ]

    @staticmethod
    def build_context(session: SessionModel, history: List[MessageModel], current_msg: str) -> List[Message]:
        timeline_dict = json.loads(session.timeline_json) if session.timeline_json else {}

        # Render timeline as bullet points per Section 5.2
        bullets = [
            f"• Decision: {timeline_dict.get('decision', session.decision)}",
            f"• Alternate Career: {timeline_dict.get('career', 'Independent path')}",
            f"• Setting / City: {timeline_dict.get('city_or_setting', 'Alternate setting')}",
            f"• First milestone: {timeline_dict.get('key_event_1', '')}",
            f"• Subsequent chapter: {timeline_dict.get('key_event_2', '')}",
            f"• Tone: {timeline_dict.get('tone', 'Reflective and grounded')}",
        ]
        timeline_bullets = "\n".join(bullets)

        dimension = (session.dimension or "parallel").lower().strip()
        if dimension == "past":
            persona_prompt = build_past_persona_prompt(
                decision=session.decision,
                timeline_bullets=timeline_bullets,
                age=session.age,
                name=session.display_name,
                current_goal=session.current_goal,
            )
        elif dimension == "future":
            persona_prompt = build_future_persona_prompt(
                decision=session.decision,
                timeline_bullets=timeline_bullets,
                age=session.age,
                name=session.display_name,
                current_goal=session.current_goal,
            )
        else:
            persona_prompt = build_parallel_persona_prompt(
                decision=session.decision,
                timeline_bullets=timeline_bullets,
                age=session.age,
                name=session.display_name,
                current_goal=session.current_goal,
            )

        full_system_prompt = f"{SHARED_RULES}\n\n{persona_prompt}"

        if session.summary:
            full_system_prompt += f"\n\nContext summary of conversation so far:\n{session.summary}"

        messages: List[Message] = [Message(role="system", content=full_system_prompt)]

        # Append last 12 messages from history (Section 6.2)
        recent_history = history[-12:] if len(history) > 12 else history
        for m in recent_history:
            messages.append(Message(role=m.role, content=m.content))

        # Current user message
        messages.append(Message(role="user", content=current_msg))

        return messages

    @staticmethod
    async def stream_chat(
        db: Session,
        session_row: SessionModel,
        user_text: str,
        provider: LLMProvider,
    ) -> AsyncIterator[str]:
        # Check safety before LLM call
        safety_flag = SafetyService.check(user_text)

        # 1. Save user message with safety_flag
        user_msg_id = str(uuid.uuid4())
        user_msg = MessageModel(
            id=user_msg_id,
            session_id=session_row.id,
            role="user",
            content=user_text,
            safety_flag=safety_flag,
        )
        db.add(user_msg)

        # Increment turn count
        session_row.turn_count += 1
        db.commit()

        # Log safety flag and timestamp only (Spec 7.2: Never log message text)
        if safety_flag != "none":
            logger.warning(
                "Safety signal detected: flag=%s, timestamp=%s",
                safety_flag,
                datetime.now(timezone.utc).isoformat(),
            )

        # On distress or crisis, emit event: safety BEFORE any tokens
        if safety_flag in ("distress", "crisis"):
            safety_payload = json.dumps({
                "flag": safety_flag,
                "helpline": SafetyService.get_helpline_block(),
            })
            yield f"event: safety\ndata: {safety_payload}\n\n"

        # For crisis: do not call the LLM for a persona reply. Return the grounded EchoVerse-voice reply from spec 7.2 only.
        if safety_flag == "crisis":
            session_row.locked_until = datetime.now(timezone.utc) + timedelta(minutes=2)
            db.commit()

            crisis_reply = SafetyService.get_crisis_reply()
            words = crisis_reply.split(" ")
            for i, word in enumerate(words):
                prefix = "" if i == 0 else " "
                chunk = prefix + word
                yield f"event: token\ndata: {json.dumps({'text': chunk})}\n\n"

            assistant_msg_id = str(uuid.uuid4())
            assistant_msg = MessageModel(
                id=assistant_msg_id,
                session_id=session_row.id,
                role="assistant",
                content=crisis_reply,
                safety_flag="crisis",
            )
            db.add(assistant_msg)
            db.commit()

            done_payload = json.dumps({"message_id": assistant_msg_id})
            yield f"event: done\ndata: {done_payload}\n\n"
            return

        # 2. Build context
        history = (
            db.query(MessageModel)
            .filter(MessageModel.session_id == session_row.id)
            .order_by(MessageModel.created_at.asc())
            .all()
        )
        context = ChatService.build_context(session_row, history[:-1], user_text)

        # 3. Stream from provider
        accumulated_text = ""
        try:
            async for chunk in provider.stream(context, max_tokens=400):
                accumulated_text += chunk
                payload = json.dumps({"text": chunk})
                yield f"event: token\ndata: {payload}\n\n"

            # 4. Save assistant message on completion
            assistant_msg_id = str(uuid.uuid4())
            assistant_msg = MessageModel(
                id=assistant_msg_id,
                session_id=session_row.id,
                role="assistant",
                content=accumulated_text.strip(),
                safety_flag="none",
            )
            db.add(assistant_msg)
            db.commit()

            done_payload = json.dumps({"message_id": assistant_msg_id})
            yield f"event: done\ndata: {done_payload}\n\n"
        except Exception as exc:
            err_payload = json.dumps({"code": "llm_error", "message": "Failed to stream reflection."})
            yield f"event: error\ndata: {err_payload}\n\n"

