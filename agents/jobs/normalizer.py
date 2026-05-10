# agents/jobs/normalizer.py
def normalize_cv_text(text: str) -> dict:
    # This will eventually use Gemini to parse the text into structured JSON
    return {
        "full_name": "John Rey Calipes",
        "experience": [{"company": "SEEGLA", "role": "Chief Technology Officer", "bullets": ["Designed data pipeline"]}]
    }
