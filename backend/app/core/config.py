from pydantic_settings import BaseSettings
from functools import lru_cache


class Settings(BaseSettings):
    AI_PROVIDER: str = "ollama"
    AI_BASE_URL: str = "http://localhost:11434/v1"
    AI_MODEL: str = "llama3.2"
    AI_API_KEY: str = ""
    DATABASE_URL: str = "sqlite:///./echoverse.db"
    FRONTEND_ORIGIN: str = "http://localhost:3000"
    ENABLE_PAST_FUTURE: bool = False

    class Config:
        env_file = ".env"
        extra = "ignore"


@lru_cache
def get_settings() -> Settings:
    return Settings()

