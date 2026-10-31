from pydantic_settings import BaseSettings
from pydantic import ConfigDict
from functools import lru_cache


class Settings(BaseSettings):
    AI_PROVIDER: str = "mock"
    AI_BASE_URL: str = ""
    AI_MODEL: str = ""
    AI_API_KEY: str = ""
    DATABASE_URL: str = "sqlite:///./echoverse.db"
    FRONTEND_ORIGIN: str = "http://localhost:3000"
    ENABLE_PAST_FUTURE: bool = False

    model_config = ConfigDict(env_file=".env", extra="ignore")


@lru_cache
def get_settings() -> Settings:
    return Settings()
