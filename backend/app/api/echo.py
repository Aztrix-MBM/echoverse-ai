import uuid
import logging
from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models.session import SessionModel
from app.schemas.echo import EchoRequest, EchoResponse
from app.services.echo_service import EchoService, EchoServiceException
from app.providers.base import LLMProvider
from app.providers import get_llm_provider

logger = logging.getLogger(__name__)
router = APIRouter()


def validate_session(session_id: str, db: Session) -> SessionModel:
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


@router.post("/echo", response_model=EchoResponse, status_code=status.HTTP_200_OK)
async def generate_echo_endpoint(
    request: EchoRequest,
    db: Session = Depends(get_db),
    provider: LLMProvider = Depends(get_llm_provider),
):
    session_row = validate_session(request.session_id, db)

    try:
        echo_result = await EchoService.generate_echo(
            session_id=session_row.id,
            db=db,
            provider=provider,
        )
        return EchoResponse(
            title=echo_result.title,
            body=echo_result.body,
            explored=echo_result.explored,
            alternate_revealed=echo_result.alternate_revealed,
            takeaway=echo_result.takeaway,
        )
    except EchoServiceException as exc:
        detail = {"code": exc.code, "message": exc.message}
        if exc.helpline:
            detail["helpline"] = exc.helpline
        raise HTTPException(
            status_code=exc.status_code,
            detail=detail,
        )
    except Exception as exc:
        logger.error("Unexpected error in /api/echo: %s", type(exc).__name__)
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail={"code": "echo_generation_failed", "message": "Something went wrong on our side. Please try again."},
        )
