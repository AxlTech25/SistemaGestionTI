from pydantic import BaseModel, Field


class PredictRequest(BaseModel):
    edad_dias: int = Field(
        ge=0,
        description="Edad del equipo en dias desde su fecha de adquisicion.",
    )
    criticidad_codificada: int = Field(
        ge=0,
        le=3,
        description="Criticidad codificada: 0=Baja, 1=Media, 2=Alta, 3=Critica.",
    )
    temperatura_promedio: float = Field(
        ge=0,
        le=120,
        description="Temperatura promedio del equipo en grados Celsius.",
    )
    uso_cpu_pico: float = Field(
        ge=0,
        le=100,
        description="Uso pico de CPU en porcentaje.",
    )
    conteo_errores_sistema: int = Field(
        ge=0,
        description="Cantidad de errores de sistema registrados.",
    )
    frecuencia_fallas_previas: int = Field(
        ge=0,
        description="Cantidad de fallas historicas asociadas al equipo.",
    )
    tiempo_fuera_servicio_min: int = Field(
        ge=0,
        description="Minutos acumulados fuera de servicio.",
    )


class PredictResponse(BaseModel):
    dias_estimados: int = Field(
        ge=15,
        le=40,
        description="Ventana estimada de falla. Mock limitado entre 15 y 40 dias.",
    )
    requiere_reemplazo: bool
    score_riesgo: float = Field(
        ge=0,
        le=1,
        description="Score mock de riesgo normalizado.",
    )
    modelo_version: str


class SyntheticDatasetRequest(BaseModel):
    total_registros: int = Field(
        default=100,
        ge=1,
        le=10000,
        description="Cantidad de registros sinteticos a generar.",
    )
    incluir_ruido: bool = Field(
        default=True,
        description="Indica si el dataset mock incluye variacion aleatoria.",
    )


class SyntheticDatasetResponse(BaseModel):
    status: str
    total_registros: int
    output_path: str
    message: str
