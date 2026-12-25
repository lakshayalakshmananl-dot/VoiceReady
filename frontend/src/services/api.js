
const API_BASE_URL = "http://localhost:8000";

export async function checkBackend() {
  const response = await fetch(`${API_BASE_URL}/api/health`);

  if (!response.ok) {
    throw new Error("Backend connection failed");
  }

  return response.json();
}

export async function transcribeAudio(audioBlob) {
  const formData = new FormData();

  formData.append("file", audioBlob, "recording.webm");

  const response = await fetch(`${API_BASE_URL}/api/transcribe`, {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Transcription failed");
  }

  return response.json();
}

export async function analyzeAnswer(question, answer) {
  const response = await fetch(`${API_BASE_URL}/api/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      question: question,
      answer: answer
    })
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "AI evaluation failed");
  }

  return response.json();
}
