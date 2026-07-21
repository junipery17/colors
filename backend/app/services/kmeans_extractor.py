import io

import numpy as np
from PIL import Image
from sklearn.cluster import KMeans

from app.models.schemas import Color
from app.utils.color_conversion import make_color

_MAX_DIMENSION = 200  # downscale before clustering for speed


def _load_pixels(image_bytes: bytes) -> np.ndarray:
    image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    image.thumbnail((_MAX_DIMENSION, _MAX_DIMENSION))
    return np.asarray(image).reshape(-1, 3)


def extract_palette(image_bytes: bytes, num_colors: int = 5) -> tuple[list[Color], list[float]]:
    pixels = _load_pixels(image_bytes)

    kmeans = KMeans(n_clusters=num_colors, n_init="auto", random_state=42)
    labels = kmeans.fit_predict(pixels)

    centers = kmeans.cluster_centers_.round().astype(int).clip(0, 255)
    counts = np.bincount(labels, minlength=num_colors)
    proportions = (counts / counts.sum()).tolist()

    order = np.argsort(proportions)[::-1]
    colors = [make_color(*centers[i]) for i in order]
    sorted_proportions = [round(proportions[i], 4) for i in order]

    return colors, sorted_proportions
