# Predictive Maintenance AI

An end-to-end machine learning web application that predicts industrial machine failure risk from sensor data, explains the model’s decisions using SHAP, and provides actionable maintenance insights through a modern web interface.

---

## Overview

This project demonstrates a complete production-style pipeline for **Predictive Maintenance**:

- Train a machine learning model on industrial sensor data
- Build a FastAPI backend that serves real-time predictions + SHAP explanations
- Create a professional React frontend for interactive diagnostics
- Deploy the full stack (Backend on Railway + Frontend on Vercel)

The system takes sensor readings as input and returns:

- Failure Probability
- Risk Level (Low / Medium / High)
- Machine Health Score (0–100)
- SHAP Feature Importance (why the model made the prediction)

---

## Features

- Machine failure risk prediction
- XGBoost classifier with hyperparameter tuning
- Feature engineering (Temperature Difference, Mechanical Power, Wear per RPM, etc.)
- Class imbalance handling (`scale_pos_weight`)
- SHAP-based model explainability
- Failure probability + Risk classification
- Machine Health Score
- Clean FastAPI REST API
- Modern React + Vite frontend
- Fully deployed application

---

## Tech Stack

**Machine Learning**
- Python
- Pandas, NumPy
- Scikit-learn
- XGBoost
- SHAP
- Joblib

**Backend**
- FastAPI
- Uvicorn
- Pydantic

**Frontend**
- React
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

**Deployment**
- Backend → Railway
- Frontend → Vercel

---

## Project Structure

```bash
predictive-maintenance-ai/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── models/
│   │   ├── services/
│   │   └── api/
│   ├── artifacts/
│   │   └── pipeline.joblib
│   └── requirements.txt
├── frontend/
│   ├── src/
│   └── package.json
├── .python-version
└── README.md
