import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import Response, JSONResponse
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.schemas.session import (
    CreateSessionRequest,
    CreateSessionResponse,
    SessionSummaryResponse,
)
from app.services.session_service import SessionService

router = APIRouter()


def validate_uuid(session_id: str) -> None:
    try:
        uuid.UUID(session_id)
    except (ValueError, TypeError):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={"code": "invalid_session_id", "message": "Invalid session identifier."},
        )


@router.post("/sessions", response_model=CreateSessionResponse, status_code=status.HTTP_201_CREATED)
def create_session(request: CreateSessionRequest, db: Session = Depends(get_db)):
    try:
        return SessionService.create_session(db, request)
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={"code": "session_creation_failed", "message": "Failed to create your reality session. Please try again."},
        )


@router.get("/sessions/{session_id}", response_model=SessionSummaryResponse)
def get_session(session_id: str, db: Session = Depends(get_db)):
    validate_uuid(session_id)
    session = SessionService.get_session(db, session_id)
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"code": "session_not_found", "message": "This reality has faded. Start a new one."},
        )
    return session


@router.delete("/sessions/{session_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_session(session_id: str, db: Session = Depends(get_db)):
    validate_uuid(session_id)
    deleted = SessionService.delete_session(db, session_id)
    if not deleted:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail={"code": "session_not_found", "message": "This reality has faded or does not exist."},
        )
    return Response(status_code=status.HTTP_204_NO_CONTENT)

