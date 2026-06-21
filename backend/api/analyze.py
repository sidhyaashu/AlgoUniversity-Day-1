"""
/api/analyze — main endpoint.

Accepts a product image, runs CLIP + BLIP in parallel (via asyncio),
stores the embedding, finds similar products, and returns all results.
"""

import asyncio
import io
from fastapi import APIRouter, File, UploadFile, HTTPException, Request
from pydantic import BaseModel
from PIL import Image

from services.category_service import get_category
from services.description_service import get_description
from services.similarity_service import store_product, find_similar

router = APIRouter()


class SimilarProduct(BaseModel):
    id: str
    name: str
    category: str
    similarity: float
    similarity_pct: str


class AnalysisResult(BaseModel):
    product_id: str
    category: str
    confidence: float
    confidence_pct: str
    description: str
    keywords: list[str]
    similar_products: list[SimilarProduct]


@router.post("/analyze", response_model=AnalysisResult)
async def analyze_product(
    request: Request,
    image: UploadFile = File(...),
):
    # Validate file type
    if not image.content_type or not image.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image.")

    # Read and open image
    contents = await image.read()
    try:
        pil_image = Image.open(io.BytesIO(contents)).convert("RGB")
    except Exception:
        raise HTTPException(status_code=400, detail="Could not read image file.")

    # Resize for model efficiency (models expect ≤ 1024px)
    pil_image.thumbnail((512, 512), Image.LANCZOS)

    clip = request.app.state.clip
    blip = request.app.state.blip

    # Run CLIP classification + embedding + BLIP description concurrently
    loop = asyncio.get_event_loop()

    clip_task = loop.run_in_executor(None, get_category, clip, pil_image)
    embedding_task = loop.run_in_executor(None, clip.get_embedding, pil_image)
    blip_task = loop.run_in_executor(None, get_description, blip, pil_image)

    category_result, embedding, description = await asyncio.gather(
        clip_task, embedding_task, blip_task
    )

    # Store product embedding and find similar
    product_id = store_product(
        embedding=embedding,
        category=category_result["category"],
        product_name=None,  # auto-named
    )

    similar = find_similar(
        query_embedding=embedding,
        current_product_id=product_id,
    )

    return AnalysisResult(
        product_id=product_id,
        category=category_result["category"],
        confidence=category_result["confidence"],
        confidence_pct=category_result["confidence_pct"],
        description=description,
        keywords=category_result["keywords"],
        similar_products=[SimilarProduct(**s) for s in similar],
    )
