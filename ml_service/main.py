from fastapi import FastAPI

from app.api.endpoints import router


app = FastAPI(
    title="Servicio Predictivo de Activos TI",
    description="Microservicio FastAPI para inferencia y preparacion ML.",
    version="0.1.0",
)

app.include_router(router)


@app.get("/health", tags=["health"])
def health_check():
    return {
        "status": "ok",
        "service": "ml_service",
    }
