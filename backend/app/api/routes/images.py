from fastapi import APIRouter, File, UploadFile

from app.api.deps import read_image_upload
from app.models.schemas import KMeansExtractResponse
from app.services.kmeans_extractor import extract_palette

router = APIRouter(prefix="/images", tags=["images"])


@router.post("/extract-palette", response_model=KMeansExtractResponse)
async def extract_palette_from_image(
    num_colors: int = 5,
    file: UploadFile = File(...),
) -> KMeansExtractResponse:
    image_bytes = await read_image_upload(file)
    colors, proportions = extract_palette(image_bytes, num_colors)
    return KMeansExtractResponse(colors=colors, proportions=proportions)
