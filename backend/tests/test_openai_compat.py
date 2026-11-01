"""
Unit tests for OpenAICompatibleProvider (Phase 2 Item 6).
Uses mocked AsyncOpenAI client (no real network calls).
Verifies:
- complete passes formatted messages and returns string
- stream yields tokens
- Errors are safely mapped to LLMProviderError without leaking provider details or keys
"""

from unittest.mock import AsyncMock, MagicMock
import pytest
import openai
from app.providers.base import Message, LLMProviderError
from app.providers.openai_compat import OpenAICompatibleProvider, SAFE_FALLBACK_ERROR


@pytest.mark.anyio
async def test_openai_compat_complete_success():
    provider = OpenAICompatibleProvider(
        base_url="http://mock-llm.local/v1",
        api_key="test-key",
        model="test-model",
    )

    mock_choice = MagicMock()
    mock_choice.message.content = "Alternate timeline completed response."
    mock_resp = MagicMock()
    mock_resp.choices = [mock_choice]

    provider._client.chat.completions.create = AsyncMock(return_value=mock_resp)

    messages = [
        Message(role="system", content="System instruction"),
        Message(role="user", content="User prompt"),
    ]
    res = await provider.complete(messages, max_tokens=150, temperature=0.7)
    assert res == "Alternate timeline completed response."
    provider._client.chat.completions.create.assert_awaited_once()


@pytest.mark.anyio
async def test_openai_compat_complete_error_mapping():
    provider = OpenAICompatibleProvider(
        base_url="http://mock-llm.local/v1",
        api_key="test-key",
        model="test-model",
    )

    provider._client.chat.completions.create = AsyncMock(
        side_effect=openai.APIConnectionError(
            message="Connection refused to internal-ip-10.0.0.1:8000 with secret token",
            request=MagicMock(),
        )
    )

    messages = [Message(role="user", content="Hello")]
    with pytest.raises(LLMProviderError) as exc_info:
        await provider.complete(messages)

    # Safe error message only, never leaks internal raw message, IP, or token
    assert str(exc_info.value) == SAFE_FALLBACK_ERROR
    assert "internal-ip" not in str(exc_info.value)
    assert "secret token" not in str(exc_info.value)


@pytest.mark.anyio
async def test_openai_compat_stream_success():
    provider = OpenAICompatibleProvider(
        base_url="http://mock-llm.local/v1",
        api_key="test-key",
        model="test-model",
    )

    chunk1 = MagicMock()
    chunk1.choices = [MagicMock(delta=MagicMock(content="First "))]
    chunk2 = MagicMock()
    chunk2.choices = [MagicMock(delta=MagicMock(content="chunk."))]

    async def mock_stream_gen():
        yield chunk1
        yield chunk2

    provider._client.chat.completions.create = AsyncMock(return_value=mock_stream_gen())

    messages = [Message(role="user", content="Stream me")]
    chunks = []
    async for token in provider.stream(messages):
        chunks.append(token)

    assert "".join(chunks) == "First chunk."


@pytest.mark.anyio
async def test_openai_compat_stream_error_mapping():
    provider = OpenAICompatibleProvider(
        base_url="http://mock-llm.local/v1",
        api_key="test-key",
        model="test-model",
    )

    provider._client.chat.completions.create = AsyncMock(
        side_effect=openai.RateLimitError(
            message="Rate limit 429: account quota exceeded for sk-abc-secret",
            response=MagicMock(status_code=429, headers={}),
            body=None,
        )
    )

    messages = [Message(role="user", content="Stream me")]
    with pytest.raises(LLMProviderError) as exc_info:
        async for _ in provider.stream(messages):
            pass

    assert str(exc_info.value) == SAFE_FALLBACK_ERROR
    assert "sk-abc-secret" not in str(exc_info.value)


@pytest.mark.anyio
async def test_openai_compat_no_retries_on_timeout():
    import httpx

    request_count = 0

    def mock_handler(request: httpx.Request) -> httpx.Response:
        nonlocal request_count
        request_count += 1
        raise httpx.ReadTimeout("Mock read timeout", request=request)

    provider = OpenAICompatibleProvider(
        base_url="http://mock-llm.local/v1",
        api_key="test-key",
        model="test-model",
        timeout=30.0,
    )
    assert provider._client.max_retries == 0

    provider._client._client = httpx.AsyncClient(
        transport=httpx.MockTransport(mock_handler),
        base_url="http://mock-llm.local/v1",
    )

    with pytest.raises(LLMProviderError) as exc_info:
        await provider.complete([Message(role="user", content="Hello")])

    assert request_count == 1
    assert str(exc_info.value) == SAFE_FALLBACK_ERROR
