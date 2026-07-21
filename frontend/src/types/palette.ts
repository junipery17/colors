import type { Color } from "./color";

export type HarmonyType =
  | "complementary"
  | "analogous"
  | "triadic"
  | "split_complementary"
  | "tetradic"
  | "monochromatic";

export interface Palette {
  name: string;
  harmony: HarmonyType;
  colors: Color[];
}

export interface PaletteRequest {
  base_color: string;
  harmony: HarmonyType;
  count: number;
}

export interface KMeansExtractResponse {
  colors: Color[];
  proportions: number[];
}
