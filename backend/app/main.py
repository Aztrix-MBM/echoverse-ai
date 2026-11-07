from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware
from fastapi.responses import JSONResponse
from app.core.config import get_settings
from app.core.database import Base, engine
import app.models.session
import app.models.message
import app.models.echo
from app.api.health import router as health_router
from app.api.sessions import router as sessions_router
from app.api.chat import router as chat_router
from app.api.echo import router as echo_router

settings = get_settings()

# Create tables in SQLite if they don't exist
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="EchoVerse AI API",
    version="2.0.0",
    docs_url="/docs",
    redoc_url=None,
)

# CORS middleware (Section 9.3)
app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"^https?://.*",  # Allows localhost and mobile network IP
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_middleware(GZipMiddleware, minimum_size=1000)

# Routers
app.include_router(health_router, prefix="/api", tags=["Health"])
app.include_router(sessions_router, prefix="/api", tags=["Sessions"])
app.include_router(chat_router, prefix="/api", tags=["Chat"])
app.include_router(echo_router, prefix="/api", tags=["Echo"])


@app.exception_handler(HTTPException)
async def http_exception_handler(request: Request, exc: HTTPException):
    if isinstance(exc.detail, dict) and "code" in exc.detail:
        return JSONResponse(
            status_code=exc.status_code,
            content={"error": exc.detail},
        )
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": {"code": f"http_{exc.status_code}", "message": str(exc.detail)}},
    )


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={
            "error": {
                "code": "internal_error",
                "message": "Something went wrong on our side. Please try again.",
            }
        },
    )
