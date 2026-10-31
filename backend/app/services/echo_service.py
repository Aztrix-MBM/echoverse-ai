import json
import logging
import re
import uuid
from typing import Optional, List
from sqlalchemy.orm import Session
from pydantic import ValidationError

from app.models.session import SessionModel
from app.models.message import MessageModel
from app.models.echo import EchoModel
from app.schemas.echo import EchoSchema
from app.providers.base import LLMProvider, Message, LLMProviderError
from app.providers import get_llm_provider
from app.prompts.echo import ECHO_SYSTEM_PROMPT, build_echo_prompt

logger = logging.getLogger(__name__)


class EchoServiceException(Exception):
    """Exception raised for business and generation errors in EchoService."""

    def __init__(self, code: str, message: str, status_code: int = 400):
        self.code = code
        self.message = message
        self.status_code = status_code
        super().__init__(message)


class EchoService:
    @staticmethod
    def _clean_json_str(raw: str) -> str:
        """Strip markdown code blocks and extract raw JSON object."""
        text = raw.strip()
        if text.startswith("```json"):
            text = text[7:]
        elif text.startswith("```"):
            text = text[3:]
        if text.endswith("```"):
            text = text[:-3]
        text = text.strip()

        match = re.search(r"(\{.*\})", text, re.DOTALL)
        if match:
            text = match.group(1).strip()
        return text

    @classmethod
    async def generate_echo(
        cls,
        session_id: str,
        db: Session,
        provider: Optional[LLMProvider] = None,
    ) -> EchoSchema:
        """
        Loads session and user messages, calls LLMProvider to generate an Echo reflection,
        validates with EchoSchema, retries exactly once on invalid JSON/schema failure,
        and raises a safe error on second failure (never fabricates an Echo).
        Persists newly created Echoes and returns existing ones without adding duplicates.
        """
        if provider is None:
            provider = get_llm_provider()

        session_row = db.query(SessionModel).filter(SessionModel.id == session_id).first()
        if not session_row:
            raise EchoServiceException(
                code="session_not_found",
                message="This reality has faded. Start a new one.",
                status_code=404,
            )

        # Return existing Echo row if already generated for this session
        existing_echo = (
            db.query(EchoModel)
            .filter(EchoModel.session_id == session_id)
            .first()
        )
        if existing_echo:
            return EchoSchema(
                title=existing_echo.title,
                body=existing_echo.body,
                explored=existing_echo.explored,
                alternate_revealed=existing_echo.alternate_revealed,
                takeaway=existing_echo.takeaway,
            )

        # Load messages (user messages only plus timeline)
        all_messages = (
            db.query(MessageModel)
            .filter(MessageModel.session_id == session_id)
            .order_by(MessageModel.created_at.asc())
            .all()
        )

        user_messages: List[str] = [
            m.content for m in all_messages if m.role == "user" and m.content and m.content.strip()
        ]

        # If the session has fewer than 2 user messages, return code echo_not_ready (no LLM call)
        if len(user_messages) < 2:
            raise EchoServiceException(
                code="echo_not_ready",
                message="Have a short conversation first, then your Echo can reflect it.",
                status_code=409,
            )

        timeline_json = session_row.timeline_json or "{}"
        user_prompt = build_echo_prompt(timeline_json, user_messages)

        messages = [
            Message(role="system", content=ECHO_SYSTEM_PROMPT),
            Message(role="user", content=user_prompt),
        ]

        # Attempt 1: Call LLM
        echo_result: Optional[EchoSchema] = None
        try:
            raw_output = await provider.complete(messages, max_tokens=500, temperature=0.7)
            clean_output = cls._clean_json_str(raw_output)
            data = json.loads(clean_output)
            echo_result = EchoSchema.model_validate(data)
        except (json.JSONDecodeError, ValidationError, LLMProviderError, Exception) as exc:
            logger.warning("First attempt at Echo generation failed: %s. Retrying once.", type(exc).__name__)

        # Attempt 2: Retry once with the same prompt if attempt 1 failed
        if echo_result is None:
            try:
                raw_retry = await provider.complete(messages, max_tokens=500, temperature=0.7)
                clean_retry = cls._clean_json_str(raw_retry)
                data = json.loads(clean_retry)
                echo_result = EchoSchema.model_validate(data)
            except (json.JSONDecodeError, ValidationError, LLMProviderError, Exception) as exc:
                logger.error("Second attempt at Echo generation failed: %s. Raising safe error.", type(exc).__name__)
                # On second failure: raise safe error. Do NOT return a fabricated Echo.
                raise EchoServiceException(
                    code="echo_generation_failed",
                    message="Something went wrong on our side. Please try again.",
                    status_code=502,
                )

        # Persist the Echo in the echoes table
        echo_row = EchoModel(
            id=str(uuid.uuid4()),
            session_id=session_id,
            title=echo_result.title,
            body=echo_result.body,
            explored=echo_result.explored,
            alternate_revealed=echo_result.alternate_revealed,
            takeaway=echo_result.takeaway,
        )
        db.add(echo_row)
        db.commit()
        db.refresh(echo_row)

        return echo_result
