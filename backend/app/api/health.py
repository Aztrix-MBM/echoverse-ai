from fastapi import APIRouter
from app.core.config import get_settings

router = APIRouter()


@router.get("/health")
def health_check():
    settings = get_settings()
    provider_type = "cloud" if settings.AI_PROVIDER != "ollama" else "ollama"
    return {"status": "ok", "provider": provider_type}

