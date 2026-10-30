from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from app.core.config import get_settings
from app.api.health import router as health_router

settings = get_settings()

app = FastAPI(
    title="EchoVerse AI API",
    version="2.0.0",
    docs_url="/docs",
    redoc_url=None,
)

# CORS middleware (Section 9.3)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.FRONTEND_ORIGIN, "http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Base API routers
app.include_router(health_router, prefix="/api", tags=["Health"])


@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    # Error shape per Section 8: {"error": {"code": "string", "message": "user-safe text"}}
    return JSONResponse(
        status_code=500,
        content={"error": {"code": "internal_error", "message": "Something went wrong on our side. Please try again."}},
    )
