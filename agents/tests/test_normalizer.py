# agents/tests/test_normalizer.py
import pytest
import sys
from pathlib import Path

# Add the agents directory to the path so we can import from jobs
sys.path.append(str(Path(__file__).parent.parent))

from jobs.normalizer import normalize_cv_text

def test_normalize_cv_text_returns_structured_json():
    messy_text = "John Rey Calipes, CTO at SEEGLA 2026-Present. Skills: Next.js, Python."
    result = normalize_cv_text(messy_text)
    assert result["full_name"] == "John Rey Calipes"
    assert "experience" in result
    assert result["experience"][0]["company"] == "SEEGLA"
