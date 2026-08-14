from fastapi import APIRouter, HTTPException
from app.models.schemas import MachineInput, PredictionResponse
from app.services.prediction import predict_failure

# Create a router
router = APIRouter()

@router.post("/predict", response_model=PredictionResponse)
def predict(data: MachineInput):
    """
    Predict machine failure risk based on sensor data.
    """
    try:
        result = predict_failure(data)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))