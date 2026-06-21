"""
CLIP Model wrapper — handles:
  - Zero-shot product classification
  - Image embedding extraction for similarity search
"""

import torch
import numpy as np
from PIL import Image
from transformers import CLIPProcessor, CLIPModel as HFCLIPModel
from app.config import settings


class CLIPModel:
    def __init__(self, device: str = "cpu"):
        self.device = device
        print(f"  Loading CLIP from {settings.CLIP_MODEL_NAME} on {device}...")
        self.processor = CLIPProcessor.from_pretrained(settings.CLIP_MODEL_NAME)
        self.model = HFCLIPModel.from_pretrained(settings.CLIP_MODEL_NAME).to(device)
        self.model.eval()
        print("  ✅ CLIP loaded.")

    def classify(self, image: Image.Image) -> dict:
        """
        Zero-shot classification against candidate labels.
        Returns top category, confidence score, and all label scores.
        """
        labels = settings.CANDIDATE_LABELS

        inputs = self.processor(
            text=labels,
            images=image,
            return_tensors="pt",
            padding=True,
        ).to(self.device)

        with torch.no_grad():
            outputs = self.model(**inputs)
            logits = outputs.logits_per_image  # shape: [1, num_labels]
            probs = logits.softmax(dim=-1).squeeze().tolist()

        # Build scored label list
        scored = sorted(
            zip(labels, probs), key=lambda x: x[1], reverse=True
        )

        top_label, top_prob = scored[0]

        # Keywords: labels above threshold
        keywords = [
            label
            for label, prob in scored
            if prob >= settings.KEYWORD_THRESHOLD
        ][: settings.TOP_KEYWORDS]

        return {
            "category": top_label,
            "confidence": round(float(top_prob), 4),
            "keywords": keywords,
            "all_scores": {label: round(float(prob), 4) for label, prob in scored},
        }

    def get_embedding(self, image: Image.Image) -> np.ndarray:
        """
        Extract normalized image embedding (512-dim for ViT-B/32).
        Used for cosine similarity search against uploaded products.
        """
        inputs = self.processor(images=image, return_tensors="pt").to(self.device)

        with torch.no_grad():
            features = self.model.get_image_features(**inputs)
            # L2-normalize so cosine similarity = dot product
            features = features / features.norm(dim=-1, keepdim=True)

        return features.squeeze().cpu().numpy()
