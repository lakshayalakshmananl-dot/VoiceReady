from fastapi import FastAPI

app = FastAPI(
    title="VoiceReady API",
    description="AI-powered interview preparation platform",
    version="1.0.0"
)

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "application": "VoiceReady"
    }