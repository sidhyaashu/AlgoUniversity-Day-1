"""
BLIP Model wrapper — generates natural language product descriptions
from images using conditional image captioning.
"""

import torch
from PIL import Image
from transformers import BlipProcessor, BlipForConditionalGeneration
from app.config import settings


class BLIPModel:
    def __init__(self, device: str = "cpu"):
        self.device = device
        print(f"  Loading BLIP from {settings.BLIP_MODEL_NAME} on {device}...")
        self.processor = BlipProcessor.from_pretrained(settings.BLIP_MODEL_NAME)
        self.model = BlipForConditionalGeneration.from_pretrained(
            settings.BLIP_MODEL_NAME
        ).to(device)
        self.model.eval()
        print("  ✅ BLIP loaded.")

    def generate_description(self, image: Image.Image) -> str:
        """
        Generate a product description using conditional captioning.
        The prefix guides BLIP to produce product-style descriptions.
        """
        text_prefix = "a product image of"

        inputs = self.processor(
            images=image,
            text=text_prefix,
            return_tensors="pt",
        ).to(self.device)

        with torch.no_grad():
            output_ids = self.model.generate(
                **inputs,
                max_new_tokens=80,
                num_beams=5,           # beam search for better quality
                early_stopping=True,
                no_repeat_ngram_size=2,
            )

        caption = self.processor.decode(output_ids[0], skip_special_tokens=True)

        # Strip the prefix echo if model repeats it
        caption = caption.replace(text_prefix, "").strip()

        # Capitalize and ensure ends with period
        if caption:
            caption = caption[0].upper() + caption[1:]
            if not caption.endswith("."):
                caption += "."

        return caption
