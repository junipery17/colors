import { useState } from "react";

import { ColorSwatch } from "../components/ColorSwatch/ColorSwatch";
import { ImageUploader } from "../components/ImageUploader/ImageUploader";
import { useImageUpload } from "../hooks/useImageUpload";

export function ImageExtractPage() {
  const [numColors, setNumColors] = useState(5);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { result, loading, error, extract } = useImageUpload();

  const handleSelect = (file: File) => {
    setPreviewUrl(URL.createObjectURL(file));
    void extract(file, numColors);
  };

  return (
    <div>
      <h1>Extract a Palette from an Image</h1>
      <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
        <ImageUploader onSelect={handleSelect} disabled={loading} />
        <label>
          Colors
          <input
            type="number"
            min={2}
            max={12}
            value={numColors}
            onChange={(e) => setNumColors(Number(e.target.value))}
          />
        </label>
      </div>

      {loading && <p>Running k-means clustering...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <div style={{ display: "flex", gap: 24, marginTop: 24, flexWrap: "wrap" }}>
        {previewUrl && (
          <img src={previewUrl} alt="Uploaded preview" style={{ maxWidth: 300, borderRadius: 8 }} />
        )}
        {result && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", alignContent: "flex-start" }}>
            {result.colors.map((color, index) => (
              <ColorSwatch
                key={color.hex + index}
                color={color}
                label={`${Math.round(result.proportions[index] * 100)}%`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
