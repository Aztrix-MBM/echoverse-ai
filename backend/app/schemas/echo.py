"""
Pydantic schemas for Echo generation (Spec 5.5, 8).
"""

from pydantic import BaseModel, Field, field_validator


class EchoRequest(BaseModel):
    session_id: str


class EchoSchema(BaseModel):
    title: str = Field(..., max_length=60)
    body: str
    explored: str
    alternate_revealed: str
    takeaway: str

    @field_validator("body")
    @classmethod
    def validate_body_words(cls, v: str) -> str:
        words = v.strip().split()
        if len(words) < 59 or len(words) > 160:
            raise ValueError(f"Echo body must be roughly 60-160 words (got {len(words)} words)")
        return v.strip()

    @field_validator("title", "explored", "alternate_revealed", "takeaway")
    @classmethod
    def validate_non_empty(cls, v: str) -> str:
        cleaned = v.strip()
        if not cleaned:
            raise ValueError("Field must not be empty")
        return cleaned


class EchoResponse(BaseModel):
    title: str
    body: str
    explored: str
    alternate_revealed: str
    takeaway: str
