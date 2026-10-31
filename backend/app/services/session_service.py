import json
import uuid
from typing import Optional
from datetime import datetime, timezone
from sqlalchemy.orm import Session
from app.models.session import SessionModel
from app.schemas.session import (
    CreateSessionRequest,
    CreateSessionResponse,
    SessionSummaryResponse,
    TimelinePreview,
)
from app.services.timeline_service import TimelineService
from app.providers.base import LLMProvider


class SessionService:
    @staticmethod
    async def create_session(
        db: Session,
        request: CreateSessionRequest,
        provider: Optional[LLMProvider] = None,
    ) -> CreateSessionResponse:
        timeline = await TimelineService.generate_timeline(request, provider)
        timeline_dict = timeline.model_dump()

        session_id = str(uuid.uuid4())
        session_row = SessionModel(
            id=session_id,
            dimension=request.dimension,
            display_name=request.display_name,
            age=request.age,
            current_goal=request.current_goal,
            decision=request.decision,
            explore_focus=request.explore_focus,
            timeline_json=json.dumps(timeline_dict),
            turn_count=0,
        )

        db.add(session_row)
        db.commit()
        db.refresh(session_row)

        preview = TimelinePreview(
            decision=timeline.decision,
            career=timeline.career,
            city_or_setting=timeline.city_or_setting,
        )

        return CreateSessionResponse(session_id=session_id, timeline_preview=preview)

    @staticmethod
    def get_session(db: Session, session_id: str) -> SessionSummaryResponse | None:
        session_row = db.query(SessionModel).filter(SessionModel.id == session_id).first()
        if not session_row:
            return None

        # Robust timezone-safe expiry check
        if session_row.expires_at:
            expires = session_row.expires_at
            if expires.tzinfo is None:
                expires = expires.replace(tzinfo=timezone.utc)
            now = datetime.now(timezone.utc)
            if expires < now:
                return None

        timeline_data = {}
        if session_row.timeline_json:
            try:
                timeline_data = json.loads(session_row.timeline_json)
            except Exception:
                timeline_data = {}

        preview = TimelinePreview(
            decision=session_row.decision,
            career=timeline_data.get("career", ""),
            city_or_setting=timeline_data.get("city_or_setting", ""),
        )

        return SessionSummaryResponse(
            id=session_row.id,
            dimension=session_row.dimension,
            display_name=session_row.display_name,
            age=session_row.age,
            current_goal=session_row.current_goal,
            decision=session_row.decision,
            explore_focus=session_row.explore_focus,
            turn_count=session_row.turn_count,
            timeline_preview=preview,
        )

    @staticmethod
    def delete_session(db: Session, session_id: str) -> bool:
        session_row = db.query(SessionModel).filter(SessionModel.id == session_id).first()
        if not session_row:
            return False

        db.delete(session_row)
        db.commit()
        return True
