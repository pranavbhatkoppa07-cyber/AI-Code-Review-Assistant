import json
import subprocess


def analyze_with_bandit(file_path):
    try:
        result = subprocess.run(
            [
                "bandit",
                "-f",
                "json",
                file_path
            ],
            capture_output=True,
            text=True
        )

        if result.stdout.strip():
            data = json.loads(result.stdout)
            return data.get("results", [])

        return []

    except Exception as e:
        return {"error": str(e)}