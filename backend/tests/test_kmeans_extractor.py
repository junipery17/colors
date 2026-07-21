import io

from PIL import Image

from app.services.kmeans_extractor import extract_palette


def _solid_color_image_bytes(rgb: tuple[int, int, int], size=(50, 50)) -> bytes:
    image = Image.new("RGB", size, rgb)
    buffer = io.BytesIO()
    image.save(buffer, format="PNG")
    return buffer.getvalue()


def test_extract_palette_on_solid_image_returns_requested_count():
    image_bytes = _solid_color_image_bytes((10, 20, 30))
    colors, proportions = extract_palette(image_bytes, num_colors=3)

    assert len(colors) == 3
    assert len(proportions) == 3
    assert abs(sum(proportions) - 1.0) < 1e-6


def test_extract_palette_dominant_color_matches_solid_fill():
    image_bytes = _solid_color_image_bytes((200, 50, 50))
    colors, proportions = extract_palette(image_bytes, num_colors=2)

    dominant = colors[proportions.index(max(proportions))]
    assert abs(dominant.rgb.r - 200) < 5
    assert abs(dominant.rgb.g - 50) < 5
    assert abs(dominant.rgb.b - 50) < 5
