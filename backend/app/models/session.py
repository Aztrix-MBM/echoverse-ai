import uuid
from datetime import datetime, timezone, timedelta
from sqlalchemy import Column, String, Integer, Text, DateTime
from app.core.database import Base


def utcnow():
    return datetime.now(timezone.utc)


def default_expiry():
    return utcnow() + timedelta(days=30)


class SessionModel(Base):
    __tablename__ = "sessions"

    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    dimension = Column(String(20), nullable=False, default="parallel")
    display_name = Column(String(40), nullable=True)
    age = Column(Integer, nullable=True)
    current_goal = Column(String(300), nullable=False)
    decision = Column(String(500), nullable=False)
    explore_focus = Column(String(300), nullable=True)
    timeline_json = Column(Text, nullable=False)
    summary = Column(Text, nullable=True)
    turn_count = Column(Integer, default=0, nullable=False)
    created_at = Column(DateTime(timezone=True), default=utcnow, nullable=False)
    expires_at = Column(DateTime(timezone=True), default=default_expiry, nullable=False)
    locked_until = Column(DateTime(timezone=True), nullable=True)

