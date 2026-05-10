# agents/tests/test_tailor.py
import pytest
import sys
import json
from pathlib import Path
from unittest.mock import patch

# Add the agents directory to the path
sys.path.append(str(Path(__file__).parent.parent))

from jobs.tailor import tailor_cv

@patch('jobs.tailor.generate_text')
def test_tailor_cv_highlights_keywords(mock_generate):
    master_cv = {
        "full_name": "John Rey Calipes",
        "education": [],
        "experience": [
            {
                "company": "Tech Corp",
                "role": "Software Engineer",
                "dates": "2020 - Present",
                "bullets": ["Developed web applications", "Managed database"]
            }
        ],
        "skills": ["JavaScript", "SQL"]
    }
    job_desc = "Seeking a Senior React Developer with experience in Next.js."
    
    # Mocked AI response
    tailored_cv = master_cv.copy()
    tailored_cv["experience"][0]["bullets"] = ["Built high-performance React and Next.js applications"]
    mock_generate.return_value = json.dumps(tailored_cv)
    
    result = tailor_cv(master_cv, job_desc)
    
    assert result["full_name"] == "John Rey Calipes"
    assert "Next.js" in result["experience"][0]["bullets"][0]
    mock_generate.assert_called_once()
