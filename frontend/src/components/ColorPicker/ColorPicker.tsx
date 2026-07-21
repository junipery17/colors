import type { ChangeEvent } from "react";

interface ColorPickerProps {
  value: string;
  onChange: (hex: string) => void;
  label?: string;
}

export function ColorPicker({ value, onChange, label }: ColorPickerProps) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value.toUpperCase());
  };

  return (
    <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
      {label && <span>{label}</span>}
      <input type="color" value={value} onChange={handleChange} />
      <span style={{ fontFamily: "monospace" }}>{value}</span>
    </label>
  );
}
