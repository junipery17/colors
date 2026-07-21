import { isLightColor } from "@/utils/colorConversion";
import type { Color } from "@/types/color";

interface ColorSwatchProps {
  color: Color;
  label?: string;
}

export function ColorSwatch({ color, label }: ColorSwatchProps) {
  const textClass = isLightColor(color.hex) ? "text-neutral-900" : "text-neutral-50";

  return (
    <div
      className="flex min-h-28 min-w-28 flex-1 flex-col justify-end rounded-2xl p-3 shadow-md ring-1 ring-black/5 transition-transform hover:-translate-y-0.5 hover:shadow-lg"
      style={{ backgroundColor: color.hex }}
    >
      <span className={`font-mono text-sm font-semibold ${textClass}`}>{color.hex}</span>
      {label && <span className={`text-xs opacity-80 ${textClass}`}>{label}</span>}
    </div>
  );
}
