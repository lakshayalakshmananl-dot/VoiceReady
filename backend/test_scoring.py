from app.scoring import evaluate_answer

question = "What is machine learning?"

answer = """
Machine learning is a branch of AI where computers learn
patterns from data and make predictions without being
explicitly programmed for every task.
"""

result = evaluate_answer(question, answer)

print(result)