"""
Description Service — wraps BLIP captioning with post-processing.
"""

from PIL import Image
from models.blip_model import BLIPModel


def get_description(blip: BLIPModel, image: Image.Image) -> str:
    """
    Generate and return a clean product description string.
    """
    return blip.generate_description(image)
