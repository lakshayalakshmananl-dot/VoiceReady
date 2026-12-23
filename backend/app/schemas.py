
from pydantic import BaseModel, Field


class InterviewEvaluation(BaseModel):

    relevance: int = Field(ge=0, le=10)

    clarity: int = Field(ge=0, le=10)

    technical_accuracy: int = Field(ge=0, le=10)

    communication: int = Field(ge=0, le=10)

    strengths: list[str]

    improvements: list[str]

    sample_answer: str
class InterviewRequest(BaseModel):
    question: str
    answer: str