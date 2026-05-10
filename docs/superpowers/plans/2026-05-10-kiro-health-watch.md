# Kiro Health-Watch Implementation Plan

> **For Gemini:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** An agent that monitors local air quality sensors and provides automated community alerts.

**Architecture:** Python agent polls a mock Air Quality API, checks against thresholds, and triggers notifications (mocked). Next.js displays the current air quality index (AQI) on a dashboard.

**Tech Stack:** Next.js 16, Python, Supabase, Pytest

---

### Task 1: AQI Alert Logic

**Files:**
- Create: `agents/health/aqi_watch.py`
- Test: `agents/tests/test_health_watch.py`

**Step 1: Write the failing test**

```python
# agents/tests/test_health_watch.py
import pytest
from health.aqi_watch import should_alert

def test_should_alert_true_when_aqi_high():
    assert should_alert(151) is True # Unhealthy range

def test_should_alert_false_when_aqi_low():
    assert should_alert(45) is False # Good range
```

**Step 2: Run test to verify it fails**

Run: `pytest agents/tests/test_health_watch.py -v`
Expected: FAIL

**Step 3: Write minimal implementation**

```python
# agents/health/aqi_watch.py
def should_alert(aqi_value: int) -> bool:
    return aqi_value > 100
```

**Step 4: Run test to verify it passes**

Run: `pytest agents/tests/test_health_watch.py -v`
Expected: PASS

**Step 5: Commit**

```bash
git add agents/tests/test_health_watch.py agents/health/aqi_watch.py
git commit -m "feat(health): add AQI alert threshold logic"
```

### Task 2: AQI Dashboard Widget

**Files:**
- Create: `components/features/health/AQIWidget.tsx`
- Test: `components/features/health/AQIWidget.test.tsx`

**Step 1: Write the failing test**

```typescript
// components/features/health/AQIWidget.test.tsx
import { render, screen } from '@testing-library/react';
import AQIWidget from './AQIWidget';

describe('AQIWidget', () => {
  it('displays correct color for high AQI', () => {
    render(<AQIWidget aqi={155} />);
    const widget = screen.getByTestId('aqi-display');
    expect(widget).toHaveClass('bg-red-500');
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npx jest components/features/health/AQIWidget.test.tsx`
Expected: FAIL

**Step 3: Write minimal implementation**

```typescript
// components/features/health/AQIWidget.tsx
export default function AQIWidget({ aqi }: { aqi: number }) {
  const bgColor = aqi > 100 ? 'bg-red-500' : 'bg-green-500';
  return (
    <div data-testid="aqi-display" className={`p-4 ${bgColor} text-white`}>
      Current AQI: {aqi}
    </div>
  );
}
```

**Step 4: Run test to verify it passes**

Run: `npx jest components/features/health/AQIWidget.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add components/features/health/AQIWidget.test.tsx components/features/health/AQIWidget.tsx
git commit -m "feat(ui): add AQIWidget with conditional styling"
```
