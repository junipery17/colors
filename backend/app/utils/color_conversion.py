import colorsys

from app.models.schemas import RGB, Color


def hex_to_rgb(hex_color: str) -> tuple[int, int, int]:
    h = hex_color.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    return tuple(int(h[i : i + 2], 16) for i in (0, 2, 4))


def rgb_to_hex(r: int, g: int, b: int) -> str:
    return f"#{r:02X}{g:02X}{b:02X}"


def rgb_to_hsl(r: int, g: int, b: int) -> tuple[float, float, float]:
    h, l, s = colorsys.rgb_to_hls(r / 255, g / 255, b / 255)
    return round(h * 360, 2), round(s * 100, 2), round(l * 100, 2)


def hsl_to_rgb(h: float, s: float, l: float) -> tuple[int, int, int]:
    r, g, b = colorsys.hls_to_rgb(h / 360, l / 100, s / 100)
    return round(r * 255), round(g * 255), round(b * 255)


def make_color(r: int, g: int, b: int) -> Color:
    h, s, l = rgb_to_hsl(r, g, b)
    return Color(hex=rgb_to_hex(r, g, b), rgb=RGB(r=r, g=g, b=b), hsl=(h, s, l))


def color_from_hex(hex_color: str) -> Color:
    r, g, b = hex_to_rgb(hex_color)
    return make_color(r, g, b)
