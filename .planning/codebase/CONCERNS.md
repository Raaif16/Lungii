# Codebase Concerns

**Analysis Date:** 2026-03-18

## Tech Debt

### Duplicate Validation Logic
- Issue: Email validation regex is duplicated in two files
- Files: `src/hooks/useEmailForm.ts` (line 12), `src/components/EmailForm.tsx` (line 14)
- Impact: Changes to validation rules must be made in multiple places; inconsistencies risk
- Fix approach: Extract validation to shared utility in `src/utils/validation.ts`

### Duplicate Color Definitions
- Issue: Product color hex codes hardcoded in multiple components
- Files: `src/components/Hero.tsx` (lines 11-18), `src/components/ProductCard.tsx` (lines 20-27)
- Impact: Color changes require editing multiple files; risk of inconsistency
- Fix approach: Centralize in `src/data/colors.ts` or extend tailwind.config.js theme

### Unused Code
- Issue: `useScrollProgress.ts` hook is defined but never imported or used
- Files: `src/hooks/useScrollProgress.ts`
- Impact: Dead code increases maintenance burden and bundle size
- Fix approach: Remove file or implement scroll progress indicator

### Email Domain Inconsistency
- Issue: Chat bubble uses `hello@lungi.com` while footer uses `hello@lungi.co`
- Files: `src/components/ChatBubble.tsx` (line 5), `src/components/Footer.tsx` (line 53)
- Impact: Users may email wrong address; one domain likely fails
- Fix approach: Use consistent domain; extract to `src/data/contact.ts` constant

## Known Bugs

### Form State Not Cleared on Success
- Issue: EmailForm does not reset form fields after successful submission
- Files: `src/components/EmailForm.tsx` (lines 25-28)
- Symptoms: Form retains previous input after success message shown
- Trigger: Submit form successfully, observe fields not clearing
- Fix approach: Add `setEmail('')` and `setName('')` after submission succeeds

### Footer Anchor Links Broken
- Issue: Footer uses `<a href="#section">` which causes full page reload instead of smooth scroll
- Files: `src/components/Footer.tsx` (lines 24, 32, 40)
- Symptoms: Page reloads when clicking footer navigation links
- Trigger: Click any "Explore" link in footer
- Fix approach: Use same scrollToSection pattern as Header or use react-router's `useNavigate` with hash

### Form Submission Without Configuration
- Issue: EmailJS sends empty string for service/template IDs when env vars missing
- Files: `src/hooks/useEmailForm.ts` (lines 40-42)
- Symptoms: Failed submissions with cryptic errors when env vars not set
- Fix approach: Add early validation to check if serviceId and templateId are defined before calling `emailjs.send()`

## Security Considerations

### Client-Side Email Validation Weakness
- Issue: Email regex `^[^\s@]+@[^\s@]+\.[^\s@]+$` allows invalid emails like `a@b.c`
- Files: `src/hooks/useEmailForm.ts` (line 11-13), `src/components/EmailForm.tsx` (line 14)
- Risk: Invalid emails accepted; server-side validation assumed
- Current mitigation: EmailJS handles validation on server
- Recommendations: Use more robust regex or library like `validator.js`

### No Input Sanitization
- Issue: Name field in form has no sanitization before submission
- Files: `src/hooks/useEmailForm.ts` (line 45)
- Risk: Potential XSS if name rendered unsanitized elsewhere
- Current mitigation: React escapes output by default
- Recommendations: Add DOMPurify or sanitize on server before storing

### No Rate Limiting
- Issue: Form can be submitted unlimited times without throttling
- Files: `src/hooks/useEmailForm.ts`
- Risk: EmailJS quota exhaustion; potential spam vector
- Current mitigation: EmailJS may have their own limits
- Recommendations: Add client-side debounce (5 second minimum between submissions)

## Performance Bottlenecks

### Large Inline SVG Data URIs
- Issue: Product SVG images are ~800+ character data URIs hardcoded in TypeScript
- Files: `src/data/lungiImages.ts` (lines 6-16)
- Cause: SVGs embedded as strings increase bundle size
- Improvement path: Move to static assets folder and import as files

### External Image Dependencies
- Issue: Product images loaded from Unsplash (external CDN)
- Files: `src/data/products.ts` (lines 8, 15, 22, 29, 36, 43)
- Cause: No local fallback; images may break if Unsplash changes URLs or rate limits
- Improvement path: Download and host images locally in `public/images/`

### Excessive `will-change` Declarations
- Issue: Multiple components use `will-change-transform` CSS property
- Files: `src/components/Hero.tsx` (lines 46, 97), `src/components/WhatIsLungi.tsx` (line 10), `src/components/ProductGrid.tsx` (line 15)
- Cause: Property should only be applied just before animation; overuse consumes GPU memory
- Improvement path: Remove static `will-change`; apply dynamically via Framer Motion or only during animation

### Heavy Animation Library
- Issue: Framer Motion imported throughout; large bundle impact
- Files: 10+ component files
- Cause: All animations use Framer Motion even for simple CSS transitions
- Improvement path: Use CSS transitions for simple hover effects; reserve Framer Motion for complex sequences

## Fragile Areas

### Hardcoded Section IDs
- Issue: `useActiveSection.ts` has hardcoded array of section IDs
- Files: `src/hooks/useActiveSection.ts` (line 3)
- Why fragile: Renaming section IDs in components breaks navigation without error
- Safe modification: Update both component ID and SECTIONS array simultaneously
- Test coverage: No tests for scroll behavior or section detection

### Silent Fallback for Missing Products
- Issue: `getLungiImage()` returns default image for unknown product names
- Files: `src/components/ProductCard.tsx` (line 16-17)
- Why fragile: New products added to data without corresponding SVG entry show wrong image silently
- Safe modification: Add console.warn or throw error for missing images during development
- Test coverage: No validation that product names match SVG keys

### Modal Focus Trap Edge Case
- Issue: Focus trap assumes at least one focusable element exists
- Files: `src/components/ModalDialog.tsx` (lines 30-42)
- Why fragile: Modal with no buttons/inputs crashes focus trap logic
- Safe modification: Add guard clause for empty focusableElements array
- Test coverage: No tests for modal accessibility

### Environment Variable Dependency
- Issue: EmailJS initialization happens at module load time, not component mount
- Files: `src/hooks/useEmailForm.ts` (lines 6-9)
- Why fragile: Module-level side effects prevent testing; fails silently if env var missing
- Safe modification: Move initialization to hook or component with proper error handling

## Dependencies at Risk

### Tailwind CSS v4 Beta
- Risk: Using v4.0.0 which is a major version change with breaking differences
- Impact: Build may break with minor updates; plugins may be incompatible
- Migration plan: Monitor for v4 stable release; test builds after each update

### React Router v7 Compatibility
- Risk: Using react-router-dom v7.13.1 which has different API than v6
- Impact: Future v8 may deprecate current patterns; upgrade path unclear
- Migration plan: Review React Router v7->v8 migration guide when available

### No Testing Framework
- Risk: No automated tests for any functionality
- Impact: Refactors are dangerous; regressions go undetected
- Migration plan: Add Vitest + React Testing Library; start with form validation tests

## Missing Critical Features

### Form Reset Functionality
- Problem: Users cannot manually clear form after partial input
- Blocks: Good UX pattern; accessibility requirement

### Image Loading States
- Problem: No loading indicators for external product images
- Blocks: Poor UX on slow connections; no skeleton screens

### 404 Error Handling
- Problem: No catch-all route for undefined paths in React Router
- Blocks: Users see blank page for invalid URLs

## Test Coverage Gaps

### Email Form Submission
- What's not tested: Success path, error handling, validation edge cases
- Files: `src/hooks/useEmailForm.ts`, `src/components/EmailForm.tsx`
- Risk: EmailJS integration could break silently
- Priority: High

### Modal Accessibility
- What's not tested: Focus trap, escape key, screen reader announcements
- Files: `src/components/ModalDialog.tsx`
- Risk: Accessibility regressions block keyboard users
- Priority: High

### Animation Behavior
- What's not tested: prefers-reduced-motion handling, animation completion
- Files: `src/hooks/useScrollAnimation.ts`
- Risk: Motion sickness triggers for sensitive users
- Priority: Medium

---

*Concerns audit: 2026-03-18*
