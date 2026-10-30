from app.core.config import get_settings
from app.providers.base import LLMProvider
from app.providers.mock import MockStreamingProvider

_provider_instance: LLMProvider | None = None


def get_llm_provider() -> LLMProvider:
    global _provider_instance
    if _provider_instance is None:
        # Default mock for Step 7; Step 8 will inject OpenAICompatibleProvider
        _provider_instance = MockStreamingProvider()
    return _provider_instance

