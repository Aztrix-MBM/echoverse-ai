import asyncio
import json
import logging
import re
from typing import Optional
from pydantic import ValidationError
from app.schemas.session import CreateSessionRequest, TimelineSchema
from app.providers.base import LLMProvider, Message, LLMProviderError
from app.providers import get_llm_provider
from app.prompts.timeline import TIMELINE_SYSTEM_PROMPT, build_timeline_prompt

logger = logging.getLogger(__name__)


class TimelineService:
    @staticmethod
    def _clean_json_str(raw: str) -> str:
        """Strip markdown fences, leading/trailing whitespace, and extract outer JSON block if present."""
        text = raw.strip()
        if text.startswith("```json"):
            text = text[7:]
        elif text.startswith("```"):
            text = text[3:]
        if text.endswith("```"):
            text = text[:-3]
        text = text.strip()

        # If there is extra prose outside the JSON, extract the first { ... } block
        match = re.search(r"(\{.*\})", text, re.DOTALL)
        if match:
            text = match.group(1).strip()
        return text

    @classmethod
    def build_fallback_timeline(cls, request: CreateSessionRequest) -> TimelineSchema:
        """
        Builds a template timeline strictly from the user's supplied input.
        Never invents facts the user did not supply beyond neutral placeholders marked as 'illustrative'.
        """
        dec = request.decision.strip()
        goal = request.current_goal.strip()
        focus = (request.explore_focus or "").strip()

        uncertainties = [
            f"Weighing what was left behind from original goal: '{goal[:80]}'" if goal else "Weighing tradeoffs against the previous trajectory",
            f"Reflecting on focus area: '{focus[:80]}'" if focus else "Balancing day-to-day focus with long-term stability (illustrative)",
        ]

        return TimelineSchema(
            decision=dec,
            career=f"Pursuing {dec[:80]} (illustrative)",
            city_or_setting="An alternate setting shaped by this choice (illustrative)",
            key_event_1=f"Took the initial leap to focus on: '{dec[:80]}'",
            key_event_2="Adapted daily routines to meet the new demands of this trajectory (illustrative)",
            tone="Reflective, grounded, acknowledging quiet tradeoffs",
            uncertainties=uncertainties,
        )

    @classmethod
    async def _generate_timeline_async(
        cls, request: CreateSessionRequest, provider: Optional[LLMProvider] = None
    ) -> TimelineSchema:
        """
        Asynchronously generates timeline via LLMProvider, validates with TimelineSchema Pydantic model,
        retries once on invalid JSON, and falls back to a grounded template timeline on failure.
        """
        if provider is None:
            provider = get_llm_provider()

        user_prompt = build_timeline_prompt(
            dimension=request.dimension,
            decision=request.decision,
            current_goal=request.current_goal,
            age=request.age,
            explore_focus=request.explore_focus,
        )

        messages = [
            Message(role="system", content=TIMELINE_SYSTEM_PROMPT),
            Message(role="user", content=user_prompt),
        ]

        # Attempt 1: Call LLM
        try:
            raw_output = await provider.complete(messages, max_tokens=500, temperature=0.7)
            clean_output = cls._clean_json_str(raw_output)
            data = json.loads(clean_output)
            return TimelineSchema.model_validate(data)
        except (json.JSONDecodeError, ValidationError, LLMProviderError, Exception) as exc:
            logger.warning("First attempt at timeline JSON generation failed: %s. Retrying once.", type(exc).__name__)

        # Attempt 2: Retry once with explicit schema reminder
        retry_prompt = (
            "The previous response was invalid. Return ONLY a valid JSON object matching this schema:\n"
            "{\n"
            '  "decision": "...",\n'
            '  "career": "...",\n'
            '  "city_or_setting": "...",\n'
            '  "key_event_1": "...",\n'
            '  "key_event_2": "...",\n'
            '  "tone": "...",\n'
            '  "uncertainties": ["..."]\n'
            "}\n\n"
            f"{user_prompt}"
        )
        retry_messages = [
            Message(role="system", content=TIMELINE_SYSTEM_PROMPT),
            Message(role="user", content=retry_prompt),
        ]

        try:
            raw_retry = await provider.complete(retry_messages, max_tokens=500, temperature=0.5)
            clean_retry = cls._clean_json_str(raw_retry)
            data = json.loads(clean_retry)
            return TimelineSchema.model_validate(data)
        except (json.JSONDecodeError, ValidationError, LLMProviderError, Exception) as exc:
            logger.warning(
                "Retry for timeline JSON generation failed: %s. Falling back to grounded template timeline.",
                type(exc).__name__,
            )

        # Fallback path: Grounded template built only from user's decision text
        return cls.build_fallback_timeline(request)

    @classmethod
    def generate_timeline(
        cls, request: CreateSessionRequest, provider: Optional[LLMProvider] = None
    ):
        """
        Public entrypoint for timeline generation.
        Supports both synchronous invocation in worker thread and being awaited in an event loop.
        """
        async def _run():
            return await cls._generate_timeline_async(request, provider)

        try:
            loop = asyncio.get_running_loop()
        except RuntimeError:
            loop = None

        if loop is None:
            return asyncio.run(_run())
        else:
            return _run()
