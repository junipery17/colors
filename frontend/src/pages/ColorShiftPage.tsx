import { useState } from "react";

import { shiftColorsToPalette } from "../api/palettes";
import { ColorPicker } from "../components/ColorPicker/ColorPicker";
import { ColorSwatch } from "../components/ColorSwatch/ColorSwatch";
import type { ColorShiftResult } from "../types/color";

export function ColorShiftPage() {
  const [targetColor, setTargetColor] = useState("#FF0000");
  const [paletteColors, setPaletteColors] = useState(["#123456", "#ABCDEF"]);
  const [results, setResults] = useState<ColorShiftResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updatePaletteColor = (index: number, hex: string) => {
    setPaletteColors((prev) => prev.map((c, i) => (i === index ? hex : c)));
  };

  const handleShift = async () => {
    setLoading(true);
    setError(null);
    try {
      const shifted = await shiftColorsToPalette([targetColor], paletteColors);
      setResults(shifted);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to shift color");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Shift a Color to Match a Palette</h1>

      <h3>Color to shift</h3>
      <ColorPicker value={targetColor} onChange={setTargetColor} />

      <h3>Target palette</h3>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {paletteColors.map((hex, index) => (
          <ColorPicker key={index} value={hex} onChange={(value) => updatePaletteColor(index, value)} />
        ))}
      </div>

      <button onClick={() => void handleShift()} disabled={loading} style={{ marginTop: 16 }}>
        {loading ? "Shifting..." : "Shift color"}
      </button>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {results.length > 0 && (
        <div style={{ display: "flex", gap: 24, marginTop: 24 }}>
          <ColorSwatch color={results[0].original} label="Original" />
          <ColorSwatch color={results[0].shifted} label="Shifted" />
        </div>
      )}
    </div>
  );
}
