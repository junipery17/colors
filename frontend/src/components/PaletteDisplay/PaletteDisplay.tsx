import { ColorSwatch } from "@/components/ColorSwatch/ColorSwatch";
import type { Palette } from "@/types/palette";

interface PaletteDisplayProps {
  palette: Palette;
  proportions?: number[];
}

export function PaletteDisplay({ palette, proportions }: PaletteDisplayProps) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-sm font-medium text-muted-foreground">{palette.name}</h3>
      <div className="flex flex-wrap gap-3">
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
