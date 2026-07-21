import { ColorSwatch } from "../ColorSwatch/ColorSwatch";
import type { Palette } from "../../types/palette";

interface PaletteDisplayProps {
  palette: Palette;
  proportions?: number[];
}

export function PaletteDisplay({ palette, proportions }: PaletteDisplayProps) {
  return (
    <div>
      <h3>{palette.name}</h3>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        {palette.colors.map((color, index) => (
          <ColorSwatch
            key={color.hex + index}
            color={color}
            label={proportions ? `${Math.round(proportions[index] * 100)}%` : undefined}
          />
        ))}
      </div>
    </div>
  );
}
