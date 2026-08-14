from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.services.model_loader import load_model
from app.api.routes.predict import router as predict_router

app = FastAPI(
    title=settings.APP_NAME,
    description=settings.APP_DESCRIPTION,
    version=settings.APP_VERSION
)

# ========== ADD CORS HERE ==========
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],          # Allow all origins (for development)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# ===================================

@app.on_event("startup")
def startup_event():
    print("Starting up... Loading the model...")
    load_model()

app.include_router(predict_router, prefix="/api/v1", tags=["Prediction"])

@app.get("/")
def root():
    return {
        "message": f"{settings.APP_NAME} is Running",
        "version": settings.APP_VERSION
    }