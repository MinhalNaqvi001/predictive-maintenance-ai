import pandas as pd
import shap
from app.services.model_loader import get_model
from app.models.schemas import MachineInput, PredictionResponse, ShapFeature

# We will create the explainer only once (lazy loading)
_explainer = None

def get_explainer(model):
    """Create TreeExplainer only once"""
    global _explainer
    if _explainer is None:
        _explainer = shap.TreeExplainer(model)
    return _explainer


def prepare_input(data: MachineInput, preprocessor):
    """
    Convert raw sensor values → engineered features → transformed data
    """
    input_dict = {
        "Type": data.Type,
        "Air temperature [K]": data.air_temperature,
        "Process temperature [K]": data.process_temperature,
        "Rotational speed [rpm]": data.rotational_speed,
        "Torque [Nm]": data.torque,
        "Tool wear [min]": data.tool_wear
    }

    df = pd.DataFrame([input_dict])

    # Same feature engineering as training
    df["Temp_Diff"] = df["Process temperature [K]"] - df["Air temperature [K]"]
    df["Mechanical_Power"] = df["Torque [Nm]"] * df["Rotational speed [rpm]"]
    df["Wear_per_RPM"] = df["Tool wear [min]"] / (df["Rotational speed [rpm]"] + 1e-5)
    df["Torque_per_Wear"] = df["Torque [Nm]"] / (df["Tool wear [min]"] + 1e-5)

    # Apply the preprocessor from the pipeline
    transformed = preprocessor.transform(df)
    return transformed


def clean_feature_name(name: str) -> str:
    """Make feature names readable"""
    name = name.replace("num__", "").replace("cat__", "")
    name = name.replace("Type_", "Type: ")
    name = name.replace("Air temperature [K]", "Air Temperature")
    name = name.replace("Process temperature [K]", "Process Temperature")
    name = name.replace("Rotational speed [rpm]", "Rotational Speed")
    name = name.replace("Torque [Nm]", "Torque")
    name = name.replace("Tool wear [min]", "Tool Wear")
    name = name.replace("Temp_Diff", "Temperature Difference")
    name = name.replace("Mechanical_Power", "Mechanical Power")
    name = name.replace("Wear_per_RPM", "Wear per RPM")
    name = name.replace("Torque_per_Wear", "Torque per Wear")
    return name


def predict_failure(data: MachineInput) -> PredictionResponse:
    """
    Main prediction + SHAP function
    """
    pipeline = get_model()
    if pipeline is None:
        raise Exception("Model is not loaded")

    # Extract parts from the pipeline
    preprocessor = pipeline.named_steps["preprocessor"]
    model = pipeline.named_steps["classifier"]

    # 1. Prepare input
    X_transformed = prepare_input(data, preprocessor)

    # 2. Get failure probability
    probability = float(model.predict_proba(X_transformed)[0][1])

    # 3. Calculate Risk Level
    if probability < 0.3:
        risk_level = "Low"
    elif probability < 0.7:
        risk_level = "Medium"
    else:
        risk_level = "High"

    # 4. Health Score
    health_score = int((1 - probability) * 100)

    # 5. SHAP Explanation
    explainer = get_explainer(model)
    shap_vals = explainer.shap_values(X_transformed)[0]

    feature_names = preprocessor.get_feature_names_out()
    contributions = list(zip(feature_names, shap_vals))
    contributions = sorted(contributions, key=lambda x: abs(x[1]), reverse=True)

    shap_explanation = []
    for feat, value in contributions[:5]:   # top 5 features
        shap_explanation.append(
            ShapFeature(
                feature=clean_feature_name(feat),
                impact=round(float(value), 4),
                direction="increases_failure" if value > 0 else "decreases_failure"
            )
        )

    return PredictionResponse(
        failure_probability=round(probability, 4),
        risk_level=risk_level,
        machine_health_score=health_score,
        shap_explanation=shap_explanation
    )