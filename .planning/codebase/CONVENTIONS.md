# Coding Conventions

**Analysis Date:** 2026-03-18

## Overview

This codebase is a React + TypeScript landing page built with Vite and Tailwind CSS. It follows a consistent functional component pattern with strict TypeScript configuration.

## Naming Patterns

**Files:**
- React components: PascalCase (e.g., `EmailForm.tsx`, `ProductCard.tsx`)
- Hooks: camelCase with `use` prefix (e.g., `useEmailForm.ts`, `useScrollAnimation.ts`)
- Data files: camelCase (e.g., `products.ts`, `lungiImages.ts`)
- Types: Lowercase file names (e.g., `types/index.ts`)

**Functions:**
- React components: PascalCase (e.g., `EmailForm`, `ProductCard`)
- Hooks: camelCase with `use` prefix (e.g., `useEmailForm`, `useScrollAnimation`)
- Helper functions: camelCase (e.g., `validateEmail`, `getLungiImage`)
- Event handlers: camelCase with descriptive prefix (e.g., `handleSubmit`, `handleClick`)

**Variables:**
- State: camelCase with descriptive names (e.g., `isModalOpen`, `selectedColor`)
- Constants: UPPER_SNAKE_CASE for module-level constants (e.g., `COLOR_OPTIONS`, `PRODUCT_COLORS`)
- Props interfaces: PascalCase with `Props` suffix (e.g., `ProductCardProps`, `HeroProps`)

**Types:**
- Interfaces: PascalCase (e.g., `Product`, `FormData`, `PageSection`)
- Union types: PascalCase (e.g., `SubmitResponse['status']`)
- Type files: `src/types/index.ts` (centralized types)

## Code Style

**Formatting:**
- No ESLint or Prettier configuration detected — relies on TypeScript strict mode
- Quote style: Single quotes (e.g., `'react'`, `'success'`)
- Semicolons: Optional (omitted in most places)
- Trailing commas: Used in multi-line arrays/objects

**TypeScript Configuration:**
- Location: `tsconfig.json`
- Target: ES2020
- Strict mode enabled: `strict: true`
- JSX: `react-jsx` (automatic runtime)
- Module resolution: `bundler`
- No emit: `noEmit: true`

**Key TypeScript Rules:**
- `noUnusedLocals: true` — Unused local variables error
- `noUnusedParameters: true` — Unused parameters error
- `noFallthroughCasesInSwitch: true` — No switch fallthrough
- `allowImportingTsExtensions: true` — Allow `.ts`/`.tsx` imports

## Import Organization

**Order:**
1. React and third-party libraries
2. Internal hooks
3. Internal components
4. Internal types and data

**Examples from `src/components/ProductCard.tsx`:**
```typescript
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Product } from '../types';
import { ModalDialog } from './ModalDialog';
import { LUNGI_SVGS } from '../data/lungiImages';
```

**Path Aliases:**
- Not configured — uses relative paths (`../hooks/`, `./components/`)

## Component Patterns

**Export Style:**
- Default export for page-level and main components: `export default function Hero()`
- Named export for reusable UI components: `export function ModalDialog()`
- Named export for hooks: `export function useEmailForm()`

**Component Structure:**
```typescript
import { useState } from 'react';
import { motion } from 'framer-motion';

// Types first (if any)
interface ComponentProps {
  prop1: string;
}

// Constants
const LOCAL_CONSTANT = 'value';

// Helper functions
const helperFunction = () => { ... };

// Component
export default function ComponentName({ prop1 }: ComponentProps) {
  const [state, setState] = useState('');
  
  const handleEvent = () => { ... };
  
  return (
    <div>...</div>
  );
}
```

## Error Handling

**Patterns:**
- Try/catch for async operations with console.error
- PII sanitization before sending errors to Sentry (`src/main.tsx`)
- Error boundaries via Sentry React integration
- Validation feedback via component state (e.g., `emailValid: 'none' | 'success' | 'error'`)

**Example from `src/hooks/useEmailForm.ts`:**
```typescript
try {
  const response = await emailjs.send(...);
  if (response.status === 200) {
    setStatus('success');
  }
} catch (error) {
  console.error('EmailJS error:', error);
  setStatus('error');
  setMessage('Submission failed. Please try again.');
}
```

## Animation Patterns

**Library:** Framer Motion

**Patterns:**
- Custom hook for animation variants: `useScrollAnimation.ts`
- Reduced motion support: `useScrollAnimation.ts` detects `prefers-reduced-motion`
- `will-change-transform` class on animated elements
- `viewport={{ once: true }}` for one-time entrance animations

**Common Animation Props:**
```typescript
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
viewport={{ once: true }}
```

## Styling Conventions

**Approach:** Tailwind CSS with custom configuration

**Class Organization:**
- Layout classes first (e.g., `w-full`, `h-full`, `relative`)
- Spacing classes (e.g., `px-4`, `py-3`, `mb-6`)
- Color/appearance classes (e.g., `bg-indigo`, `text-cream`)
- Interactive classes (e.g., `hover:bg-indigo-light`, `transition`)
- Responsive modifiers (e.g., `md:py-24`)
- State modifiers (e.g., `disabled:opacity-50`)

**Custom Colors (from `tailwind.config.js`):**
- `indigo` — Primary brand color
- `indigo-light` — Hover states
- `indigo-dark` — Maximum contrast
- `cream` — Primary background
- `text-black` — Body text
- `text-muted` — Secondary text
- `gold` — Accent highlights

**Custom Fonts:**
- `font-display` — Headlines (Playfair Display)
- `font-body` — Body text (Source Sans 3)

## Accessibility Patterns

**Required Attributes:**
- `aria-label` on all interactive elements without visible text
- `aria-expanded` for collapsible UI
- `aria-controls` for controlled elements
- `role` attributes for custom interactive components
- `aria-live="polite"` for status messages
- `aria-busy` during loading states

**Keyboard Navigation:**
- Escape key handling for modals
- Tab trapping in modal dialogs
- Focus visible states defined in `src/index.css`

**Example from `src/components/Header.tsx`:**
```typescript
<button
  onClick={() => scrollToSection('hero-section')}
  className="..."
  aria-label="Scroll to hero section"
>
  Home
</button>
```

## Comment Conventions

**Style:**
- Block comments for file headers in data files: `// src/data/seo.ts`
- Section comments for grouped code: `// Product lungi image`
- JSDoc for complex hooks/utility functions explaining behavior

**Example from `src/hooks/useScrollAnimation.ts`:**
```typescript
/**
 * Easing curves for animations:
 * Using Framer Motion's built-in spring timing for playful, premium feel
 * - Spring damping: 20 (light bounce)
 * - Spring stiffness: 100 (responsive)
 */
```

## State Management

**Approach:** React hooks only — no Redux/Zustand

**Patterns:**
- `useState` for component-local state
- `useEffect` for side effects with proper cleanup
- `useRef` for DOM references and focus management
- Custom hooks for shared logic (`useEmailForm`, `useActiveSection`)

## Environment Variables

**Prefix:** `VITE_` for Vite environment variables

**Used Variables:**
- `VITE_EMAILJS_PUBLIC_KEY`
- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_SENTRY_DSN`
- `VITE_APP_VERSION`
- `VITE_OG_IMAGE_URL`

**Access:** `import.meta.env.VITE_VARIABLE_NAME`

---

*Convention analysis: 2026-03-18*
