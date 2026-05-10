import os
import google.generativeai as genai
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables from .env.local
ROOT_DIR = Path(__file__).parent.parent.parent
env_path = ROOT_DIR / '.env.local'
load_dotenv(dotenv_path=env_path)

def generate_text(prompt: str) -> str:
    api_key = os.getenv("GEMINI_API_KEY")
    
    if not api_key:
        raise ValueError("GEMINI_API_KEY is not defined in the environment variables.")
    
    if not prompt or not prompt.strip():
        raise ValueError("Prompt cannot be empty.")
        
    try:
        genai.configure(api_key=api_key)
        model = genai.GenerativeModel(model_name="gemini-1.5-flash")
        response = model.generate_content(prompt)
        return response.text
    except Exception as e:
        print(f"Error calling Gemini API: {e}")
        raise ValueError(f"Failed to generate text: {str(e)}")
