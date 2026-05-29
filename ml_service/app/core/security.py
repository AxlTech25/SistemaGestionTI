from fastapi import Header, HTTPException, status

from app.core.config import settings


def validate_api_key(x_api_key: str = Header(default="")):
    if x_api_key != settings.api_key:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="API key invalida para comunicacion interna.",
        )
