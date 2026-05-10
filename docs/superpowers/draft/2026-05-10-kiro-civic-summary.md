# Kiro Civic-Summary Implementation Plan

> **For Gemini:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** An agent that summarizes municipal meeting minutes into plain language for community members.

**Architecture:** Python agent uses a mock NLP/Summary service to process long text blobs of meeting minutes. Summaries are stored in Supabase for public viewing in the Next.js app.

**Tech Stack:** Next.js 16, Python, Supabase, Pytest

---

### Task 1: Plain Language Summarizer

**Files:**
- Create: `agents/civic/summarizer.py`
- Test: `agents/tests/test_civic_summarizer.py`

**Step 1: Write the failing test**

```python
# agents/tests/test_civic_summarizer.py
import pytest
from civic.summarizer import simple_summary

def test_simple_summary_reduces_length():
    long_text = "The council has deliberated extensively on the proposed ordinance regarding the renovation of the public park infrastructure."
    result = simple_summary(long_text)
    assert len(result) < len(long_text)
    assert "park" in result.lower()
```

**Step 2: Run test to verify it fails**

Run: `pytest agents/tests/test_civic_summarizer.py -v`
Expected: FAIL

**Step 3: Write minimal implementation**

```python
# agents/civic/summarizer.py
def simple_summary(text: str) -> str:
    # Minimal mock logic: keep first sentence
    return text.split(".")[0] + "."
```

**Step 4: Run test to verify it passes**

Run: `pytest agents/tests/test_civic_summarizer.py -v`
Expected: PASS

**Step 5: Commit**

```bash
git add agents/tests/test_civic_summarizer.py agents/civic/summarizer.py
git commit -m "feat(civic): add simple summary logic"
```

### Task 2: Meeting List UI

**Files:**
- Create: `components/features/civic/MeetingList.tsx`
- Test: `components/features/civic/MeetingList.test.tsx`

**Step 1: Write the failing test**

```typescript
// components/features/civic/MeetingList.test.tsx
import { render, screen } from '@testing-library/react';
import MeetingList from './MeetingList';

describe('MeetingList', () => {
  it('renders a summary for each meeting', () => {
    const meetings = [{ id: 1, date: '2026-05-10', summary: 'Park project approved.' }];
    render(<MeetingList meetings={meetings} />);
    expect(screen.getByText('Park project approved.')).toBeInTheDocument();
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npx jest components/features/civic/MeetingList.test.tsx`
Expected: FAIL

**Step 3: Write minimal implementation**

```typescript
// components/features/civic/MeetingList.tsx
export default function MeetingList({ meetings }: { meetings: any[] }) {
  return (
    <div className="space-y-4">
      {meetings.map(m => (
        <div key={m.id} className="p-4 shadow border rounded">
          <p className="text-sm text-gray-500">{m.date}</p>
          <p>{m.summary}</p>
        </div>
      ))}
    </div>
  );
}
```

**Step 4: Run test to verify it passes**

Run: `npx jest components/features/civic/MeetingList.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add components/features/civic/MeetingList.test.tsx components/features/civic/MeetingList.tsx
git commit -m "feat(ui): add MeetingList summary display"
```
