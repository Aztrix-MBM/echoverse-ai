import logging
from typing import AsyncIterator, List
import openai
from openai import AsyncOpenAI
from app.providers.base import LLMProvider, Message, LLMProviderError

logger = logging.getLogger(__name__)

SAFE_FALLBACK_ERROR = "The alternate timeline could not be reached at this moment. Please try again."


class OpenAICompatibleProvider:
    """
    OpenAI-compatible LLM provider implementing LLMProvider protocol.
    Works with local Ollama (/v1) or any OpenAI-compatible hosted provider.
    Timeout is 30 seconds.
    Maps provider errors to safe LLMProviderError without exposing raw provider messages.
    """

    def __init__(self, base_url: str, api_key: str | None, model: str, timeout: float = 30.0):
        self.base_url = base_url.rstrip("/")
        self.model = model
        effective_key = api_key if (api_key and api_key.strip()) else "ollama-local"
        self._client = AsyncOpenAI(
            base_url=self.base_url,
            api_key=effective_key,
            timeout=timeout,
            max_retries=0,
        )

    async def complete(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> str:
        formatted = [{"role": m.role, "content": m.content} for m in messages]
        try:
            response = await self._client.chat.completions.create(
                model=self.model,
                messages=formatted,
                max_tokens=max_tokens,
                temperature=temperature,
            )
            choice = response.choices[0] if response.choices else None
            if choice and choice.message and choice.message.content:
                return choice.message.content
            return ""
        except openai.OpenAIError as exc:
            logger.error("LLM provider completion error: %s", type(exc).__name__)
            raise LLMProviderError(SAFE_FALLBACK_ERROR) from None
        except Exception as exc:
            logger.error("Unexpected error in LLM provider completion: %s", type(exc).__name__)
            raise LLMProviderError(SAFE_FALLBACK_ERROR) from None

    async def stream(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> AsyncIterator[str]:
        formatted = [{"role": m.role, "content": m.content} for m in messages]
        try:
            stream_resp = await self._client.chat.completions.create(
                model=self.model,
                messages=formatted,
                max_tokens=max_tokens,
                temperature=temperature,
                stream=True,
            )
        except openai.OpenAIError as exc:
            logger.error("LLM provider streaming init error: %s", type(exc).__name__)
            raise LLMProviderError(SAFE_FALLBACK_ERROR) from None
        except Exception as exc:
            logger.error("Unexpected error in LLM provider streaming: %s", type(exc).__name__)
            raise LLMProviderError(SAFE_FALLBACK_ERROR) from None

        try:
            async for chunk in stream_resp:
                if chunk.choices and len(chunk.choices) > 0:
                    delta = chunk.choices[0].delta
                    if delta and delta.content:
                        yield delta.content
        except openai.OpenAIError as exc:
            logger.error("LLM provider streaming iteration error: %s", type(exc).__name__)
            raise LLMProviderError(SAFE_FALLBACK_ERROR) from None
        except Exception as exc:
            logger.error("Unexpected error during LLM stream: %s", type(exc).__name__)
            raise LLMProviderError(SAFE_FALLBACK_ERROR) from None
