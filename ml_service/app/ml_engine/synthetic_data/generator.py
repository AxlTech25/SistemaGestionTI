from app.schemas.predict import SyntheticDatasetRequest, SyntheticDatasetResponse


def generate_synthetic_dataset(
    payload: SyntheticDatasetRequest,
) -> SyntheticDatasetResponse:
    return SyntheticDatasetResponse(
        status="queued_mock",
        total_registros=payload.total_registros,
        output_path="app/ml_engine/synthetic_data/dataset_sintetico_mock.csv",
        message=(
            "Generacion sintetica simulada. No se escribio ningun dataset real "
            "ni se entreno un modelo."
        ),
    )
