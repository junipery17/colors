# Palette Studio

A tool for artists to build color palettes with color theory, extract palettes from images via k-means clustering, and shift new colors to match an existing palette.

## Structure

- `backend/` — FastAPI service (color theory, color shifting, k-means image extraction)
- `frontend/` — React + TypeScript (Vite), styled with Tailwind CSS and shadcn/ui

## Running locally

### Backend

```
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API runs at `http://localhost:8000`, docs at `http://localhost:8000/docs`.

### Frontend

```
cd frontend
npm install
npm run dev
```

UI runs at `http://localhost:5173` and proxies `/api/*` to the backend.

### Docker

```
docker compose up --build
```

## Features

- **Palette builder** (`/palettes/generate`) — generates complementary, analogous, triadic, split-complementary, tetradic, or monochromatic harmonies from a base color.
- **Image palette extraction** (`/images/extract-palette`) — runs k-means clustering (scikit-learn) over an uploaded image's pixels to find its dominant colors and their proportions.
- **Color shifting** (`/colors/shift`) — shifts a color's hue/saturation toward the nearest color in a target palette while preserving its lightness.

## UI

The frontend uses [Tailwind CSS](https://tailwindcss.com) and [shadcn/ui](https://ui.shadcn.com) (Radix-based components). To add more components:

```
cd frontend
npx shadcn@latest add <component-name>
```
