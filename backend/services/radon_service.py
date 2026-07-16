import json
import subprocess


def analyze_with_radon(file_path):
    try:
        result = subprocess.run(
            [
                "radon",
                "cc",
                file_path,
                "-j"
            ],
            capture_output=True,
            text=True
        )

        if result.stdout.strip():
            return json.loads(result.stdout)

        return {}

    except Exception as e:
        return {"error": str(e)}