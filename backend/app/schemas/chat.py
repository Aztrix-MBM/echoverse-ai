from typing import Optional
from pydantic import BaseModel, Field


class ChatRequest(BaseModel):
    session_id: str
    message: str = Field(min_length=1, max_length=2000)


class MessageItem(BaseModel):
    id: str
    session_id: str
    role: str
    content: str
    safety_flag: Optional[str] = None
    created_at: str

    class Config:
        from_attributes = True

