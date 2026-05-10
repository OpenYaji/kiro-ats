# agents/tests/test_tailor.py
import pytest
import sys
from pathlib import Path

# Add the agents directory to the path
sys.path.append(str(Path(__file__).parent.parent))

from jobs.tailor import tailor_cv

def test_tailor_cv_highlights_keywords():
    master_cv = {"experience": [{"role": "Dev", "bullets": ["Built apps"]}]}
    job_desc = "Seeking React expert"
    result = tailor_cv(master_cv, job_desc)
    assert "React" in str(result) # Expect AI to inject relevant keywords if applicable
