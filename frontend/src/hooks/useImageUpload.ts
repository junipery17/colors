import { useCallback, useState } from "react";

import { extractPaletteFromImage } from "../api/images";
import type { KMeansExtractResponse } from "../types/palette";

interface UseImageUploadResult {
  result: KMeansExtractResponse | null;
  loading: boolean;
  error: string | null;
  extract: (file: File, numColors?: number) => Promise<void>;
}

export function useImageUpload(): UseImageUploadResult {
  const [result, setResult] = useState<KMeansExtractResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const extract = useCallback(async (file: File, numColors = 5) => {
    setLoading(true);
    setError(null);
    try {
      const response = await extractPaletteFromImage(file, numColors);
      setResult(response);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to extract palette");
    } finally {
      setLoading(false);
    }
  }, []);

  return { result, loading, error, extract };
}
