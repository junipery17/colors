from app.models.schemas import HarmonyType, Palette
from app.services.color_theory import generate_harmony


def build_palette_from_harmony(base_color_hex: str, harmony: HarmonyType, count: int = 5) -> Palette:
    colors = generate_harmony(base_color_hex, harmony, count)
    return Palette(name=f"{harmony.value}-{base_color_hex.lstrip('#')}", harmony=harmony, colors=colors)
