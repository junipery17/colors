import { ArrowRight, ImagePlus, Shuffle, Wand2 } from "lucide-react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const FEATURES = [
  {
    to: "/build",
    icon: Wand2,
    title: "Build a palette",
    description: "Pick a base color and let color theory harmonies do the rest.",
    accent: "from-violet-500/15 to-violet-500/5 text-violet-600 dark:text-violet-300",
  },
  {
    to: "/extract",
    icon: ImagePlus,
    title: "Extract from an image",
    description: "Upload art or a photo and pull its dominant colors with k-means clustering.",
    accent: "from-orange-500/15 to-orange-500/5 text-orange-600 dark:text-orange-300",
  },
  {
    to: "/shift",
    icon: Shuffle,
    title: "Shift a color",
    description: "Nudge any new color so it blends into an existing palette.",
    accent: "from-teal-500/15 to-teal-500/5 text-teal-600 dark:text-teal-300",
  },
];

export function HomePage() {
  return (
    <div className="flex flex-col gap-10">
      <section className="text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
          Color palettes,{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            made playful
          </span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-balance text-muted-foreground">
          A friendly toolkit for artists: build harmonies from color theory, lift a palette
          straight out of an image, or shift new colors to match one you already love.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {FEATURES.map(({ to, icon: Icon, title, description, accent }) => (
          <Link key={to} to={to} className="group">
            <Card className="h-full transition-transform group-hover:-translate-y-1 group-hover:shadow-lg">
              <CardHeader>
                <div
                  className={`mb-2 flex size-11 items-center justify-center rounded-2xl bg-gradient-to-br ${accent}`}
                >
                  <Icon className="size-5" />
                </div>
                <CardTitle className="flex items-center justify-between">
                  {title}
                  <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          </Link>
        ))}
      </section>

      <section className="flex justify-center">
        <Button asChild size="lg" className="rounded-full px-6">
          <Link to="/build">
            Start building <ArrowRight className="size-4" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
