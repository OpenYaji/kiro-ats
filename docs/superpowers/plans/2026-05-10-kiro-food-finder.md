# Kiro Food-Finder Implementation Plan

> **For Gemini:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** An agent that aggregates real-time data from local food banks and community pantries to show availability and operating hours.

**Architecture:** Python agent fetches data from a mock Food Bank API or CSV, processes it into a standard format, and stores it in Supabase. Next.js displays the locations on a map or list.

**Tech Stack:** Next.js 16, Python, Supabase, Pytest, Jest

---

### Task 1: Food Bank Data Parser

**Files:**
- Create: `agents/food/parser.py`
- Test: `agents/tests/test_food_parser.py`

**Step 1: Write the failing test**

```python
# agents/tests/test_food_parser.py
import pytest
from food.parser import parse_pantry_data

def test_parse_pantry_data_returns_dict():
    raw_data = "Pantry A,Open,9am-5pm"
    result = parse_pantry_data(raw_data)
    assert result["name"] == "Pantry A"
    assert result["status"] == "Open"
```

**Step 2: Run test to verify it fails**

Run: `pytest agents/tests/test_food_parser.py -v`
Expected: FAIL

**Step 3: Write minimal implementation**

```python
# agents/food/parser.py
def parse_pantry_data(raw_csv_line: str) -> dict:
    parts = raw_csv_line.split(",")
    return {
        "name": parts[0],
        "status": parts[1],
        "hours": parts[2]
    }
```

**Step 4: Run test to verify it passes**

Run: `pytest agents/tests/test_food_parser.py -v`
Expected: PASS

**Step 5: Commit**

```bash
git add agents/tests/test_food_parser.py agents/food/parser.py
git commit -m "feat(food): add food bank data parser"
```

### Task 2: Pantry List Component

**Files:**
- Create: `components/features/food/PantryList.tsx`
- Test: `components/features/food/PantryList.test.tsx`

**Step 1: Write the failing test**

```typescript
// components/features/food/PantryList.test.tsx
import { render, screen } from '@testing-library/react';
import PantryList from './PantryList';

describe('PantryList', () => {
  it('renders a list of pantries', () => {
    const pantries = [{ name: 'Pantry A', status: 'Open' }];
    render(<PantryList pantries={pantries} />);
    expect(screen.getByText('Pantry A - Open')).toBeInTheDocument();
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npx jest components/features/food/PantryList.test.tsx`
Expected: FAIL

**Step 3: Write minimal implementation**

```typescript
// components/features/food/PantryList.tsx
export default function PantryList({ pantries }: { pantries: any[] }) {
  return (
    <ul>
      {pantries.map(p => (
        <li key={p.name}>{p.name} - {p.status}</li>
      ))}
    </ul>
  );
}
```

**Step 4: Run test to verify it passes**

Run: `npx jest components/features/food/PantryList.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add components/features/food/PantryList.test.tsx components/features/food/PantryList.tsx
git commit -m "feat(ui): add PantryList component"
```
