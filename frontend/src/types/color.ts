export interface RGB {
  r: number;
  g: number;
  b: number;
}

export type HSL = [hue: number, saturation: number, lightness: number];

export interface Color {
  hex: string;
  rgb: RGB;
  hsl: HSL;
}

export interface ColorShiftResult {
  original: Color;
  shifted: Color;
}
