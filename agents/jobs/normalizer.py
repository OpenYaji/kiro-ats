# agents/jobs/normalizer.py
import json
import re
import sys
from pathlib import Path

# Add the parent directory to the path so we can import from shared
sys.path.append(str(Path(__file__).parent.parent))

from shared.ai import generate_text

def normalize_cv_text(text: str) -> dict:
    """
    Uses Gemini AI to normalize messy CV text into structured JSON.
    """
    prompt = f"""
    You are an expert recruiter. Extract the following information from the provided CV text into a structured JSON format.
    
    Fields:
    - full_name (string)
    - education (list of objects with: school, degree, year)
    - experience (list of objects with: company, role, dates, bullets)
    - skills (list of strings)
    
    CV Text:
    {text}
    
    Return ONLY the JSON object. Do not include markdown formatting or extra text.
    """
    
    try:
        raw_response = generate_text(prompt)
        # Clean up response in case it includes markdown code blocks
        json_match = re.search(r'\{.*\}', raw_response, re.DOTALL)
        if json_match:
            structured_data = json.loads(json_match.group(0))
        else:
            structured_data = json.loads(raw_response)
            
        # Ensure required keys exist
        for key in ["full_name", "education", "experience", "skills"]:
            if key not in structured_data:
                structured_data[key] = [] if key != "full_name" else "Unknown"
                
        return structured_data
    except Exception as e:
        print(f"Error normalizing CV text: {e}")
        # Fallback stub in case of failure
        return {
            "full_name": "Error Parsing",
            "education": [],
            "experience": [],
            "skills": []
        }

if __name__ == "__main__":
    import sys
    import json
    if len(sys.argv) > 1:
        # Read from file if provided, otherwise from stdin
        try:
            input_text = ""
            if sys.argv[1] == "--stdin":
                input_text = sys.stdin.read()
            else:
                with open(sys.argv[1], 'r', encoding='utf-8') as f:
                    input_text = f.read()
            
            result = normalize_cv_text(input_text)
            print(json.dumps(result))
        except Exception as e:
            print(json.dumps({"error": str(e)}))
    else:
        print("Usage: python normalizer.py <file_path> or --stdin")
