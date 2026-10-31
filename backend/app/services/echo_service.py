import json
import logging
import re
import uuid
import threading
from collections import defaultdict
from datetime import datetime, timezone, timedelta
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
from app.services.safety_service import SafetyService

logger = logging.getLogger(__name__)


class EchoRateLimiter:
    """Thread-safe in-memory rate limiter: 5 Echo generations per session per hour (Phase 4 Item 5)."""

    def __init__(self, max_requests: int = 5, window_seconds: int = 3600):
        self.max_requests = max_requests
        self.window_seconds = window_seconds
        self._history = defaultdict(list)
        self._lock = threading.Lock()

    def check_and_record(self, session_id: str) -> bool:
        now = datetime.now(timezone.utc)
        cutoff = now - timedelta(seconds=self.window_seconds)
        with self._lock:
            valid_timestamps = [t for t in self._history[session_id] if t > cutoff]
            if len(valid_timestamps) >= self.max_requests:
                self._history[session_id] = valid_timestamps
                return False
            valid_timestamps.append(now)
            self._history[session_id] = valid_timestamps
            return True

    def reset(self) -> None:
        with self._lock:
            self._history.clear()


echo_rate_limiter = EchoRateLimiter()


class EchoServiceException(Exception):
    """Exception raised for business and generation errors in EchoService."""

    def __init__(
        self,
        code: str,
        message: str,
        status_code: int = 400,
        helpline: Optional[str] = None,
    ):
        self.code = code
        self.message = message
        self.status_code = status_code
        self.helpline = helpline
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
        Enforces 5 Echo generations per session per hour rate limit.
        Safety check: blocks Echo generation if distress or crisis flag was triggered.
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

        # Load messages (all messages in this session)
        all_messages = (
            db.query(MessageModel)
            .filter(MessageModel.session_id == session_id)
            .order_by(MessageModel.created_at.asc())
            .all()
        )

        # Safety rule: If a conversation contains crisis or distress signals, generating an AI personality
        # reflection or self-concept summary is withheld to avoid exacerbating psychological vulnerability
        # or misinterpreting acute distress. Instead, the user is directly guided to human crisis support resources.
        has_safety_flag = any(
            m.safety_flag in ("crisis", "distress") for m in all_messages
        )
        if has_safety_flag:
            raise EchoServiceException(
                code="echo_not_available_after_safety_flag",
                message="An Echo cannot be generated for this conversation. Support resources are available below.",
                status_code=409,
                helpline=SafetyService.get_helpline_block(),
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

        # Enforce rate limit (5 Echo generations per session per hour)
        if not echo_rate_limiter.check_and_record(session_id):
            raise EchoServiceException(
                code="rate_limited",
                message="Slow down a little. Try again in a minute.",
                status_code=429,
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
