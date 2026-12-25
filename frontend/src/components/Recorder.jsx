
import { useState, useRef } from "react";
import {
  transcribeAudio,
  analyzeAnswer
} from "../services/api";

function Recorder() {
  const [question] = useState(
    "Tell me about yourself and your career goals."
  );

  const [recording, setRecording] = useState(false);
  const [audioURL, setAudioURL] = useState(null);
  const [transcript, setTranscript] = useState("");
  const [metrics, setMetrics] = useState(null);
  const [evaluation, setEvaluation] = useState(null);

  const [loading, setLoading] = useState(false);
  const [evaluating, setEvaluating] = useState(false);
  const [error, setError] = useState("");

  const mediaRecorderRef = useRef(null);
  const chunksRef = useRef([]);

  async function startRecording() {
    try {
      setError("");
      setTranscript("");
      setMetrics(null);
      setEvaluation(null);

      if (audioURL) {
        URL.revokeObjectURL(audioURL);
        setAudioURL(null);
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true
      });

      const mediaRecorder = new MediaRecorder(stream);

      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, {
          type: mediaRecorder.mimeType
        });

        setAudioURL(URL.createObjectURL(audioBlob));

        stream.getTracks().forEach((track) => track.stop());

        try {
          setLoading(true);

          const result = await transcribeAudio(audioBlob);

          setTranscript(result.transcript);
          setMetrics(result.metrics);

        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      };

      mediaRecorder.start();
      setRecording(true);

    } catch (err) {
      setError("Please allow microphone access.");
    }
  }

  function stopRecording() {
    mediaRecorderRef.current.stop();
    setRecording(false);
  }

  async function handleEvaluation() {
    try {
      setError("");
      setEvaluating(true);

      const result = await analyzeAnswer(question, transcript);

      setEvaluation(result);

      console.log("AI Evaluation:", result);

    } catch (err) {
      setError(err.message);
    } finally {
      setEvaluating(false);
    }
  }

  return (
    <div style={{ padding: "30px", color: "white" }}>
      <h2>VoiceReady Interview Coach</h2>

      <h3>Interview Question</h3>
      <p>{question}</p>

      {!recording ? (
        <button onClick={startRecording}>
          Start Recording
        </button>
      ) : (
        <button onClick={stopRecording}>
          Stop Recording
        </button>
      )}

      {loading && <p>Transcribing your answer...</p>}

      {audioURL && (
        <div>
          <h3>Your Recording</h3>
          <audio controls src={audioURL} />
        </div>
      )}

      {transcript && (
        <div>
          <h3>Your Transcript</h3>
          <p>{transcript}</p>

          <button
            onClick={handleEvaluation}
            disabled={evaluating}
          >
            {evaluating ? "Evaluating..." : "Evaluate Answer"}
          </button>
        </div>
      )}

      {metrics && (
        <div>
          <h3>Speech Metrics</h3>
          <p>Speaking Speed: {metrics.wpm} WPM</p>
          <p>Filler Words: {metrics.filler_count}</p>
          <p>Long Pauses: {metrics.long_pauses.length}</p>
        </div>
      )}

      {evaluation && (
        <div>
          <h3>AI Evaluation</h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>
            {JSON.stringify(evaluation, null, 2)}
          </pre>
        </div>
      )}

      {error && (
        <p style={{ color: "salmon" }}>{error}</p>
      )}
    </div>
  );
}

export default Recorder;
