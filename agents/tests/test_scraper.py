# agents/tests/test_scraper.py
import pytest
import sys
from pathlib import Path

# Add the agents directory to the path so we can import from jobs
sys.path.append(str(Path(__file__).parent.parent))

from unittest.mock import patch, MagicMock
from jobs.scraper import scrape_job_listing

@patch('requests.get')
def test_scrape_job_listing_returns_content(mock_get):
    # Mocking a simple HTML page
    mock_response = MagicMock()
    mock_response.status_code = 200
    mock_response.text = "<html><body><h1>Software Engineer</h1><div class='description'>Next.js expert needed.</div></body></html>"
    mock_get.return_value = mock_response
    
    url = "https://example.com/job/123"
    result = scrape_job_listing(url)
    assert result["title"] == "Software Engineer"
    assert "Next.js expert" in result["description"]

def test_scrape_job_listing_invalid_url():
    url = "not-a-url"
    result = scrape_job_listing(url)
    assert result == {}

@patch('requests.get')
def test_scrape_job_listing_error_handling(mock_get):
    mock_get.side_effect = Exception("Connection error")
    url = "https://example.com/error"
    result = scrape_job_listing(url)
    assert result == {}
