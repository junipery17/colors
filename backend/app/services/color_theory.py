from app.models.schemas import Color, HarmonyType
from app.utils.color_conversion import hex_to_rgb, hsl_to_rgb, make_color, rgb_to_hsl


def _rotate_hue(h: float, s: float, l: float, degrees: float) -> Color:
    r, g, b = hsl_to_rgb((h + degrees) % 360, s, l)
    return make_color(r, g, b)


def _monochromatic(h: float, s: float, l: float, count: int) -> list[Color]:
    colors = []
    for i in range(count):
        lightness = max(10.0, min(90.0, l + (i - count // 2) * (70 / count)))
        r, g, b = hsl_to_rgb(h, s, lightness)
        colors.append(make_color(r, g, b))
    return colors


def generate_harmony(base_color_hex: str, harmony: HarmonyType, count: int = 5) -> list[Color]:
    r, g, b = hex_to_rgb(base_color_hex)
    h, s, l = rgb_to_hsl(r, g, b)
    base = make_color(r, g, b)

    if harmony == HarmonyType.complementary:
        colors = [base, _rotate_hue(h, s, l, 180)]
    elif harmony == HarmonyType.analogous:
        offsets = [-30, -15, 15, 30][: count - 1]
        colors = [base] + [_rotate_hue(h, s, l, off) for off in offsets]
    elif harmony == HarmonyType.triadic:
        colors = [base, _rotate_hue(h, s, l, 120), _rotate_hue(h, s, l, 240)]
    elif harmony == HarmonyType.split_complementary:
        colors = [base, _rotate_hue(h, s, l, 150), _rotate_hue(h, s, l, 210)]
    elif harmony == HarmonyType.tetradic:
        colors = [base, _rotate_hue(h, s, l, 90), _rotate_hue(h, s, l, 180), _rotate_hue(h, s, l, 270)]
    elif harmony == HarmonyType.monochromatic:
        return _monochromatic(h, s, l, count)
    else:
        raise ValueError(f"Unknown harmony type: {harmony}")

    while len(colors) < count:
        colors.append(_rotate_hue(h, s, l, 360 / count * len(colors)))

    return colors[:count]
