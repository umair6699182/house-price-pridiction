from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
import joblib
import pandas as pd
from pathlib import Path

app = FastAPI(
    title="House Price Prediction API",
    description="API for predicting house prices using a trained ML model",
    version="1.0.0"
)

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite React
        "http://localhost:3000",  # CRA React
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Safe model path
BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "models" / "house_price_model.pkl"

try:
    model = joblib.load(MODEL_PATH)
except Exception as e:
    model = None
    print(f"Error loading model: {e}")


class HouseData(BaseModel):
    area: float = Field(..., gt=0, example=1600)
    bedrooms: int = Field(..., ge=1, example=4)
    bathrooms: int = Field(..., ge=1, example=3)
    parking: int = Field(..., ge=0, example=2)
    age: int = Field(..., ge=0, example=3)
    location_score: int = Field(..., ge=1, le=3, example=2)


@app.get("/")
def home():
    return {
        "message": "House Price Prediction API is running",
        "docs": "/docs"
    }


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "model_loaded": model is not None
    }


@app.post("/predict")
def predict(data: HouseData):
    if model is None:
        raise HTTPException(
            status_code=500,
            detail="Model is not loaded"
        )

    try:
        input_df = pd.DataFrame([data.model_dump()])

        prediction = model.predict(input_df)

        return {
            "success": True,
            "predicted_price": round(float(prediction[0]), 2)
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(e)}"
        )