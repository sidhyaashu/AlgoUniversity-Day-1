from pydantic_settings import BaseSettings
from typing import Literal


class Settings(BaseSettings):
    # Device: "cpu" or "cuda"
    DEVICE: str = "cpu"

    # HuggingFace model identifiers
    CLIP_MODEL_NAME: str = "openai/clip-vit-base-patch32"
    BLIP_MODEL_NAME: str = "Salesforce/blip-image-captioning-base"

    # Zero-shot classification candidate labels
    CANDIDATE_LABELS: list[str] = [
        "Sports Shoes",
        "Running Shoes",
        "Casual Shoes",
        "Laptop",
        "Smartphone",
        "Mobile Phone",
        "T-Shirt",
        "Dress",
        "Jacket",
        "Headphones",
        "Earbuds",
        "Smartwatch",
        "Backpack",
        "Sunglasses",
        "Tablet",
        "Camera",
        "Gaming Console",
        "Keyboard",
        "Mouse",
        "Monitor",
    ]

    # Minimum CLIP confidence to include label as keyword
    KEYWORD_THRESHOLD: float = 0.05

    # Number of top keywords to return
    TOP_KEYWORDS: int = 5

    # Number of similar products to return
    TOP_SIMILAR: int = 3

    # Path to persistent product store (relative to backend/)
    PRODUCTS_DB_PATH: str = "data/products_db.json"

    class Config:
        env_file = ".env"


settings = Settings()
