import { ArrowRight, Shuffle } from "lucide-react";
import { useState } from "react";

import { shiftColorsToPalette } from "@/api/palettes";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { ColorPicker } from "@/components/ColorPicker/ColorPicker";
import { ColorSwatch } from "@/components/ColorSwatch/ColorSwatch";
import type { ColorShiftResult } from "@/types/color";

export function ColorShiftPage() {
  const [targetColor, setTargetColor] = useState("#FF0000");
  const [paletteColors, setPaletteColors] = useState(["#283044", "#78A1BB", "#EBF5EE", "#BFA89E", "#8B786D"]);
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
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Shift a color to match a palette</h1>
        <p className="text-muted-foreground">
          Nudge a color's hue and saturation toward the closest color in your target palette.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Colors</CardTitle>
          <CardDescription>Pick the color to shift and the palette it should blend into.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <ColorPicker value={targetColor} onChange={setTargetColor} label="Color to shift" />

          <div className="flex flex-col gap-1.5">
            <Label>Target palette</Label>
            <div className="flex flex-wrap gap-4">
              {paletteColors.map((hex, index) => (
                <ColorPicker key={index} value={hex} onChange={(value) => updatePaletteColor(index, value)} />
              ))}
            </div>
          </div>

          <Button onClick={() => void handleShift()} disabled={loading} className="w-fit rounded-full px-6">
            <Shuffle className="size-4" />
            {loading ? "Shifting..." : "Shift color"}
          </Button>
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {results.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Result</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <ColorSwatch color={results[0].original} label="Original" />
            <ArrowRight className="size-5 shrink-0 text-muted-foreground" />
            <ColorSwatch color={results[0].shifted} label="Shifted" />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
