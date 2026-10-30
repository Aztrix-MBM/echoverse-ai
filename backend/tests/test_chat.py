import asyncio
import sys
import os
import json
from pathlib import Path

backend_dir = str(Path(__file__).resolve().parent.parent)
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from app.main import app
import httpx


async def main():
    transport = httpx.ASGITransport(app=app)
    async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        # 1. Create a session first
        session_res = await client.post(
            "/api/sessions",
            json={
                "dimension": "parallel",
                "decision": "I took the job in Chennai instead of the one in Bangalore",
                "current_goal": "Product leadership",
            },
        )
        assert session_res.status_code == 201
        session_id = session_res.json()["session_id"]
        print("Created test session:", session_id)

        # 2. Test chat stream (SSE)
        events = []
        async with client.stream(
            "POST",
            "/api/chat",
            json={"session_id": session_id, "message": "How did your early months feel?"},
        ) as response:
            assert response.status_code == 200
            assert "text/event-stream" in response.headers["content-type"]
            async for line in response.aiter_lines():
                if line:
                    events.append(line)

        print(f"Received {len(events)} SSE lines")
        has_token = any("event: token" in line for line in events)
        has_done = any("event: done" in line for line in events)
        assert has_token, "Expected at least one token event"
        assert has_done, "Expected a done event"

        # 3. Test message persistence / reload
        history_res = await client.get(f"/api/sessions/{session_id}/messages")
        assert history_res.status_code == 200
        messages = history_res.json()
        print(f"Restored message history count: {len(messages)}")
        assert len(messages) >= 2  # At least user + assistant message saved
        assert messages[0]["role"] == "user"
        assert messages[1]["role"] == "assistant"
        print("First assistant message snippet:", messages[1]["content"][:60])

        print("Chat API streaming and persistence tests PASSED!")


if __name__ == "__main__":
    asyncio.run(main())

