from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import colors, images, palettes
from app.core.config import settings

app = FastAPI(title=settings.app_name)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(palettes.router)
app.include_router(colors.router)
app.include_router(images.router)


@app.get("/health")
def health_check() -> dict[str, str]:
    return {"status": "ok"}
