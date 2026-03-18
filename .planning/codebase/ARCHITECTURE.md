# Architecture

**Analysis Date:** 2025-03-18

## Pattern Overview

**Overall:** Component-Based SPA (Single Page Application) with Landing Page Architecture

**Key Characteristics:**
- React 18 with TypeScript for type safety
- Function components with hooks (no class components)
- Framer Motion for declarative animations
- React Router v7 for client-side routing (minimal - only 2 routes)
- Scroll-based section navigation for landing page experience
- Custom hooks for reusable logic abstraction

## Layers

**Presentation Layer:**
- Purpose: UI rendering and user interaction handling
- Location: `src/components/`, `src/pages/`
- Contains: React components, JSX markup, animation configurations
- Depends on: Hooks layer, Data layer, Types layer
- Used by: App entry point

**Hooks Layer:**
- Purpose: Reusable stateful logic and side effects
- Location: `src/hooks/`
- Contains: Custom React hooks for scroll tracking, form handling, animations
- Depends on: React APIs, external services (EmailJS)
- Used by: Presentation layer components

**Data Layer:**
- Purpose: Static data and configuration
- Location: `src/data/`
- Contains: Product data, SEO metadata, image assets (SVG data URIs)
- Depends on: Types layer
- Used by: Presentation layer, Hooks layer

**Types Layer:**
- Purpose: TypeScript type definitions
- Location: `src/types/`
- Contains: Interfaces for domain entities (Product, FormData, etc.)
- Depends on: None
- Used by: All other layers

**Entry Layer:**
- Purpose: Application bootstrap and global providers
- Location: `src/main.tsx`, `src/App.tsx`
- Contains: Root rendering, router setup, error monitoring (Sentry), helmet provider
- Depends on: All other layers
- Used by: Browser (index.html)

## Data Flow

**Form Submission Flow:**
1. User inputs data in `EmailForm.tsx` component
2. Component calls `useEmailForm()` hook's `submit()` function
3. Hook validates data and calls EmailJS API
4. Hook updates status state (loading → success/error)
5. Component re-renders with status message

**Scroll Navigation Flow:**
1. `Header.tsx` renders navigation buttons
2. Button click triggers `scrollToSection(sectionId)`
3. `useActiveSection()` hook observes IntersectionObserver for sections
4. Active section state updates header underline indicator
5. Smooth scroll behavior via CSS `scroll-behavior: smooth`

**Product Display Flow:**
1. `ProductGrid.tsx` imports `PRODUCTS` from `src/data/products.ts`
2. Maps over products array, renders `ProductCard.tsx` for each
3. `ProductCard.tsx` manages modal state locally
4. Modal opens with product details from props
5. CTA scrolls to email section

**State Management:**
- Local component state via `useState()` for UI state (modals, form inputs, mobile menu)
- Custom hooks encapsulate complex state logic
- No global state manager (Redux/Zustand) - not needed for landing page scope

## Key Abstractions

**Scroll Animation Hook Pattern:**
- Purpose: Centralize animation configuration with accessibility
- Location: `src/hooks/useScrollAnimation.ts`
- Pattern: Returns configuration objects for Framer Motion that respect `prefers-reduced-motion`
- Usage: Imported by multiple components for consistent entrance animations

**Form Handler Hook Pattern:**
- Purpose: Encapsulate external service integration with validation
- Location: `src/hooks/useEmailForm.ts`
- Pattern: Returns `{status, message, submit}` tuple; handles async operations
- Usage: Decouples form UI from EmailJS implementation

**Modal Component Pattern:**
- Purpose: Reusable accessible dialog
- Location: `src/components/ModalDialog.tsx`
- Pattern: Compound component with focus trap, ESC close, backdrop click
- Usage: Used by `ProductCard.tsx` for product detail views

**SVG Data URI Pattern:**
- Purpose: Self-contained product images without external dependencies
- Location: `src/data/lungiImages.ts`
- Pattern: Inline SVG encoded as data URIs, mapped by product name
- Usage: Hero color selector, ProductCard images

## Entry Points

**Browser Entry:**
- Location: `index.html`
- Triggers: Page load
- Responsibilities: Loads fonts, mounts React root div

**Application Entry:**
- Location: `src/main.tsx`
- Triggers: Module load
- Responsibilities: Initialize Sentry error tracking, setup React Router, render App

**Route Entry:**
- Location: `src/App.tsx`
- Triggers: Route change (/) or (/privacy)
- Responsibilities: Render page layout, inject SEO metadata via Helmet

## Error Handling

**Strategy:** Error boundaries not implemented (Sentry captures runtime errors)

**Patterns:**
- EmailJS errors caught in hook, displayed as form status messages
- Sentry sanitizes PII before sending (emails redacted)
- Console warnings for non-critical failures (source map upload)

## Cross-Cutting Concerns

**Logging:** Console logging for EmailJS errors only; Sentry for production error tracking

**Validation:** Inline regex validation in `useEmailForm.ts`; real-time field validation in `EmailForm.tsx`

**Authentication:** None (landing page, no auth required)

**Accessibility:**
- `prefers-reduced-motion` detected in `useScrollAnimation.ts`
- Focus management in `ModalDialog.tsx` (focus trap, return focus)
- Skip link in `App.tsx` for keyboard navigation
- ARIA labels on interactive elements

**SEO:**
- React Helmet Async for dynamic meta tags
- JSON-LD structured data in `src/data/seo.ts`
- Open Graph and Twitter card metadata

---

*Architecture analysis: 2025-03-18*
