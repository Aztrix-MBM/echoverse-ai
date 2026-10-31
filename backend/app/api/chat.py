import uuid
from typing import List
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.session import SessionModel
from app.schemas.chat import ChatRequest, MessageItem
from app.services.chat_service import ChatService
from app.providers import get_llm_provider

router = APIRouter()


def get_active_session(session_id: str, db: Session) -> SessionModel:
    try:
        uuid.UUID(session_id)
    except (ValueError, TypeError):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"code": "invalid_session_id", "message": "Invalid session identifier."},
        )

    session_row = db.query(SessionModel).filter(SessionModel.id == session_id).first()
    if not session_row:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"code": "session_not_found", "message": "This reality has faded. Start a new one."},
        )

    # Check expiry
    if session_row.expires_at:
        expires = session_row.expires_at
        if expires.tzinfo is None:
            expires = expires.replace(tzinfo=timezone.utc)
        if expires < datetime.now(timezone.utc):
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail={"code": "session_not_found", "message": "This reality has faded. Start a new one."},
            )

    return session_row


@router.post("/chat")
async def chat_stream(request: ChatRequest, db: Session = Depends(get_db)):
    session_row = get_active_session(request.session_id, db)

    # Crisis lock check (Spec 7.2 & Phase 2 Item 0)
    if session_row.locked_until:
        locked_until = session_row.locked_until
        if locked_until.tzinfo is None:
            locked_until = locked_until.replace(tzinfo=timezone.utc)
        now = datetime.now(timezone.utc)
        if now < locked_until:
            remaining_seconds = int((locked_until - now).total_seconds())
            raise HTTPException(
                status_code=status.HTTP_423_LOCKED,
                detail={
                    "code": "input_locked",
                    "message": "Input is paused for your safety. Please reach out to the resources provided.",
                    "remaining_seconds": remaining_seconds,
                    "locked_until": locked_until.isoformat(),
                },
            )

    # Turn limit check (Section 8)
    if session_row.turn_count >= 40:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail={
                "code": "session_turn_limit",
                "message": "This conversation has reached its limit. Generate your Echo or start a new reality.",
            },
        )

    provider = get_llm_provider()
    stream_gen = ChatService.stream_chat(db, session_row, request.message.strip(), provider)

    return StreamingResponse(
        stream_gen,
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
            "X-Accel-Buffering": "no",
        },
    )


@router.get("/sessions/{session_id}/messages", response_model=List[MessageItem])
def get_session_messages(session_id: str, limit: int = 50, db: Session = Depends(get_db)):
    get_active_session(session_id, db)
    return ChatService.get_messages(db, session_id, limit=limit)

