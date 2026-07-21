import { isLightColor } from "../../utils/colorConversion";
import type { Color } from "../../types/color";
import styles from "./ColorSwatch.module.css";

interface ColorSwatchProps {
  color: Color;
  label?: string;
}

export function ColorSwatch({ color, label }: ColorSwatchProps) {
  const textClass = isLightColor(color.hex) ? styles.darkText : styles.lightText;

  return (
    <div className={styles.swatch} style={{ backgroundColor: color.hex }}>
      <span className={`${styles.hexLabel} ${textClass}`}>{color.hex}</span>
      {label && <span className={`${styles.subLabel} ${textClass}`}>{label}</span>}
    </div>
  );
}
