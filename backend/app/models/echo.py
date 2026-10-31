import uuid
from datetime import datetime, timezone
from sqlalchemy import Column, String, Text, DateTime, ForeignKey
from app.core.database import Base


def utcnow():
    return datetime.now(timezone.utc)


class EchoModel(Base):
    __tablename__ = "echoes"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    session_id = Column(
        String(36),
        ForeignKey("sessions.id", ondelete="CASCADE"),
        nullable=False,
        unique=True,
        index=True,
    )
    title = Column(String(100), nullable=False)
    body = Column(Text, nullable=False)
    explored = Column(Text, nullable=False)
    alternate_revealed = Column(Text, nullable=False)
    takeaway = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
