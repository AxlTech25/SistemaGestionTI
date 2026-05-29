from fastapi import APIRouter, Depends

from app.core.security import validate_api_key
from app.schemas.predict import (
    PredictRequest,
    PredictResponse,
    SyntheticDatasetRequest,
    SyntheticDatasetResponse,
)
from app.services.prediction_service import predict_failure
from app.ml_engine.synthetic_data.generator import generate_synthetic_dataset


router = APIRouter(
    prefix="",
    tags=["ml"],
    dependencies=[Depends(validate_api_key)],
)


@router.post("/predict", response_model=PredictResponse)
def predict(payload: PredictRequest):
    return predict_failure(payload)


@router.post("/generate-synthetic", response_model=SyntheticDatasetResponse)
def generate_synthetic(payload: SyntheticDatasetRequest):
    return generate_synthetic_dataset(payload)
