# agents/jobs/scraper.py
import requests
from bs4 import BeautifulSoup
import re

def scrape_job_listing(url: str) -> dict:
    """
    Scrapes a job listing from a given URL.
    Attempts to extract the job title and description.
    """
    try:
        # Basic validation
        if not url.startswith('http'):
            return {}

        headers = {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Try to find title
        title = ""
        # Common patterns for job titles
        title_tags = soup.find_all(['h1', 'h2'])
        if title_tags:
            title = title_tags[0].get_text(strip=True)
        else:
            title_tag = soup.find('title')
            if title_tag:
                title = title_tag.get_text(strip=True)

        # Try to find description
        description = ""
        # Remove script and style elements
        for script in soup(["script", "style"]):
            script.decompose()
            
        # Common containers for job descriptions
        body = soup.find('body')
        if body:
            # Simple heuristic: join all p tags or use text from likely containers
            desc_containers = soup.find_all(['div', 'section'], class_=re.compile(r'description|job-details|about', re.I))
            if desc_containers:
                description = "\n".join([c.get_text(separator=' ', strip=True) for c in desc_containers])
            else:
                # Fallback: get all paragraph text
                p_tags = soup.find_all('p')
                if p_tags:
                    description = "\n".join([p.get_text(strip=True) for p in p_tags if len(p.get_text()) > 20])
                else:
                    description = body.get_text(separator=' ', strip=True)

        return {
            "title": title or "Unknown Title",
            "description": description or "No description found."
        }
    except Exception as e:
        print(f"Error scraping {url}: {e}")
        return {}

if __name__ == "__main__":
    import sys
    import json
    if len(sys.argv) > 1:
        url = sys.argv[1]
        result = scrape_job_listing(url)
        print(json.dumps(result))
    else:
        print("Usage: python scraper.py <url>")
