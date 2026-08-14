from pathlib import Path

class Settings:
    APP_NAME: str = "Predictive Maintenance API"
    APP_VERSION: str = "1.0.0"
    APP_DESCRIPTION: str = "AI-Powered Machine Failure Risk Analyzer"

    # Calculate the base directory
    BASE_DIR = Path(__file__).resolve().parent.parent.parent
    MODEL_PATH = BASE_DIR / "artifacts" / "pipeline.joblib"

    API_PREFIX: str = "/api/v1"

settings = Settings()
