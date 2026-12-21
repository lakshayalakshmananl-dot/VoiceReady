# VoiceReady 🎙️

### AI-Powered Voice Interview Coach

VoiceReady is an AI-powered interview preparation platform designed to help users improve their interview communication and answer quality through voice-based practice and personalised feedback.

## Overview

Users can practise interview questions by speaking their answers. VoiceReady aims to analyse their responses across content quality and speaking delivery, then provide actionable suggestions for improvement.

## Planned Features

- Voice-based interview practice
- Automatic speech-to-text transcription
- AI-powered answer evaluation
- Structured feedback and scoring
- Speaking metrics such as words per minute, filler words and pauses
- Resume-aware interview questions
- Practice history and performance tracking

## Tech Stack

| Component | Technology |
|---|---|
| Backend | Python, FastAPI |
| LLM | Groq API |
| AI Model | GPT-OSS 20B |
| Validation | Pydantic |
| Frontend | React, Vite |
| Database | SQLite |
| Speech Recognition | Whisper via Groq |
| Vector Search | FAISS |

## Project Status

Currently in development.

**Completed:** Initial FastAPI backend, health endpoint and first successful Groq LLM integration.

## Getting Started

Setup instructions will be added as the application develops.

## Project Structure

```text
VoiceReady/
├── backend/
├── frontend/
├── eval/
├── .gitignore
└── README.md
```

## Vision

To make interview preparation more accessible through realistic voice practice, intelligent feedback and measurable communication improvement.