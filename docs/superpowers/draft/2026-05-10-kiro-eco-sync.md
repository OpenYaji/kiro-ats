# Kiro Eco-Sync Implementation Plan

> **For Gemini:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** An agent that monitors local municipality data for waste schedules and provides an AI-powered "where does this item go?" lookup.

**Architecture:** Python agent that processes mock municipal CSV/JSON data and categorizes waste items. Next.js exposes a search interface for the community to look up disposal rules.

**Tech Stack:** Next.js 16, Python, Supabase, Pytest

---

### Task 1: Eco Categorization Agent

**Files:**
- Create: `agents/eco/categorizer.py`
- Test: `agents/tests/test_categorizer.py`

**Step 1: Write the failing test**

```python
# agents/tests/test_categorizer.py
import pytest
from eco.categorizer import categorize_item

def test_categorize_item_returns_correct_bin():
    result = categorize_item("plastic bottle")
    assert result == "recycling"
    
    result_trash = categorize_item("candy wrapper")
    assert result_trash == "trash"
```

**Step 2: Run test to verify it fails**

Run: `pytest agents/tests/test_categorizer.py -v`
Expected: FAIL

**Step 3: Write minimal implementation**

```python
# agents/eco/categorizer.py
def categorize_item(item_name: str) -> str:
    if "plastic" in item_name.lower():
        return "recycling"
    return "trash"
```

**Step 4: Run test to verify it passes**

Run: `pytest agents/tests/test_categorizer.py -v`
Expected: PASS

**Step 5: Commit**

```bash
git add agents/tests/test_categorizer.py agents/eco/categorizer.py
git commit -m "feat(eco): add basic item categorizer logic"
```

### Task 2: Search Interface UI

**Files:**
- Create: `components/features/agents/EcoSearch.tsx`
- Test: `components/features/agents/EcoSearch.test.tsx`

**Step 1: Write the failing test**

```typescript
// components/features/agents/EcoSearch.test.tsx
import { render, screen } from '@testing-library/react';
import EcoSearch from './EcoSearch';

describe('EcoSearch', () => {
  it('renders a search input', () => {
    render(<EcoSearch />);
    expect(screen.getByPlaceholderText('What do you want to throw away?')).toBeInTheDocument();
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npx jest components/features/agents/EcoSearch.test.tsx`
Expected: FAIL

**Step 3: Write minimal implementation**

```typescript
// components/features/agents/EcoSearch.tsx
export default function EcoSearch() {
  return (
    <div>
      <input type="text" placeholder="What do you want to throw away?" className="border p-2" />
      <button className="bg-green-500 text-white p-2">Search</button>
    </div>
  );
}
```

**Step 4: Run test to verify it passes**

Run: `npx jest components/features/agents/EcoSearch.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add components/features/agents/EcoSearch.test.tsx components/features/agents/EcoSearch.tsx
git commit -m "feat(ui): add EcoSearch component"
```
