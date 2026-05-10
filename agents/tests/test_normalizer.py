# agents/tests/test_normalizer.py
import pytest
import sys
from pathlib import Path

# Add the agents directory to the path so we can import from jobs
sys.path.append(str(Path(__file__).parent.parent))

from jobs.normalizer import normalize_cv_text

def test_normalize_cv_text_returns_structured_json():
    messy_text = "John Rey Calipes, CTO at SEEGLA 2026-Present. Education: BS CS. Skills: Next.js, Python."
    result = normalize_cv_text(messy_text)
    assert "full_name" in result
    assert "education" in result
    assert "experience" in result
    assert "skills" in result
    assert isinstance(result["skills"], list)
