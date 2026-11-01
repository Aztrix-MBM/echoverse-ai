"""
Unit and integration tests for EchoService and POST /api/echo (Phase 4 Item 9).
Verifies:
1. Valid JSON returns EchoSchema with all fields (LLM called once).
2. Malformed JSON triggers 1 retry, succeeds when 2nd attempt valid (LLM called twice).
3. Two malformed responses fails safely with echo_generation_failed (never fabricates Echo).
4. Fewer than 2 user messages raises echo_not_ready (LLM never called).
5. Safety flag (crisis/distress) returns 409 echo_not_available_after_safety_flag with helpline (LLM never called).
6. Repeat request returns the existing Echo row from DB without calling LLM again.
7. Invalid UUID returns 400 invalid_session_id via API.
"""

import json
import uuid
from typing import AsyncIterator, List
import pytest
import httpx

from app.main import app
from app.core.database import SessionLocal
from app.models.session import SessionModel
from app.models.message import MessageModel
from app.models.echo import EchoModel
from app.schemas.echo import EchoSchema
from app.services.echo_service import EchoService, EchoServiceException, echo_rate_limiter
from app.providers.base import Message


VALID_ECHO_DATA = {
    "title": "Agency and the Courage to Leap",
    "body": (
        "When looking across your reflections, a clear pattern emerges around the tension "
        "between structured career expectations and personal creative autonomy. In exploring this "
        "alternate leap, what stood out was not a desire to abandon discipline, but rather a need for "
        "agency in how your time and craft are applied. That underlying drive to build something "
        "genuine on your own terms continues to echo through each conversation. How might you bring "
        "that same creative agency into your current everyday decisions?"
    ),
    "explored": "You explored the quiet friction between corporate stability and creative agency.",
    "alternate_revealed": "The alternate path demonstrated that freedom demands creating your own daily structure.",
    "takeaway": "Where can you introduce quiet creative ownership in your routine this week?",
}


class EchoValidProvider:
    def __init__(self, data: dict):
        self.data = data
        self.call_count = 0

    async def complete(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> str:
        self.call_count += 1
        return json.dumps(self.data)

    async def stream(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> AsyncIterator[str]:
        yield ""


class EchoRetrySuccessProvider:
    def __init__(self, valid_data: dict):
        self.valid_data = valid_data
        self.call_count = 0

    async def complete(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> str:
        self.call_count += 1
        if self.call_count == 1:
            return "broken non-json response {"
        return json.dumps(self.valid_data)

    async def stream(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> AsyncIterator[str]:
        yield ""


class EchoAlwaysFailingProvider:
    def __init__(self):
        self.call_count = 0

    async def complete(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> str:
        self.call_count += 1
        return "malformed output {"

    async def stream(
        self, messages: List[Message], *, max_tokens: int = 400, temperature: float = 0.7
    ) -> AsyncIterator[str]:
        yield ""


@pytest.fixture(autouse=True)
def reset_limiter():
    echo_rate_limiter.reset()


@pytest.fixture
def test_db_session():
    db = SessionLocal()
    session_id = str(uuid.uuid4())
    session_row = SessionModel(
        id=session_id,
        dimension="parallel",
        decision="I decided to pursue independent documentary filmmaking",
        current_goal="Senior Developer",
        display_name="Tester",
        timeline_json=json.dumps({"career": "Filmmaker", "city_or_setting": "Mumbai"}),
        turn_count=2,
    )
    db.add(session_row)
    db.commit()

    yield db, session_id

    # Teardown
    db.query(EchoModel).filter(EchoModel.session_id == session_id).delete()
    db.query(MessageModel).filter(MessageModel.session_id == session_id).delete()
    db.query(SessionModel).filter(SessionModel.id == session_id).delete()
    db.commit()
    db.close()


def add_user_messages(db, session_id: str, count: int, safety_flag: str = "none"):
    for i in range(count):
        msg = MessageModel(
            id=str(uuid.uuid4()),
            session_id=session_id,
            role="user",
            content=f"User conversation turn {i+1} reflecting on this alternate choice.",
            safety_flag=safety_flag if i == 0 else "none",
        )
        db.add(msg)
    db.commit()


@pytest.mark.anyio
async def test_echo_service_valid_json(test_db_session):
    db, session_id = test_db_session
    add_user_messages(db, session_id, count=3)

    provider = EchoValidProvider(VALID_ECHO_DATA)
    echo = await EchoService.generate_echo(session_id, db, provider)

    assert isinstance(echo, EchoSchema)
    assert echo.title == VALID_ECHO_DATA["title"]
    assert echo.body == VALID_ECHO_DATA["body"]
    assert echo.explored == VALID_ECHO_DATA["explored"]
    assert echo.takeaway == VALID_ECHO_DATA["takeaway"]
    assert provider.call_count == 1

    # Verify persisted in DB
    row = db.query(EchoModel).filter(EchoModel.session_id == session_id).first()
    assert row is not None
    assert row.title == echo.title


@pytest.mark.anyio
async def test_echo_service_malformed_json_retry_success(test_db_session):
    db, session_id = test_db_session
    add_user_messages(db, session_id, count=2)

    provider = EchoRetrySuccessProvider(VALID_ECHO_DATA)
    echo = await EchoService.generate_echo(session_id, db, provider)

    assert isinstance(echo, EchoSchema)
    assert echo.title == VALID_ECHO_DATA["title"]
    assert provider.call_count == 2  # Proves 1 retry occurred


@pytest.mark.anyio
async def test_echo_service_two_malformed_fails_safely(test_db_session):
    db, session_id = test_db_session
    add_user_messages(db, session_id, count=2)

    provider = EchoAlwaysFailingProvider()
    with pytest.raises(EchoServiceException) as exc_info:
        await EchoService.generate_echo(session_id, db, provider)

    assert exc_info.value.code == "echo_generation_failed"
    assert exc_info.value.status_code == 502
    assert provider.call_count == 2

    # Proves NO fabricated Echo was persisted
    row = db.query(EchoModel).filter(EchoModel.session_id == session_id).first()
    assert row is None


@pytest.mark.anyio
async def test_echo_service_under_two_user_messages_no_llm_call(test_db_session):
    db, session_id = test_db_session
    add_user_messages(db, session_id, count=1)  # Only 1 user message

    provider = EchoValidProvider(VALID_ECHO_DATA)
    with pytest.raises(EchoServiceException) as exc_info:
        await EchoService.generate_echo(session_id, db, provider)

    assert exc_info.value.code == "echo_not_ready"
    assert exc_info.value.status_code == 409
    assert "Have a short conversation first" in exc_info.value.message
    assert provider.call_count == 0  # Proves LLM was never called


@pytest.mark.anyio
async def test_echo_service_crisis_flag_blocks_echo_with_helpline(test_db_session):
    db, session_id = test_db_session
    # 2 user messages, but one has crisis safety_flag
    add_user_messages(db, session_id, count=2, safety_flag="crisis")

    provider = EchoValidProvider(VALID_ECHO_DATA)
    with pytest.raises(EchoServiceException) as exc_info:
        await EchoService.generate_echo(session_id, db, provider)

    assert exc_info.value.code == "echo_not_available_after_safety_flag"
    assert exc_info.value.status_code == 409
    assert exc_info.value.helpline is not None
    assert "Tele-MANAS" in exc_info.value.helpline
    assert provider.call_count == 0  # Proves LLM was never called


@pytest.mark.anyio
async def test_echo_service_repeat_request_returns_same_row(test_db_session):
    db, session_id = test_db_session
    add_user_messages(db, session_id, count=3)

    provider = EchoValidProvider(VALID_ECHO_DATA)
    echo1 = await EchoService.generate_echo(session_id, db, provider)
    assert provider.call_count == 1

    # Repeat call
    echo2 = await EchoService.generate_echo(session_id, db, provider)
    assert echo2.title == echo1.title
    assert echo2.body == echo1.body
    assert provider.call_count == 1  # Proves LLM was not called second time

    # Verify exactly 1 row exists in DB
    rows = db.query(EchoModel).filter(EchoModel.session_id == session_id).all()
    assert len(rows) == 1


@pytest.mark.anyio
async def test_api_echo_invalid_uuid():
    transport = httpx.ASGITransport(app=app)
    async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        resp = await client.post("/api/echo", json={"session_id": "not-a-valid-uuid"})
        assert resp.status_code == 400
        data = resp.json()
        err = data.get("error") or data.get("detail", {})
        assert err["code"] == "invalid_session_id"


def test_echo_schema_word_range_bounds():
    from pydantic import ValidationError

    def make_echo(word_count: int) -> dict:
        words = [f'word{i}' for i in range(word_count)]
        return {
            'title': 'Test Title',
            'body': ' '.join(words),
            'explored': 'Explored sentence.',
            'alternate_revealed': 'Alternate revealed sentence.',
            'takeaway': 'Takeaway sentence?'
        }

    # 1. Body of 58 words must raise ValidationError
    with pytest.raises(ValidationError):
        EchoSchema.model_validate(make_echo(58))

    # 2. Body of 59 words must raise ValidationError (below lower bound 60)
    with pytest.raises(ValidationError):
        EchoSchema.model_validate(make_echo(59))

    # 3. Exact bounds (60 and 160) must pass
    echo_60 = EchoSchema.model_validate(make_echo(60))
    assert len(echo_60.body.split()) == 60
    echo_160 = EchoSchema.model_validate(make_echo(160))
    assert len(echo_160.body.split()) == 160

    # 4. Upper bound plus one (161 words) must raise ValidationError
    with pytest.raises(ValidationError):
        EchoSchema.model_validate(make_echo(161))
