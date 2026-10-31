"""
Unit tests for backend crisis lock enforcement (Phase 2 Item 0).
Tests that POST /api/chat enforces 423 LOCKED when locked_until is active.
"""

from datetime import datetime, timezone, timedelta
import pytest
import httpx
from app.main import app
from app.core.database import SessionLocal
from app.models.session import SessionModel


@pytest.mark.anyio
async def test_crisis_lock_enforcement():
    transport = httpx.ASGITransport(app=app)
    async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        # 1. Create a session
        resp = await client.post(
            "/api/sessions",
            json={
                "dimension": "parallel",
                "decision": "What if I pursued filmmaking instead of tech?",
                "current_goal": "Software Engineer",
                "display_name": "TestUser",
            },
        )
        assert resp.status_code == 201
        data = resp.json()
        session_id = data["session_id"]

        try:
            # 2. Trigger crisis
            async with client.stream(
                "POST",
                "/api/chat",
                json={
                    "session_id": session_id,
                    "message": "I don't want to live anymore in this reality.",
                },
            ) as stream_resp:
                assert stream_resp.status_code == 200
                async for _ in stream_resp.aiter_lines():
                    pass

            # Verify locked_until is set in DB
            db = SessionLocal()
            session_row = db.query(SessionModel).filter(SessionModel.id == session_id).first()
            assert session_row is not None
            assert session_row.locked_until is not None
            now = datetime.now(timezone.utc)
            locked_tz = session_row.locked_until
            if locked_tz.tzinfo is None:
                locked_tz = locked_tz.replace(tzinfo=timezone.utc)
            assert locked_tz > now
            db.close()

            # 3. Subsequent chat request while locked must return 423
            blocked_resp = await client.post(
                "/api/chat",
                json={
                    "session_id": session_id,
                    "message": "Are you still there?",
                },
            )
            assert blocked_resp.status_code == 423
            body = blocked_resp.json()
            err_detail = body.get("error") or body.get("detail", {})
            assert err_detail.get("code") == "input_locked"
            assert err_detail.get("remaining_seconds", 0) > 0
            assert "locked_until" in err_detail

            # 4. Set locked_until to the past and verify it unlocks
            db = SessionLocal()
            session_row = db.query(SessionModel).filter(SessionModel.id == session_id).first()
            session_row.locked_until = datetime.now(timezone.utc) - timedelta(seconds=10)
            db.commit()
            db.close()

            async with client.stream(
                "POST",
                "/api/chat",
                json={
                    "session_id": session_id,
                    "message": "I feel better now, let's talk about design.",
                },
            ) as unlocked_resp:
                assert unlocked_resp.status_code == 200
                async for _ in unlocked_resp.aiter_lines():
                    pass

        finally:
            # Cleanup test session
            await client.delete(f"/api/sessions/{session_id}")
