from app.schemas.predict import PredictRequest, PredictResponse


MODEL_VERSION = "mock-risk-rules-v0.1"


def predict_failure(payload: PredictRequest) -> PredictResponse:
    risk_score = _calculate_mock_risk(payload)
    dias_estimados = _map_risk_to_days(risk_score)

    return PredictResponse(
        dias_estimados=dias_estimados,
        requiere_reemplazo=risk_score >= 0.72,
        score_riesgo=round(risk_score, 4),
        modelo_version=MODEL_VERSION,
    )


def _calculate_mock_risk(payload: PredictRequest) -> float:
    age_factor = min(payload.edad_dias / 2200, 1)
    criticality_factor = payload.criticidad_codificada / 3
    temperature_factor = min(payload.temperatura_promedio / 90, 1)
    cpu_factor = payload.uso_cpu_pico / 100
    errors_factor = min(payload.conteo_errores_sistema / 80, 1)
    failures_factor = min(payload.frecuencia_fallas_previas / 10, 1)
    downtime_factor = min(payload.tiempo_fuera_servicio_min / 1440, 1)

    risk_score = (
        age_factor * 0.15
        + criticality_factor * 0.15
        + temperature_factor * 0.18
        + cpu_factor * 0.12
        + errors_factor * 0.16
        + failures_factor * 0.16
        + downtime_factor * 0.08
    )

    return max(0, min(risk_score, 1))


def _map_risk_to_days(risk_score: float) -> int:
    return round(40 - (risk_score * 25))
