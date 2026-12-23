from fastapi import FastAPI, UploadFile, File, HTTPException

from app.transcribe import transcribe_audio
from app.metrics import calculate_metrics
from app.scoring import evaluate_answer
from app.schemas import InterviewRequest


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


@app.post("/api/transcribe")
async def transcribe(file: UploadFile = File(...)):
    try:
        audio = (
            file.filename,
            file.file,
            "audio/mp4"
        )

        result = transcribe_audio(audio)

        words = [
            {
                "word": word["word"],
                "start": word["start"],
                "end": word["end"]
            }
            for word in result.words
        ]

        metrics = calculate_metrics(words)

        return {
            "transcript": result.text,
            "words": words,
            "metrics": metrics
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/analyze")
def analyze(request: InterviewRequest):
    try:
        result = evaluate_answer(
            request.question,
            request.answer
        )

        return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))