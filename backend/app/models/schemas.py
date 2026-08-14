from pydantic import BaseModel, Field
from typing import List, Optional

class MachineInput(BaseModel):
    """Data that the client must send"""
    Type: str = Field(..., example="L", description="Machine quality type (L, M, or H)")
    air_temperature: float = Field(..., example=298.1, description="Air temperature in Kelvin")
    process_temperature: float = Field(..., example=308.6, description="Process temperature in Kelvin")
    rotational_speed: float = Field(..., example=1551, description="Rotational speed in rpm")
    torque: float = Field(..., example=42.8, description="Torque in Nm")
    tool_wear: float = Field(..., example=0, description="Tool wear in minutes")


class ShapFeature(BaseModel):
    feature: str
    impact: float
    direction: str   # "increases_failure" or "decreases_failure"


class PredictionResponse(BaseModel):
    failure_probability: float
    risk_level: str
    machine_health_score: int
    shap_explanation: List[ShapFeature]