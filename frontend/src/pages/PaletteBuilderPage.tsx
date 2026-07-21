import { useState } from "react";

import { ColorPicker } from "../components/ColorPicker/ColorPicker";
import { PaletteDisplay } from "../components/PaletteDisplay/PaletteDisplay";
import { usePalette } from "../hooks/usePalette";
import type { HarmonyType } from "../types/palette";

const HARMONIES: HarmonyType[] = [
  "complementary",
  "analogous",
  "triadic",
  "split_complementary",
  "tetradic",
  "monochromatic",
];

export function PaletteBuilderPage() {
  const [baseColor, setBaseColor] = useState("#3366CC");
  const [harmony, setHarmony] = useState<HarmonyType>("complementary");
  const [count, setCount] = useState(5);
  const { palette, loading, error, generate } = usePalette();

  const handleGenerate = () => {
    void generate({ base_color: baseColor, harmony, count });
  };

  return (
    <div>
      <h1>Build a Palette</h1>
      <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
        <ColorPicker value={baseColor} onChange={setBaseColor} label="Base color" />
        <label>
          Harmony
          <select value={harmony} onChange={(e) => setHarmony(e.target.value as HarmonyType)}>
            {HARMONIES.map((h) => (
              <option key={h} value={h}>
                {h.replace("_", " ")}
              </option>
            ))}
          </select>
        </label>
        <label>
          Colors
          <input
            type="number"
            min={2}
            max={10}
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
          />
        </label>
        <button onClick={handleGenerate} disabled={loading}>
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>

      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {palette && (
        <div style={{ marginTop: 24 }}>
          <PaletteDisplay palette={palette} />
        </div>
      )}
    </div>
  );
}
