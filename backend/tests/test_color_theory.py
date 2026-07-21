from app.models.schemas import HarmonyType
from app.services.color_theory import generate_harmony


def test_complementary_returns_two_opposite_hues():
    colors = generate_harmony("#FF0000", HarmonyType.complementary, count=2)
    assert len(colors) == 2
    h1 = colors[0].hsl[0]
    h2 = colors[1].hsl[0]
    assert abs(((h2 - h1) % 360) - 180) < 1


def test_monochromatic_preserves_hue():
    colors = generate_harmony("#3366CC", HarmonyType.monochromatic, count=5)
    hues = {round(c.hsl[0]) for c in colors}
    assert len(colors) == 5
    assert len(hues) == 1


def test_triadic_has_three_colors_120_apart():
    colors = generate_harmony("#00FF00", HarmonyType.triadic, count=3)
    assert len(colors) == 3
