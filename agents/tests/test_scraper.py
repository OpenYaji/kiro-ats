# agents/tests/test_scraper.py
import pytest
import sys
from pathlib import Path

# Add the agents directory to the path so we can import from jobs
sys.path.append(str(Path(__file__).parent.parent))

from jobs.scraper import scrape_job_listing

def test_scrape_job_listing_returns_content():
    # Mocking a simple HTML page
    url = "https://example.com/job/123"
    result = scrape_job_listing(url)
    assert "title" in result
    assert "description" in result
