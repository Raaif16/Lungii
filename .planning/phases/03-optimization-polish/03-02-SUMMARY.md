---
phase: 03-optimization-polish
plan: 02
subsystem: ui
tags: [framer-motion, performance, privacy-policy, react-router]

# Dependency graph
requires:
  - phase: 03-optimization-polish
    provides: [animation foundation, Sentry setup]
provides:
  - GPU-optimized animations with will-change hints
  - Privacy policy page with legal compliance
  - React Router client-side navigation
affects: [landing-page-performance, legal-compliance, user-navigation]

# Tech tracking
tech-stack:
  added: [react-router-dom]
  patterns: [GPU-friendly animations, client-side routing, reduced-motion support]

key-files:
  created:
    - src/pages/PrivacyPolicy.tsx
  modified:
    - src/components/BrandStory.tsx
    - src/components/Hero.tsx
    - src/components/ProductCard.tsx
    - src/components/ProductGrid.tsx
    - src/components/WhatIsLungi.tsx
    - src/App.tsx
    - src/components/Footer.tsx
    - src/main.tsx

key-decisions:
  - "Added react-router-dom for client-side routing to support privacy policy page"
  - "Used will-change-transform Tailwind class for GPU layer promotion on all animated elements"
  - "Maintained transform and opacity only for animations to ensure 60fps performance"

patterns-established:
  - "GPU-friendly animations: Use transform/opacity only with will-change hints"
  - "Reduced motion support: All animations respect prefers-reduced-motion via useScrollAnimation hook"
  - "Privacy policy: Minimal but complete legal page with brand voice consistency"

requirements-completed: [ANIM-03, PERF-01, PERF-05]

# Metrics
duration: 3min
completed: 2026-03-13
---

# Phase 03 Plan 02: Animation Optimization & Privacy Policy Summary

**GPU-optimized Framer Motion animations with will-change-transform hints and minimal privacy policy page with React Router navigation**

## Performance

- **Duration:** 3 min
- **Started:** 2026-03-13T10:41:28Z
- **Completed:** 2026-03-13T10:44:38Z
- **Tasks:** 3
- **Files modified:** 8

## Accomplishments
- Added `will-change-transform` to 11 animated elements across 5 components for GPU layer promotion
- Verified all animations use transform and opacity only (no layout-thrashing properties)
- Created PrivacyPolicy.tsx with 5 required sections (data collection, usage, storage, contact, updates)
- Installed and configured react-router-dom for client-side navigation
- Updated Footer to use React Router Link component for seamless SPA navigation

## Task Commits

Each task was committed atomically:

1. **Task 1: Audit and optimize animation performance** - `101dcbd` (perf)
2. **Task 2: Create PrivacyPolicy page** - `72296b5` (feat)
3. **Task 3: Wire up privacy policy route** - `5042fee` (feat)

**Plan metadata:** [pending] (docs: complete plan)

## Files Created/Modified
- `src/pages/PrivacyPolicy.tsx` - Complete privacy policy page with SEO metadata
- `src/components/BrandStory.tsx` - Added will-change-transform, opacity+y transform animation
- `src/components/Hero.tsx` - Added will-change-transform to 6 animated elements
- `src/components/ProductCard.tsx` - Added will-change-transform to card and image container
- `src/components/ProductGrid.tsx` - Added will-change-transform to grid container
- `src/components/WhatIsLungi.tsx` - Added will-change-transform to main container
- `src/App.tsx` - Refactored to use React Router Routes with HomePage component
- `src/components/Footer.tsx` - Updated privacy/terms links to use Link component
- `src/main.tsx` - Added BrowserRouter wrapper

## Decisions Made
- **Added react-router-dom dependency** - Required for proper client-side routing to /privacy page. Enables seamless navigation without page reloads.
- **Used will-change-transform over translateZ** - Tailwind's `will-change-transform` class provides the same GPU layer promotion benefit with cleaner code.
- **Maintained reduced motion support** - All animations continue to respect prefers-reduced-motion setting via the existing useScrollAnimation hook.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Installed missing react-router-dom dependency**
- **Found during:** Task 3 (Wire up privacy policy route)
- **Issue:** Footer.tsx used `<a href="/privacy">` but no route handler existed; App.tsx was a single-page component without routing
- **Fix:** Ran `npm install react-router-dom`, wrapped app in BrowserRouter, created Routes for home and privacy pages
- **Files modified:** package.json, package-lock.json, src/main.tsx, src/App.tsx, src/components/Footer.tsx
- **Verification:** grep confirms /privacy route exists and Footer uses Link component
- **Committed in:** 5042fee (Task 3 commit)

---

**Total deviations:** 1 auto-fixed (1 blocking)
**Impact on plan:** Dependency installation was required to complete routing task. No scope creep.

## Issues Encountered
- Header.tsx has a width animation for scroll progress bar (intentional, not in optimization scope per plan)

## User Setup Required
None - no external service configuration required.

## Next Phase Readiness
- Animation optimization complete - ready for performance testing on real devices
- Privacy policy page accessible via footer link - legal requirement satisfied
- React Router infrastructure in place - ready for additional routes if needed

---
*Phase: 03-optimization-polish*
*Completed: 2026-03-13*
