import { Palette } from "lucide-react";
import { Link, Route, Routes, useLocation } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { ColorShiftPage } from "./pages/ColorShiftPage";
import { HomePage } from "./pages/HomePage";
import { ImageExtractPage } from "./pages/ImageExtractPage";
import { PaletteBuilderPage } from "./pages/PaletteBuilderPage";

const NAV_LINKS = [
  { to: "/build", label: "Build" },
  { to: "/extract", label: "Extract" },
  { to: "/shift", label: "Shift" },
];

function NavBar() {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-10 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
          <span className="flex size-9 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-sm">
            <Palette className="size-5" />
          </span>
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Palette Studio
          </span>
        </Link>
        <nav className="flex items-center gap-1 rounded-full border border-border/60 bg-muted/50 p-1">
          {NAV_LINKS.map(({ to, label }) => {
            const isActive = location.pathname === to;
            return (
              <Button
                key={to}
                asChild
                variant={isActive ? "default" : "ghost"}
                size="sm"
                className={cn("rounded-full px-4", isActive && "shadow-sm")}
              >
                <Link to={to}>{label}</Link>
              </Button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--secondary)_0%,_var(--background)_55%)]">
      <NavBar />
      <main className="mx-auto max-w-4xl px-6 py-10">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/build" element={<PaletteBuilderPage />} />
          <Route path="/extract" element={<ImageExtractPage />} />
          <Route path="/shift" element={<ColorShiftPage />} />
        </Routes>
      </main>
    </div>
  );
}
