
from pathlib import Path

import joblib
import pandas as pd

from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

import shap
import numpy as np
# --------------------------------------------------
# 1. LOAD TRAINED MODEL
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "auren_soh_model.pkl"

if not MODEL_PATH.exists():
    raise FileNotFoundError(
        f"Model file not found: {MODEL_PATH}"
    )

artifact = joblib.load(MODEL_PATH)

model = artifact["model"]
FEATURE_COLUMNS = artifact["feature_columns"]

# Initialize SHAP explainer
explainer = shap.TreeExplainer(model)
# --------------------------------------------------
# 2. INITIALIZE FASTAPI
# --------------------------------------------------

app = FastAPI(
    title="AUREN - Battery Intelligence API",
    description=(
        "AI-powered battery State of Health "
        "prediction and analysis."
    ),
    version="1.0.0"
)


# --------------------------------------------------
# 3. INPUT DATA VALIDATION
# --------------------------------------------------

class BatteryInput(BaseModel):

    Cycle: int = Field(gt=0)

    Voltage_Mean: float
    Voltage_Min: float
    Voltage_Max: float
    Voltage_Std: float

    Current_Mean: float
    Current_Min: float
    Current_Max: float
    Current_Std: float

    Temperature_Mean: float
    Temperature_Max: float
    Temperature_Std: float

    Discharge_Duration: float = Field(gt=0)


# --------------------------------------------------
# 4. ROOT ENDPOINT
# --------------------------------------------------

@app.get("/")
def home():

    return {
        "message": "Welcome to AUREN Battery Intelligence API",
        "status": "running",
        "version": "1.0.0"
    }


# --------------------------------------------------
# 5. HEALTH CHECK
# --------------------------------------------------

@app.get("/health")
def health_check():

    return {
        "status": "healthy",
        "model_loaded": model is not None,
        "model_name": artifact["model_name"]
    }


# --------------------------------------------------
# 6. SOH PREDICTION ENDPOINT
# --------------------------------------------------

@app.post("/predict")
def predict_soh(data: BatteryInput):

    try:

        input_data = pd.DataFrame(
            [data.model_dump()]
        )

        # Maintain the exact training feature order
        input_data = input_data[FEATURE_COLUMNS]

        prediction = model.predict(input_data)[0]

        return {
            "predicted_soh": round(float(prediction), 2),
            "unit": "percentage",
            "model": artifact["model_name"]
        }

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(error)}"
        )



@app.post("/explain")
def explain_soh(data: BatteryInput):

    try:
        input_data = pd.DataFrame(
            [data.model_dump()]
        )

        input_data = input_data[FEATURE_COLUMNS]

        # Calculate SHAP values
        shap_values = explainer.shap_values(input_data)

        # Extract contributions for this observation
        contributions = np.asarray(shap_values).reshape(-1)

        # Prepare feature contributions
        explanation = {
            feature: round(float(value), 4)
            for feature, value in zip(
                FEATURE_COLUMNS,
                contributions
            )
        }

        # Sort by absolute contribution
        explanation = dict(
            sorted(
                explanation.items(),
                key=lambda item: abs(item[1]),
                reverse=True
            )
        )

        prediction = float(model.predict(input_data)[0])

        return {
            "predicted_soh": round(prediction, 2),
            "base_value": round(
                float(np.asarray(
                    explainer.expected_value
                ).reshape(-1)[0]), 2
            ),
            "feature_contributions": explanation
        }

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=f"Explanation failed: {str(error)}"
        )
