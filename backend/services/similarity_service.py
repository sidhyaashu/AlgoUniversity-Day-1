"""
Similarity Service — stores uploaded product embeddings on disk and
finds the most similar previously-uploaded products using cosine similarity.

Storage format (data/products_db.json):
[
  {
    "id": "uuid",
    "name": "auto-generated or user-provided",
    "category": "Sports Shoes",
    "embedding": [0.12, -0.34, ...]   # 512-dim CLIP embedding
  },
  ...
]
"""

import json
import uuid
import os
import numpy as np
from typing import Optional
from app.config import settings


DB_PATH = settings.PRODUCTS_DB_PATH


def _load_db() -> list[dict]:
    if not os.path.exists(DB_PATH):
        return []
    with open(DB_PATH, "r") as f:
        return json.load(f)


def _save_db(products: list[dict]) -> None:
    os.makedirs(os.path.dirname(DB_PATH), exist_ok=True)
    with open(DB_PATH, "w") as f:
        json.dump(products, f)


def store_product(embedding: np.ndarray, category: str, product_name: Optional[str] = None) -> str:
    """
    Persist a new product embedding to disk.
    Returns the assigned product ID.
    """
    products = _load_db()
    product_id = str(uuid.uuid4())

    # Auto-generate a name if not provided
    name = product_name or f"{category} #{len(products) + 1}"

    products.append({
        "id": product_id,
        "name": name,
        "category": category,
        "embedding": embedding.tolist(),
    })

    _save_db(products)
    return product_id


def find_similar(
    query_embedding: np.ndarray,
    current_product_id: Optional[str] = None,
    top_k: int = None,
) -> list[dict]:
    """
    Find the top-k most similar products from the stored database
    using cosine similarity (dot product of L2-normalised vectors).

    Excludes the current product (by ID) to avoid self-match.
    """
    if top_k is None:
        top_k = settings.TOP_SIMILAR

    products = _load_db()

    # Filter out current product
    candidates = [p for p in products if p.get("id") != current_product_id]

    if not candidates:
        return []

    embeddings = np.array([p["embedding"] for p in candidates])  # [N, 512]
    query = query_embedding / (np.linalg.norm(query_embedding) + 1e-8)

    # Cosine similarity = dot product (embeddings already normalized at storage time)
    scores = embeddings @ query  # [N]

    # Get top-k indices
    top_indices = np.argsort(scores)[::-1][:top_k]

    results = []
    for idx in top_indices:
        p = candidates[idx]
        sim = float(scores[idx])
        if sim > 0.1:  # Only include meaningful matches
            results.append({
                "id": p["id"],
                "name": p["name"],
                "category": p["category"],
                "similarity": round(sim, 4),
                "similarity_pct": f"{sim * 100:.1f}%",
            })

    return results
