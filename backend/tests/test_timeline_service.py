"""
Unit tests for TimelineService (Phase 2 Item 6).
Verifies:
- Valid JSON returned from provider is parsed into TimelineSchema
- Markdown fences are cleaned safely
- Malformed JSON triggers retry once
- Fallback path triggers on persistent failure, grounded strictly in user's decision text
"""

import json
from typing import AsyncIterator, List
import pytest
from app.schemas.session import CreateSessionRequest, TimelineSchema
from app.services.timeline_service import TimelineService
from app.providers.base import Message, LLMProvider, LLMProviderError


class ValidJSONProvider:
    def __init__(self, response_data: dict, wrap_fences: bool = False):
        self.response_data = response_data
        self.wrap_fences = wrap_fences
        self.call_count = 0

    async def complete(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> str:
        self.call_count += 1
        raw = json.dumps(self.response_data)
        if self.wrap_fences:
            return f"```json\n{raw}\n```"
        return raw

    async def stream(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> AsyncIterator[str]:
        yield "unused"


class RetrySuccessProvider:
    def __init__(self, valid_data: dict):
        self.valid_data = valid_data
        self.call_count = 0

    async def complete(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> str:
        self.call_count += 1
        if self.call_count == 1:
            return "Sorry, here is your timeline: not valid json {"
        return json.dumps(self.valid_data)

    async def stream(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> AsyncIterator[str]:
        yield "unused"


class FailingProvider:
    def __init__(self):
        self.call_count = 0

    async def complete(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> str:
        self.call_count += 1
        raise LLMProviderError("Safe provider error")

    async def stream(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> AsyncIterator[str]:
        yield "unused"


@pytest.fixture
def sample_request() -> CreateSessionRequest:
    return CreateSessionRequest(
        dimension="parallel",
        decision="I accepted the offer in Singapore instead of staying in Bangalore",
        current_goal="Staff Platform Engineer",
        age=29,
        explore_focus="navigating cultural adaptation and career velocity",
    )


@pytest.fixture
def valid_timeline_dict() -> dict:
    return {
        "decision": "I accepted the offer in Singapore instead of staying in Bangalore",
        "career": "Principal Distributed Systems Engineer at a Pan-Asian fintech",
        "city_or_setting": "Tanjong Pagar, Singapore",
        "key_event_1": "Adapted to high-intensity APAC deployment cycles during the first year.",
        "key_event_2": "Earned regional engineering leadership while managing remote teams.",
        "tone": "Confident, focused, with occasional longing for Bangalore's slower evenings",
        "uncertainties": [
            "Wondering how Bangalore's startup ecosystem would have evolved without me",
            "Balancing high cost of living with long-term geographic permanence",
        ],
    }


@pytest.mark.anyio
async def test_timeline_service_valid_json(sample_request, valid_timeline_dict):
    provider = ValidJSONProvider(valid_timeline_dict)
    timeline = await TimelineService.generate_timeline(sample_request, provider)

    assert isinstance(timeline, TimelineSchema)
    assert timeline.decision == sample_request.decision
    assert timeline.career == valid_timeline_dict["career"]
    assert timeline.city_or_setting == valid_timeline_dict["city_or_setting"]
    assert provider.call_count == 1


@pytest.mark.anyio
async def test_timeline_service_markdown_fences(sample_request, valid_timeline_dict):
    provider = ValidJSONProvider(valid_timeline_dict, wrap_fences=True)
    timeline = await TimelineService.generate_timeline(sample_request, provider)

    assert isinstance(timeline, TimelineSchema)
    assert timeline.career == valid_timeline_dict["career"]
    assert provider.call_count == 1


@pytest.mark.anyio
async def test_timeline_service_malformed_json_retry(sample_request, valid_timeline_dict):
    provider = RetrySuccessProvider(valid_timeline_dict)
    timeline = await TimelineService.generate_timeline(sample_request, provider)

    assert isinstance(timeline, TimelineSchema)
    assert timeline.career == valid_timeline_dict["career"]
    assert provider.call_count == 2  # Proves 1 retry occurred


@pytest.mark.anyio
async def test_timeline_service_fallback_path(sample_request):
    provider = FailingProvider()
    timeline = await TimelineService.generate_timeline(sample_request, provider)

    assert isinstance(timeline, TimelineSchema)
    assert provider.call_count == 2  # Attempted initial + retry before fallback
    # Grounded strictly in user's supplied decision text
    assert sample_request.decision[:50] in timeline.decision
    assert "illustrative" in timeline.career
    assert "illustrative" in timeline.city_or_setting
    assert len(timeline.uncertainties) >= 1
