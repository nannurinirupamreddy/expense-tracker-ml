from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import joblib
import numpy as np
import uvicorn
import os
from pathlib import Path

# Base Models Importing
from ExpensePrediction import ExpensePrediction
from RiskPrediction import RiskPrediction
from SimilarUser import SimilarUser

app = FastAPI()

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Get the directory where this script is located
BASE_DIR = Path(__file__).resolve().parent
ML_DIR = BASE_DIR.parent / "ml"

# Linear Regression Model
linear_reg_model = joblib.load("../ml/linear_model.pkl")
linear_reg_scaler = joblib.load("../ml/linear_scaler.pkl")

# Logistic Regression Model
logistic_reg_model = joblib.load("../ml/logistic_model.pkl")
logistic_reg_scaler = joblib.load("../ml/logistic_scaler.pkl")

# KNN Model
knn_model = joblib.load("../ml/knn_model.pkl")
knn_scaler = joblib.load("../ml/knn_scaler.pkl")

@app.post("/predict-expense")
def predict_expense(data: ExpensePrediction):
    # Validate inputs
    if data.day_of_month <= 0 or data.day_of_month > 31:
        raise HTTPException(status_code=400, detail="day_of_month must be between 1 and 31")
    if data.transactions_so_far < 0:
        raise HTTPException(status_code=400, detail="transactions_so_far cannot be negative")
    if data.avg_daily_spend < 0:
        raise HTTPException(status_code=400, detail="avg_daily_spend cannot be negative")
    if data.spend_so_far < 0:
        raise HTTPException(status_code=400, detail="spend_so_far cannot be negative")
    
    # Check if all values are zero (invalid input)
    if (data.transactions_so_far == 0 and data.avg_daily_spend == 0 and data.spend_so_far == 0):
        raise HTTPException(status_code=400, detail="At least one of transactions_so_far, avg_daily_spend, or spend_so_far must be greater than 0")
    
    X = np.array([[data.day_of_month, data.transactions_so_far, data.avg_daily_spend, data.spend_so_far]])

    X_scaled = linear_reg_scaler.transform(X)

    prediction = linear_reg_model.predict(X_scaled)

    return {
        "predicted_monthly_spend": round(float(prediction[0]), 2)
    }

@app.post("/predict-risk")
def predict_risk(data: RiskPrediction):
    # Validate inputs
    if data.budget < 0:
        raise HTTPException(status_code=400, detail="budget cannot be negative")
    if data.spend_so_far < 0:
        raise HTTPException(status_code=400, detail="spend_so_far cannot be negative")
    if data.avg_daily_spend < 0:
        raise HTTPException(status_code=400, detail="avg_daily_spend cannot be negative")
    if data.category_variance < 0:
        raise HTTPException(status_code=400, detail="category_variance cannot be negative")
    
    # Check if all values are zero (invalid input)
    if (data.budget == 0 and data.spend_so_far == 0 and data.avg_daily_spend == 0 and data.category_variance == 0):
        raise HTTPException(status_code=400, detail="At least one of budget, spend_so_far, avg_daily_spend, or category_variance must be greater than 0")
    
    X = np.array([[data.budget, data.spend_so_far, data.avg_daily_spend, data.category_variance]])

    X_scaled = logistic_reg_scaler.transform(X)

    prob = logistic_reg_model.predict_proba(X_scaled)[0][1]

    return {
        "overspend_probability": round(float(prob), 3),
        "risk": "High" if prob >= 0.5 else "Low"
    }

@app.post("/similar-users")
def find_similar_users(data: SimilarUser):
    X = np.array([[ 
        data.avg_daily_spend,
        data.transactions_so_far,
        data.category_variance
    ]])

    X_scaled = knn_scaler.transform(X)
    distances, indices = knn_model.kneighbors(X_scaled)

    return {
        "neighbor_indices": indices.tolist(),
        "distances": distances.tolist()
    }

if __name__ == '__main__':
    uvicorn.run(app, host='0.0.0.0', port=8000)