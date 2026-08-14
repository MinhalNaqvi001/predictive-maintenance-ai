import joblib
from app.core.config import settings

# This variable will hold the loaded model in memory
model = None

def load_model():
    """Load the trained pipeline into memory."""
    global model

    try:
        model = joblib.load(settings.MODEL_PATH)
        print(f"Model loaded successfully from: {settings.MODEL_PATH}")
    except Exception as e:
        print(f"Failed to load model: {e}")
        model = None


def get_model():
    """Return the loaded model."""
    return model