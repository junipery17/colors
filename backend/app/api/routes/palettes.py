from fastapi import APIRouter

from app.models.schemas import Palette, PaletteRequest
from app.services.palette_generator import build_palette_from_harmony

router = APIRouter(prefix="/palettes", tags=["palettes"])


@router.post("/generate", response_model=Palette)
def generate_palette(payload: PaletteRequest) -> Palette:
    return build_palette_from_harmony(payload.base_color, payload.harmony, payload.count)
