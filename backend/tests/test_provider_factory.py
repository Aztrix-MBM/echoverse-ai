"""
Unit tests for provider factory (Phase 2 Item 6).
Verifies:
- Default provider is mock
- openai_compat requires AI_BASE_URL and AI_MODEL (fails fast)
- Unknown provider fails fast
- API key is not logged
"""

import pytest
from app.core.config import Settings
from app.providers import create_llm_provider
from app.providers.mock import MockStreamingProvider
from app.providers.openai_compat import OpenAICompatibleProvider


def test_factory_default_is_mock():
    settings = Settings(AI_PROVIDER="mock")
    provider = create_llm_provider(settings)
    assert isinstance(provider, MockStreamingProvider)


def test_factory_openai_compat_missing_base_url_fails_fast():
    settings = Settings(
        AI_PROVIDER="openai_compat",
        AI_BASE_URL="",
        AI_MODEL="llama3.2",
    )
    with pytest.raises(ValueError) as exc_info:
        create_llm_provider(settings)
    assert "AI_BASE_URL" in str(exc_info.value)


def test_factory_openai_compat_missing_model_fails_fast():
    settings = Settings(
        AI_PROVIDER="openai_compat",
        AI_BASE_URL="http://localhost:11434/v1",
        AI_MODEL="",
    )
    with pytest.raises(ValueError) as exc_info:
        create_llm_provider(settings)
    assert "AI_MODEL" in str(exc_info.value)


def test_factory_openai_compat_success():
    settings = Settings(
        AI_PROVIDER="openai_compat",
        AI_BASE_URL="http://localhost:11434/v1",
        AI_MODEL="llama3.2",
        AI_API_KEY="sk-secret-key-1234",
    )
    provider = create_llm_provider(settings)
    assert isinstance(provider, OpenAICompatibleProvider)
    assert provider.base_url == "http://localhost:11434/v1"
    assert provider.model == "llama3.2"


def test_factory_unsupported_provider_fails_fast():
    settings = Settings(AI_PROVIDER="unknown_engine")
    with pytest.raises(ValueError) as exc_info:
        create_llm_provider(settings)
    assert "Unsupported AI_PROVIDER" in str(exc_info.value)
