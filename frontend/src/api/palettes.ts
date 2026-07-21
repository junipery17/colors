import { apiGet, apiPost } from "./client";
import type { Color, ColorShiftResult } from "../types/color";
import type { Palette, PaletteRequest } from "../types/palette";

export function generatePalette(request: PaletteRequest): Promise<Palette> {
  return apiPost<Palette>("/palettes/generate", request);
}

export function shiftColorsToPalette(
  targetColors: string[],
  paletteColors: string[],
): Promise<ColorShiftResult[]> {
  return apiPost<ColorShiftResult[]>("/colors/shift", {
    target_colors: targetColors,
    palette_colors: paletteColors,
  });
}

export function getColor(hex: string): Promise<Color> {
  return apiGet<Color>(`/colors/${encodeURIComponent(hex)}`);
}
