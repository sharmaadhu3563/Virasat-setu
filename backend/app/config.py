from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    PROJECT_NAME: str = "VirasatSetu Cultural Heritage Platform"
    API_V1_STR: str = "/api/v1"
    
    # Database
    DATABASE_URL: str = "sqlite:///./virasatsetu.db"
    
    # Security / Keys (Placeholder for actual API integrations)
    SECRET_KEY: str = "supersecretkeyforvirasatsetuculturalplatform2026!#"
    GEMINI_API_KEY: str = "" # Can be loaded from ENV
    
    class Config:
        case_sensitive = True

settings = Settings()
