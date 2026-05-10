# agents/tests/test_renderer.py
import pytest
import sys
from pathlib import Path

# Add the agents directory to the path
sys.path.append(str(Path(__file__).parent.parent))

from jobs.renderer import render_to_pdf

def test_render_to_pdf_generates_file(tmp_path):
    data = {"full_name": "John Rey Calipes"}
    output_path = tmp_path / "resume.pdf"
    render_to_pdf(data, str(output_path))
    assert output_path.exists()
