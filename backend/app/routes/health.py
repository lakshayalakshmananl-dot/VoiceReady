
from fastapi import APIRouter

# Create a router
router = APIRouter()


@router.get("/")
def home():
    return {
        "message": "Welcome to VoiceReady!",
        "status": "Backend is running"
    }


@router.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "VoiceReady"
    }
