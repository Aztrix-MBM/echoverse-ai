from typing import Optional, List
from pydantic import BaseModel, Field


class TimelineSchema(BaseModel):
    decision: str
    career: str
    city_or_setting: str
    key_event_1: str
    key_event_2: str
    tone: str
    uncertainties: List[str] = Field(default_factory=list)


class TimelinePreview(BaseModel):
    decision: str
    career: str
    city_or_setting: str


class CreateSessionRequest(BaseModel):
    dimension: str = Field(default="parallel", pattern="^(parallel|past|future)$")
    display_name: Optional[str] = Field(default=None, max_length=40)
    age: Optional[int] = Field(default=None, ge=13, le=100)
    current_goal: str = Field(min_length=3, max_length=300)
    decision: str = Field(min_length=5, max_length=500)
    explore_focus: Optional[str] = Field(default=None, max_length=300)


class CreateSessionResponse(BaseModel):
    session_id: str
    timeline_preview: TimelinePreview


class SessionSummaryResponse(BaseModel):
    id: str
    dimension: str
    display_name: Optional[str] = None
    age: Optional[int] = None
    current_goal: str
    decision: str
    explore_focus: Optional[str] = None
    turn_count: int
    timeline_preview: TimelinePreview

