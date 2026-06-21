"""
Category Service — wraps CLIP classification with additional
business logic (confidence formatting, fallback handling).
"""

from PIL import Image
from models.clip_model import CLIPModel


def get_category(clip: CLIPModel, image: Image.Image) -> dict:
    """
    Returns:
        {
            "category": str,
            "confidence": float,       # 0.0 – 1.0
            "confidence_pct": str,     # "91.2%"
            "keywords": list[str],
        }
    """
    result = clip.classify(image)

    return {
        "category": result["category"],
        "confidence": result["confidence"],
        "confidence_pct": f"{result['confidence'] * 100:.1f}%",
        "keywords": result["keywords"],
    }
