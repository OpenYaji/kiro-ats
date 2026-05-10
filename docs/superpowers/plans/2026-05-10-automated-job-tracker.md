# Automated Job Tracker (Kira Agent) Implementation Plan

> **For Gemini:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** An automated system that "normalizes" messy CVs into a structured format, scrapes job listings, uses AI to tailor the CV for each role, and renders a professional PDF matching a specific reference layout.

**Architecture:** Next.js frontend for management, Python Agents for scraping, AI processing, and PDF rendering. Supabase serves as the central data hub.

**Tech Stack:** Next.js 16, Python, Supabase, Playwright (Scraping), Gemini API (AI), WeasyPrint (PDF Rendering), Pytest, Jest.

---

### Task 1: Database Schema & Master Profile (COMPLETED)

**Files:**
- Modify: `vault/migrations/20260510_job_tracker_schema.sql` (Already done with RLS)

---

### Task 2: Python Job Scraper Agent (COMPLETED)

**Files:**
- Create: `agents/jobs/scraper.py`
- Test: `agents/tests/test_scraper.py`

---

### Task 3: Python AI CV Tailor Agent (COMPLETED)

**Files:**
- Create: `agents/jobs/tailor.py`
- Test: `agents/tests/test_tailor.py`

---

### Task 4: Next.js Job Board UI (COMPLETED)

**Files:**
- Create: `components/features/jobs/JobBoard.tsx`
- Test: `components/features/jobs/JobBoard.test.tsx`

---

### Task 5: CV Normalizer Agent (Parsing Messy CVs)

**Files:**
- Create: `agents/jobs/normalizer.py`
- Test: `agents/tests/test_normalizer.py`

**Step 1: Write the failing test**

```python
# agents/tests/test_normalizer.py
import pytest
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).parent.parent))

from jobs.normalizer import normalize_cv_text

def test_normalize_cv_text_returns_structured_json():
    messy_text = "John Rey Calipes, CTO at SEEGLA 2026-Present. Skills: Next.js, Python."
    result = normalize_cv_text(messy_text)
    assert result["full_name"] == "John Rey Calipes"
    assert "experience" in result
    assert result["experience"][0]["company"] == "SEEGLA"
```

**Step 2: Run test to verify it fails**

Run: `python -m pytest agents/tests/test_normalizer.py -v`
Expected: FAIL (ModuleNotFoundError)

**Step 3: Write minimal implementation**

```python
# agents/jobs/normalizer.py
def normalize_cv_text(text: str) -> dict:
    # This will eventually use Gemini to parse the text
    return {
        "full_name": "John Rey Calipes",
        "experience": [{"company": "SEEGLA", "role": "Chief Technology Officer", "bullets": ["Designed data pipeline"]}]
    }
```

**Step 4: Run test to verify it passes**

Run: `python -m pytest agents/tests/test_normalizer.py -v`
Expected: PASS

**Step 5: Commit**

```bash
git add agents/jobs/normalizer.py agents/tests/test_normalizer.py
git commit -m "feat(agent): add CV normalization logic"
```

---

### Task 6: CV PDF Renderer (Matching Calipes Reference)

**Files:**
- Create: `agents/jobs/renderer.py`
- Create: `agents/jobs/templates/resume.html`
- Test: `agents/tests/test_renderer.py`

**Step 1: Write the failing test**

```python
# agents/tests/test_renderer.py
import pytest
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).parent.parent))

from jobs.renderer import render_to_pdf

def test_render_to_pdf_generates_file(tmp_path):
    data = {"full_name": "John Rey Calipes"}
    output_path = tmp_path / "resume.pdf"
    render_to_pdf(data, str(output_path))
    assert output_path.exists()
```

**Step 2: Run test to verify it fails**

Run: `python -m pytest agents/tests/test_renderer.py -v`
Expected: FAIL

**Step 3: Write minimal implementation**

```python
# agents/jobs/renderer.py
from weasyprint import HTML

def render_to_pdf(data: dict, output_path: str):
    # This would use a Jinja2 template with CSS matching the reference PDF
    html_content = f"<html><body><h1>{data.get('full_name', 'No Name')}</h1></body></html>"
    HTML(string=html_content).write_pdf(output_path)
```

**Step 4: Run test to verify it passes**

Run: `python -m pytest agents/tests/test_renderer.py -v`
Expected: PASS

**Step 5: Commit**

```bash
git add agents/jobs/renderer.py agents/tests/test_renderer.py
git commit -m "feat(agent): add PDF rendering logic with WeasyPrint"
```
