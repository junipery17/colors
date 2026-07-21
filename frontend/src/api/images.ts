import { apiPostFormData } from "./client";
import type { KMeansExtractResponse } from "../types/palette";

export function extractPaletteFromImage(
  file: File,
  numColors: number = 5,
): Promise<KMeansExtractResponse> {
  const formData = new FormData();
  formData.append("file", file);
  return apiPostFormData<KMeansExtractResponse>(
    `/images/extract-palette?num_colors=${numColors}`,
    formData,
  );
}
