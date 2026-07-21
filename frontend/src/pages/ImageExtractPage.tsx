import { Loader2 } from "lucide-react";
import { useState } from "react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { ColorSwatch } from "@/components/ColorSwatch/ColorSwatch";
import { ImageUploader } from "@/components/ImageUploader/ImageUploader";
import { useImageUpload } from "@/hooks/useImageUpload";

export function ImageExtractPage() {
  const [numColors, setNumColors] = useState(5);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const { result, loading, error, extract } = useImageUpload();

  const handleSelect = (file: File) => {
    setPreviewUrl(URL.createObjectURL(file));
    void extract(file, numColors);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Extract a palette from an image</h1>
        <p className="text-muted-foreground">
          Upload an image and k-means clustering will find its dominant colors.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload</CardTitle>
          <CardDescription>Works best with a clear, colorful reference image.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap items-end gap-6">
          <ImageUploader onSelect={handleSelect} disabled={loading} />

          <div className="flex w-48 flex-col gap-1.5">
            <Label>Colors: {numColors}</Label>
            <Slider
              value={[numColors]}
              onValueChange={([value]) => setNumColors(value)}
              min={2}
              max={12}
              step={1}
              className="py-2"
            />
          </div>

          {loading && (
            <span className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" />
              Running k-means clustering...
            </span>
          )}
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {(previewUrl || result) && (
        <Card>
          <CardHeader>
            <CardTitle>Result</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-6">
            {previewUrl && (
              <img
                src={previewUrl}
                alt="Uploaded preview"
                className="max-h-64 max-w-72 rounded-2xl object-cover shadow-md"
              />
            )}
            {result && (
              <div className="flex flex-1 flex-wrap content-start gap-3">
                {result.colors.map((color, index) => (
                  <ColorSwatch
                    key={color.hex + index}
                    color={color}
                    label={`${Math.round(result.proportions[index] * 100)}%`}
                  />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
