import { useCallback, useState } from "react";

import { generatePalette } from "../api/palettes";
import type { Palette, PaletteRequest } from "../types/palette";

interface UsePaletteResult {
  palette: Palette | null;
  loading: boolean;
  error: string | null;
  generate: (request: PaletteRequest) => Promise<void>;
}

export function usePalette(): UsePaletteResult {
  const [palette, setPalette] = useState<Palette | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generate = useCallback(async (request: PaletteRequest) => {
    setLoading(true);
    setError(null);
    try {
      const result = await generatePalette(request);
      setPalette(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate palette");
    } finally {
      setLoading(false);
    }
  }, []);

  return { palette, loading, error, generate };
}
