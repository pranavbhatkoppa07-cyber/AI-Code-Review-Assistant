from ollama import chat


def review_code(code):
    prompt = f"""
You are a senior Python software engineer.

Review the following Python code and provide:

1. Code Summary
2. Bugs (if any)
3. Security Issues
4. Performance Improvements
5. Best Practices
6. Overall Rating (out of 10)

Python Code:

{code}
"""

    response = chat(
        model="llama3.1:latest",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.message.content