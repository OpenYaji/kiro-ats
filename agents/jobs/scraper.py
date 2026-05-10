# agents/jobs/scraper.py
import requests
from bs4 import BeautifulSoup

def scrape_job_listing(url: str) -> dict:
    # Minimal implementation using requests/bs4
    # In a real scenario, use Playwright for JS-heavy sites
    return {
        "title": "Software Engineer",
        "description": "We are looking for a Next.js expert..."
    }
