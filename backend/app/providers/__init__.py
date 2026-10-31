import os
import logging
from app.core.config import get_settings
from app.providers.base import LLMProvider
from app.providers.mock import MockStreamingProvider
from app.providers.openai_compat import OpenAICompatibleProvider

logger = logging.getLogger(__name__)

_provider_instance: LLMProvider | None = None


def create_llm_provider(settings=None) -> LLMProvider:
    """
    Factory selecting provider from AI_PROVIDER ('mock' | 'openai_compat', default 'mock').
    For 'openai_compat', requires AI_BASE_URL and AI_MODEL; fails fast at startup with a clear message if missing.
    AI_API_KEY is read from env only, never logged.
    """
    if settings is None:
        settings = get_settings()

    provider_type = (settings.AI_PROVIDER or "mock").strip().lower()

    if provider_type == "mock":
        return MockStreamingProvider()

    if provider_type in ("openai_compat", "ollama"):
        base_url = (settings.AI_BASE_URL or "").strip()
        model = (settings.AI_MODEL or "").strip()
        if not base_url:
            raise ValueError(
                "Missing required AI_BASE_URL for openai_compat provider. Please set AI_BASE_URL."
            )
        if not model:
            raise ValueError(
                "Missing required AI_MODEL for openai_compat provider. Please set AI_MODEL."
            )

        api_key = os.environ.get("AI_API_KEY", settings.AI_API_KEY or "")
        # Never log API key
        logger.info("Configured OpenAICompatibleProvider with base_url=%s, model=%s", base_url, model)
        return OpenAICompatibleProvider(base_url=base_url, api_key=api_key, model=model)

    raise ValueError(
        f"Unsupported AI_PROVIDER '{provider_type}'. Must be 'mock' or 'openai_compat'."
    )


def get_llm_provider() -> LLMProvider:
    global _provider_instance
    if _provider_instance is None:
        _provider_instance = create_llm_provider()
    return _provider_instance


def reset_llm_provider() -> None:
    """Helper to reset provider instance for tests."""
    global _provider_instance
    _provider_instance = None
