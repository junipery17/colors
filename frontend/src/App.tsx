import { Link, Route, Routes } from "react-router-dom";

import { ColorShiftPage } from "./pages/ColorShiftPage";
import { HomePage } from "./pages/HomePage";
import { ImageExtractPage } from "./pages/ImageExtractPage";
import { PaletteBuilderPage } from "./pages/PaletteBuilderPage";

export function App() {
  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: 24 }}>
      <header style={{ marginBottom: 24 }}>
        <Link to="/" style={{ fontWeight: 700, fontSize: "1.25rem" }}>
          Palette Studio
        </Link>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/build" element={<PaletteBuilderPage />} />
        <Route path="/extract" element={<ImageExtractPage />} />
        <Route path="/shift" element={<ColorShiftPage />} />
      </Routes>
    </div>
  );
}
