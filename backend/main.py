"""
AI Product Intelligence Engine — FastAPI entry point.
Warms up CLIP and BLIP models on startup so first request is fast.
"""

from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from models.clip_model import CLIPModel
from models.blip_model import BLIPModel
from api.analyze import router as analyze_router


@asynccontextmanager
async def lifespan(app: FastAPI):
    """Warm up models on startup."""
    print("🚀 Loading CLIP model...")
    app.state.clip = CLIPModel(device=settings.DEVICE)

    print("🚀 Loading BLIP model...")
    app.state.blip = BLIPModel(device=settings.DEVICE)

    print("✅ All models loaded. Server ready.")
    yield

    print("🛑 Shutting down...")


app = FastAPI(
    title="AI Product Intelligence Engine",
    description="Automatically categorize products, generate descriptions, and find similar items from images.",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze_router, prefix="/api")


@app.get("/health")
async def health():
    return {"status": "ok", "models": ["clip", "blip"]}
