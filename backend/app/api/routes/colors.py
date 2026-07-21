from fastapi import APIRouter

from app.models.schemas import Color, ColorShiftRequest, ColorShiftResult
from app.services.color_shift import shift_color_to_palette
from app.utils.color_conversion import color_from_hex

router = APIRouter(prefix="/colors", tags=["colors"])


@router.get("/{hex_color}", response_model=Color)
def get_color(hex_color: str) -> Color:
    return color_from_hex(hex_color)


@router.post("/shift", response_model=list[ColorShiftResult])
def shift_colors(payload: ColorShiftRequest) -> list[ColorShiftResult]:
    results = []
    for target_hex in payload.target_colors:
        original = color_from_hex(target_hex)
        shifted = shift_color_to_palette(target_hex, payload.palette_colors)
        results.append(ColorShiftResult(original=original, shifted=shifted))
    return results
