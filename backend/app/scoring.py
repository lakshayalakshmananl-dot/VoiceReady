import json
from app.llm import ask_ai
from app.schemas import InterviewEvaluation


def evaluate_answer(question, answer):

    prompt = f"""
    You are an AI interview evaluator.

    Evaluate the candidate's answer using these four criteria:
    1. Relevance
    2. Clarity
    3. Technical accuracy
    4. Communication

    Give each score between 0 and 10.

    Also provide:
    - Strengths
    - Improvements
    - A sample improved answer

    Interview question: {question}
    Candidate answer: {answer}

    Return ONLY valid JSON in this format:
    {{
        "relevance": 8,
        "clarity": 7,
        "technical_accuracy": 8,
        "communication": 7,
        "strengths": ["Point 1"],
        "improvements": ["Point 1"],
        "sample_answer": "Improved answer here"
    }}
    """

    for attempt in range(2):
        try:
            response = ask_ai(prompt)
            data = json.loads(response)

            evaluation = InterviewEvaluation.model_validate(data)

            return evaluation.model_dump()

        except Exception:
            if attempt == 1:
                raise ValueError("AI returned an invalid evaluation.")