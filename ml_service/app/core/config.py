from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Servicio Predictivo de Activos TI"
    api_key: str = "change-me-internal-key"

    model_config = SettingsConfigDict(
        env_file=".env",
        env_prefix="ML_SERVICE_",
        extra="ignore",
    )


settings = Settings()
