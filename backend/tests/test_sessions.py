import asyncio
import sys
import os
from pathlib import Path

backend_dir = str(Path(__file__).resolve().parent.parent)
if backend_dir not in sys.path:
    sys.path.insert(0, backend_dir)

from app.main import app
import httpx


async def main():
    transport = httpx.ASGITransport(app=app)
    async with httpx.AsyncClient(transport=transport, base_url="http://test") as client:
        # Test creating a session
        payload = {
            "dimension": "parallel",
            "decision": "I took the job in Chennai instead of the one in Bangalore",
            "current_goal": "Transitioning into product leadership and building stable savings",
            "display_name": "Muthu",
            "age": 28,
            "explore_focus": "Tradeoffs of city and work life",
        }
        res = await client.post("/api/sessions", json=payload)
        print("Create Session Status:", res.status_code)
        assert res.status_code == 201, f"Expected 201, got {res.status_code}: {res.text}"
        data = res.json()
        print("Create Session Data:", data)
        assert "session_id" in data
        assert "timeline_preview" in data
        assert data["timeline_preview"]["career"] != ""

        session_id = data["session_id"]

        # Test retrieving the session
        get_res = await client.get(f"/api/sessions/{session_id}")
        print("Get Session Status:", get_res.status_code)
        assert get_res.status_code == 200
        get_data = get_res.json()
        assert get_data["id"] == session_id
        assert get_data["decision"] == payload["decision"]

        # Test invalid uuid
        invalid_res = await client.get("/api/sessions/not-a-uuid")
        assert invalid_res.status_code == 400
        print("Invalid UUID rejected correctly:", invalid_res.json())

        print("Sessions API tests PASSED!")


if __name__ == "__main__":
    asyncio.run(main())

