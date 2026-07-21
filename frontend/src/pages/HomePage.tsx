import { Link } from "react-router-dom";

export function HomePage() {
  return (
    <div>
      <h1>Palette Studio</h1>
      <p>Build color palettes with color theory, extract them from images, or shift new colors to match one.</p>
      <nav style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <Link to="/build">Build a palette from color theory</Link>
        <Link to="/extract">Extract a palette from an image</Link>
        <Link to="/shift">Shift colors to match a palette</Link>
      </nav>
    </div>
  );
}
