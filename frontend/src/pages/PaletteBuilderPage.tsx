import { Sparkles } from "lucide-react";
import { useState } from "react";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { ColorPicker } from "@/components/ColorPicker/ColorPicker";
import { PaletteDisplay } from "@/components/PaletteDisplay/PaletteDisplay";
import { usePalette } from "@/hooks/usePalette";
import type { HarmonyType } from "@/types/palette";

const HARMONIES: { value: HarmonyType; label: string }[] = [
  { value: "complementary", label: "Complementary" },
  { value: "analogous", label: "Analogous" },
  { value: "triadic", label: "Triadic" },
  { value: "split_complementary", label: "Split complementary" },
  { value: "tetradic", label: "Tetradic" },
  { value: "monochromatic", label: "Monochromatic" },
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
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Build a palette</h1>
        <p className="text-muted-foreground">
          Choose a base color and a color-theory harmony to generate a matching set.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>Pick your starting point and let the harmony do the work.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end gap-6">
            <ColorPicker value={baseColor} onChange={setBaseColor} label="Base color" />

            <div className="flex flex-col gap-1.5">
              <Label>Harmony</Label>
              <Select value={harmony} onValueChange={(value) => setHarmony(value as HarmonyType)}>
                <SelectTrigger className="w-52">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {HARMONIES.map((h) => (
                    <SelectItem key={h.value} value={h.value}>
                      {h.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex w-48 flex-col gap-1.5">
              <Label>Colors: {count}</Label>
              <Slider
                value={[count]}
                onValueChange={([value]) => setCount(value)}
                min={2}
                max={10}
                step={1}
                className="py-2"
              />
            </div>
          </div>

          <Button onClick={handleGenerate} disabled={loading} className="w-fit rounded-full px-6">
            <Sparkles className="size-4" />
            {loading ? "Generating..." : "Generate palette"}
          </Button>
        </CardContent>
      </Card>

      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {palette && (
        <Card>
          <CardHeader>
            <CardTitle>Your palette</CardTitle>
          </CardHeader>
          <CardContent>
            <PaletteDisplay palette={palette} />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
