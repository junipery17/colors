from app.models.schemas import Color
from app.utils.color_conversion import hex_to_rgb, hsl_to_rgb, make_color, rgb_to_hsl


def _hue_distance(a: float, b: float) -> float:
    diff = abs(a - b) % 360
    return min(diff, 360 - diff)


def _lerp(a: float, b: float, t: float) -> float:
    return a + (b - a) * t


def _lerp_hue(a: float, b: float, t: float) -> float:
    diff = ((b - a + 540) % 360) - 180
    return (a + diff * t) % 360


def shift_color_to_palette(target_hex: str, palette_hexes: list[str], strength: float = 0.7) -> Color:
    """Shift a target color's hue/saturation toward the closest color in a palette.

    `strength` (0-1) controls how far the target moves toward the matched palette
    color; lightness is preserved so the shift keeps the target's tonal value.
    """
    t_r, t_g, t_b = hex_to_rgb(target_hex)
    t_h, t_s, t_l = rgb_to_hsl(t_r, t_g, t_b)

    palette_hsl = []
    for hex_color in palette_hexes:
        r, g, b = hex_to_rgb(hex_color)
        palette_hsl.append(rgb_to_hsl(r, g, b))

    closest = min(palette_hsl, key=lambda hsl: _hue_distance(t_h, hsl[0]))
    p_h, p_s, _p_l = closest

    new_h = _lerp_hue(t_h, p_h, strength)
    new_s = _lerp(t_s, p_s, strength)

    r, g, b = hsl_to_rgb(new_h, new_s, t_l)
    return make_color(r, g, b)


def shift_colors_to_palette(
    target_hexes: list[str], palette_hexes: list[str], strength: float = 0.7
) -> list[Color]:
    return [shift_color_to_palette(hex_color, palette_hexes, strength) for hex_color in target_hexes]
