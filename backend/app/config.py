"""Configuration settings for Polocel backend."""
from pydantic_settings import BaseSettings
from typing import Optional


class Settings(BaseSettings):
    """Application settings."""
    
    # API Configuration
    API_TITLE: str = "Polocel API"
    API_VERSION: str = "1.0.0"
    DEBUG: bool = False
    
    # Groq API
    GROQ_API_KEY: str
    GROQ_MODEL: str = "llama-3.1-70b-versatile"
    
    # Celo Configuration
    CELO_RPC_URL: str = "https://alfajores-forno.celo-testnet.org"
    CELO_CHAIN_ID: int = 44787  # Alfajores testnet
    CELO_MAINNET_CHAIN_ID: int = 42220
    
    # Ubeswap
    UBESWAP_ROUTER_ADDRESS: str = "0xE3D8bd6Aed4F159bc8000a9cD47CffDb4F7E8322"
    
    # Database
    DATABASE_URL: Optional[str] = None
    
    # CORS
    CORS_ORIGINS: list[str] = [
        "http://localhost:3000",
        "http://localhost:3001",
    ]
    
    # Environment
    ENVIRONMENT: str = "development"
    
    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
