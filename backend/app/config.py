from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    DATABASE_URL: str
    SECRET_KEY: str          # для подписи JWT
    FERNET_KEY: str          # для шифрования секретов ботов в БД
    STEAM_API_KEY: str | None = None
    BACKEND_URL: str = "http://localhost:8000"
    FRONTEND_URL: str = "http://localhost:5173"
    JWT_EXPIRE_MINUTES: int = 60 * 24 * 7
    COOKIE_SECURE: bool = False  # True на проде (https)


settings = Settings()
