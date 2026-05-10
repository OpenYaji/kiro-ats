# agents/jobs/tailor.py
import json
import re
import sys
from pathlib import Path

# Add the parent directory to the path so we can import from shared
sys.path.append(str(Path(__file__).parent.parent))

from shared.ai import generate_text

def tailor_cv(master_cv: dict, job_description: str) -> dict:
    """
    Rewrites CV experience bullet points to align with job requirements.
    """
    prompt = f"""
    You are an expert resume writer. Rewrite the bullet points in the 'experience' section of the provided CV to better align with the job description.
    
    Job Description:
    {job_description}
    
    Master CV:
    {json.dumps(master_cv, indent=2)}
    
    Requirements:
    1. Rewrite bullet points in 'experience' to highlight skills and achievements relevant to the job.
    2. Maintain the truthfulness of the experience (do not invent roles).
    3. Strictly maintain the reference format for "John Rey Calipes" if present.
    4. Return the ENTIRE CV as a valid JSON object matching the original schema.
    5. Return ONLY the JSON object. Do not include markdown formatting or extra text.
    """
    
    try:
        raw_response = generate_text(prompt)
        # Clean up response in case it includes markdown code blocks
        json_match = re.search(r'\{.*\}', raw_response, re.DOTALL)
        if json_match:
            tailored_data = json.loads(json_match.group(0))
        else:
            tailored_data = json.loads(raw_response)
        
        # Basic validation to ensure it's a valid CV object
        if "experience" not in tailored_data:
            tailored_data["experience"] = master_cv.get("experience", [])
            
        return tailored_data
    except Exception as e:
        print(f"Error tailoring CV: {e}")
        # Fallback to original CV on error
        return master_cv

if __name__ == "__main__":
    import sys
    import json
    if len(sys.argv) > 2:
        try:
            # Read CV JSON from first file
            with open(sys.argv[1], 'r', encoding='utf-8') as f:
                master_cv = json.load(f)
            
            # Read job description from second argument (can be text or file path)
            job_description = sys.argv[2]
            if Path(job_description).exists():
                with open(job_description, 'r', encoding='utf-8') as f:
                    job_description = f.read()
            
            result = tailor_cv(master_cv, job_description)
            print(json.dumps(result))
        except Exception as e:
            print(json.dumps({"error": str(e)}))
    else:
        print("Usage: python tailor.py <cv_json_path> <job_description_text_or_path>")
