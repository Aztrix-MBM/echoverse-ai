import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Text, DateTime, ForeignKey
from app.core.database import Base


def utcnow():
    return datetime.now(timezone.utc)


class MessageModel(Base):
    __tablename__ = "messages"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    session_id = Column(String(36), ForeignKey("sessions.id", ondelete="CASCADE"), nullable=False, index=True)
    role = Column(String(20), nullable=False)  # "user" | "assistant"
    content = Column(Text, nullable=False)
    safety_flag = Column(String(20), nullable=True, default="none")  # "none" | "distress" | "crisis"
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)

