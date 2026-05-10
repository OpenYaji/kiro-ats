# Kiro Edu-Bridge Implementation Plan

> **For Gemini:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** An agent that crawls open educational resources (OERs) to build personalized study guides for local students.

**Architecture:** A Python agent triggered via Next.js API. The agent fetches OER data, processes it into a summary, and stores it in Supabase. The Next.js frontend fetches and displays these guides.

**Tech Stack:** Next.js 16, Python, Supabase, Pytest, Jest

---

### Task 1: Python Agent Core Logging

**Files:**
- Create: `agents/edu/crawler.py`
- Test: `agents/tests/test_crawler.py`

**Step 1: Write the failing test**

```python
# agents/tests/test_crawler.py
import pytest
from edu.crawler import fetch_oer_summary

def test_fetch_oer_summary_returns_expected_format():
    result = fetch_oer_summary("math")
    assert "subject" in result
    assert result["subject"] == "math"
    assert "content" in result
```

**Step 2: Run test to verify it fails**

Run: `pytest agents/tests/test_crawler.py -v`
Expected: FAIL with "ModuleNotFoundError: No module named 'edu'"

**Step 3: Write minimal implementation**

```python
# agents/edu/crawler.py
def fetch_oer_summary(topic: str) -> dict:
    return {
        "subject": topic,
        "content": "Simulated OER content for " + topic
    }
```

**Step 4: Run test to verify it passes**

Run: `pytest agents/tests/test_crawler.py -v`
Expected: PASS

**Step 5: Commit**

```bash
git add agents/tests/test_crawler.py agents/edu/crawler.py
git commit -m "feat(edu): add initial crawler test and mock implementation"
```

### Task 2: Next.js API Route for triggering Agent

**Files:**
- Create: `app/api/edu/route.ts`
- Test: `tests/api/edu.test.ts`

**Step 1: Write the failing test**

```typescript
// tests/api/edu.test.ts
import { GET } from '../../app/api/edu/route';

describe('Edu API', () => {
  it('should return 200 and success message', async () => {
    const req = new Request('http://localhost/api/edu');
    const res = await GET(req);
    const data = await res.json();
    
    expect(res.status).toBe(200);
    expect(data.status).toBe('triggered');
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npx jest tests/api/edu.test.ts`
Expected: FAIL with "Cannot find module '../../app/api/edu/route'"

**Step 3: Write minimal implementation**

```typescript
// app/api/edu/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ status: 'triggered' });
}
```

**Step 4: Run test to verify it passes**

Run: `npx jest tests/api/edu.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add tests/api/edu.test.ts app/api/edu/route.ts
git commit -m "feat(api): add edu trigger endpoint"
```
