from enum import Enum

from pydantic import BaseModel, Field


class RGB(BaseModel):
    r: int = Field(ge=0, le=255)
    g: int = Field(ge=0, le=255)
    b: int = Field(ge=0, le=255)


class Color(BaseModel):
    hex: str
    rgb: RGB
    hsl: tuple[float, float, float]


class HarmonyType(str, Enum):
    complementary = "complementary"
    analogous = "analogous"
    triadic = "triadic"
    split_complementary = "split_complementary"
    tetradic = "tetradic"
    monochromatic = "monochromatic"


class PaletteRequest(BaseModel):
    base_color: str = Field(description="Base color as hex, e.g. #3366CC")
    harmony: HarmonyType = HarmonyType.complementary
    count: int = Field(default=5, ge=2, le=10)


class Palette(BaseModel):
    name: str
    harmony: HarmonyType
    colors: list[Color]


class ColorShiftRequest(BaseModel):
    target_colors: list[str] = Field(description="Hex colors to be shifted")
    palette_colors: list[str] = Field(description="Hex colors defining the target palette")


class ColorShiftResult(BaseModel):
    original: Color
    shifted: Color


class KMeansExtractRequest(BaseModel):
    num_colors: int = Field(default=5, ge=2, le=12)


class KMeansExtractResponse(BaseModel):
    colors: list[Color]
    proportions: list[float] = Field(description="Relative proportion of each color in the image")
