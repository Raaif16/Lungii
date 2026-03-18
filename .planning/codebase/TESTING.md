# Testing Patterns

**Analysis Date:** 2026-03-18

## Current Testing Status

**No tests are currently configured or present in this codebase.**

This is a known gap. The following documentation describes the testing infrastructure that should be established based on the project's technology stack and coding patterns.

## Recommended Test Framework

**Runner:** Vitest (recommended for Vite projects)

**Rationale:**
- Native Vite integration (fast HMR)
- Jest-compatible API
- Built-in TypeScript support
- Works with `vite.config.ts` configuration

**Setup Command:**
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
```

## Recommended Configuration

**Add to `vite.config.ts`:**
```typescript
/// <reference types="vitest" />
import { defineConfig } from 'vite'

export default defineConfig({
  // ...existing config
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
```

**Create `src/test/setup.ts`:**
```typescript
import { expect } from 'vitest';
import * as matchers from '@testing-library/jest-dom/matchers';

expect.extend(matchers);
```

**Add test script to `package.json`:**
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage"
  }
}
```

## Recommended Test File Organization

**Location:** Co-located with source files

**Pattern:**
```
src/
├── components/
│   ├── EmailForm.tsx
│   ├── EmailForm.test.tsx      # Component tests
│   └── __tests__/
│       └── integration.test.tsx
├── hooks/
│   ├── useEmailForm.ts
│   └── useEmailForm.test.ts    # Hook tests
├── test/
│   ├── setup.ts                # Test setup
│   └── utils/
│       └── render.tsx          # Custom render utilities
└── ...
```

**Naming:**
- Component tests: `{ComponentName}.test.tsx`
- Hook tests: `{useHookName}.test.ts`
- Utility tests: `{utilityName}.test.ts`

## Recommended Testing Libraries

**Core Testing:**
- `@testing-library/react` — Component testing utilities
- `@testing-library/jest-dom` — Custom matchers
- `@testing-library/user-event` — Simulating user interactions

**Mocking:**
- Vitest built-in mocking (vi.fn(), vi.mock())
- `msw` (Mock Service Worker) — API mocking for EmailJS calls

**Coverage:**
- `@vitest/coverage-v8` — Code coverage reports

## Testing Patterns for This Codebase

### Component Testing Pattern

**File:** `src/components/EmailForm.test.tsx`
```typescript
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import EmailForm from './EmailForm';

// Mock emailjs
vi.mock('@emailjs/browser', () => ({
  init: vi.fn(),
  send: vi.fn(),
}));

describe('EmailForm', () => {
  it('renders form elements', () => {
    render(<EmailForm />);
    
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /join waitlist/i })).toBeInTheDocument();
  });

  it('validates email on blur', async () => {
    render(<EmailForm />);
    
    const emailInput = screen.getByLabelText(/email address/i);
    fireEvent.change(emailInput, { target: { value: 'invalid' } });
    fireEvent.blur(emailInput);
    
    await waitFor(() => {
      expect(screen.getByText(/valid email/i)).toBeInTheDocument();
    });
  });

  it('shows loading state during submission', async () => {
    const { send } = await import('@emailjs/browser');
    vi.mocked(send).mockImplementationOnce(() => new Promise(() => {}));
    
    render(<EmailForm />);
    
    fireEvent.change(screen.getByLabelText(/email address/i), {
      target: { value: 'test@example.com' },
    });
    fireEvent.click(screen.getByRole('button'));
    
    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });
});
```

### Hook Testing Pattern

**File:** `src/hooks/useEmailForm.test.ts`
```typescript
import { renderHook, act, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useEmailForm } from './useEmailForm';

vi.mock('@emailjs/browser', () => ({
  init: vi.fn(),
  send: vi.fn(),
}));

describe('useEmailForm', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('initializes with idle status', () => {
    const { result } = renderHook(() => useEmailForm());
    
    expect(result.current.status).toBe('idle');
    expect(result.current.message).toBe('');
  });

  it('validates email before submission', async () => {
    const { result } = renderHook(() => useEmailForm());
    
    await act(async () => {
      await result.current.submit({ email: '' });
    });
    
    expect(result.current.status).toBe('error');
    expect(result.current.message).toBe('Email is required');
  });

  it('handles successful submission', async () => {
    const { send } = await import('@emailjs/browser');
    vi.mocked(send).mockResolvedValueOnce({ status: 200, text: 'OK' });
    
    const { result } = renderHook(() => useEmailForm());
    
    await act(async () => {
      await result.current.submit({ email: 'test@example.com' });
    });
    
    expect(result.current.status).toBe('success');
    expect(result.current.message).toContain('successful');
  });
});
```

### Accessibility Testing

**Recommended Setup:**
```typescript
import { render } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

describe('Accessibility', () => {
  it('should have no accessibility violations', async () => {
    const { container } = render(<Component />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
```

## What to Test

**Critical Components (High Priority):**

| Component | What to Test |
|-----------|--------------|
| `EmailForm.tsx` | Form validation, submission flow, error states, accessibility |
| `ModalDialog.tsx` | Focus trap, escape key, backdrop click, ARIA attributes |
| `Header.tsx` | Mobile menu toggle, section navigation, active state |
| `ProductCard.tsx` | Click handling, modal opening, keyboard navigation |

**Critical Hooks (High Priority):**

| Hook | What to Test |
|------|--------------|
| `useEmailForm.ts` | Validation logic, API calls, state transitions |
| `useActiveSection.ts` | Intersection Observer behavior, section tracking |
| `useScrollAnimation.ts` | Reduced motion detection, animation variants |

**Utility Functions:**

| Function | Location | What to Test |
|----------|----------|--------------|
| `validateEmail` | `useEmailForm.ts` | Valid/invalid email patterns |
| `getLungiImage` | `ProductCard.tsx` | Image lookup, default fallback |

## What NOT to Test

**Skip Testing:**
- Framer Motion animations (library code)
- Static data files (`products.ts`, `lungiImages.ts`)
- Simple presentational components without logic
- SEO metadata (verify in E2E tests instead)

## Coverage Targets

**Recommended Minimum:**
- Components: 70% lines, 60% branches
- Hooks: 80% lines
- Utilities: 90% lines

**Exclusions:**
- `src/main.tsx` — Entry point
- `src/vite-env.d.ts` — Type declarations
- Build configuration files

## E2E Testing Recommendation

**Framework:** Playwright (for full user flows)

**Critical Flows to Test:**
1. Page load and navigation
2. Email form submission (with API mocking)
3. Product modal interaction
4. Mobile menu behavior
5. SEO meta tags

**Example:**
```typescript
// tests/email-form.spec.ts
import { test, expect } from '@playwright/test';

test('user can submit email form', async ({ page }) => {
  await page.goto('/');
  await page.fill('[aria-label="Email address"]', 'test@example.com');
  await page.click('button:has-text("Join Waitlist")');
  await expect(page.locator('[role="alert"]')).toContainText('successful');
});
```

## Test Utilities

**Recommended `src/test/utils/render.tsx`:**
```typescript
import { ReactElement } from 'react';
import { render as rtlRender, RenderOptions } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

function AllTheProviders({ children }: { children: React.ReactNode }) {
  return (
    <HelmetProvider>
      <BrowserRouter>
        {children}
      </BrowserRouter>
    </HelmetProvider>
  );
}

export function render(ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
  return rtlRender(ui, { wrapper: AllTheProviders, ...options });
}

export * from '@testing-library/react';
```

---

*Testing analysis: 2026-03-18*

**Note:** This codebase currently has zero test coverage. The above recommendations should be implemented to ensure reliability of the email capture flow and core user interactions.
