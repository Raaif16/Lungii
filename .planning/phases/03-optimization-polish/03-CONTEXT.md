# Phase 3: Optimization & Polish - Context

**Gathered:** 2026-03-13
**Status:** Ready for planning
**Approach:** YOLO mode — prioritize speed over exhaustive discussion

<domain>
## Phase Boundary

Achieve production-quality performance, ensure all animations feel premium and jank-free across devices, verify WCAG AA accessibility compliance, prepare for launch with error tracking and runbook. This is the final polish phase before MVP launch.

</domain>

<decisions>
## Implementation Decisions

### Animation Refinement
- **Target:** 60fps on iPhone 11 and equivalent Android devices
- **Approach:** Audit existing Framer Motion animations (7 components already using motion)
- **Fixes:** GPU-friendly properties only (transform, opacity), eliminate layout thrashing
- **Testing:** Real device testing on at least one iOS and one Android device

### Error Tracking
- **Service:** Sentry (standard for React, free tier sufficient for MVP)
- **Scope:** Capture all unhandled JS errors, email form failures, animation performance issues
- **Alerts:** Email on new error types, skip spammy alerts for known issues
- **Privacy:** No PII capture, anonymize user data

### Launch Readiness
- **Minimum viable:**
  - Working email capture (already done)
  - Contact email responds (hello@lungi.co)
  - Basic privacy policy page
  - Environment variables documented in .env.example
  - Runbook: "What to do if site goes down" (1-page)
- **Skip for MVP:** Email templates (use EmailJS defaults), advanced analytics

### Performance Audit
- **Target:** Lighthouse 90+ (already achieving 100, maintain it)
- **Real-world:** Test on 4G throttling in DevTools
- **Device targets:** iPhone 11 (iOS), Pixel 5 (Android) or equivalent
- **Accessibility:** Automated axe-core + manual keyboard navigation test

### Claude's Discretion
- Specific Sentry configuration (DSN setup, error filtering)
- Exact animation optimization techniques (willProfile, useReducedMotion enhancements)
- Privacy policy wording (use standard template)
- Runbook format and contents
- Specific Lighthouse CI integration approach
- Testing automation level (manual vs automated)

</decisions>

<code_context>
## Existing Code Insights

### Reusable Assets
- **Framer Motion components:** BrandStory.tsx, Header.tsx, Hero.tsx, ProductCard.tsx, ProductGrid.tsx, WhatIsLungi.tsx, LoadingSpinner.tsx — all use motion.div with whileInView animations
- **ValidationMessage.tsx:** Error display pattern exists
- **ModalDialog.tsx:** Overlay/portal pattern if needed for error modals
- **.env.example:** Already exists, needs Sentry DSN and other vars added

### Established Patterns
- **Animation pattern:** motion.div with whileInView={{ opacity: 1, y: 0 }}, initial={{ opacity: 0, y: 20 }}, transition={{ duration: 0.6 }}
- **Responsive pattern:** mobile-first with md: breakpoint
- **Error handling:** EmailForm has try/catch with ValidationMessage display
- **Styling:** Tailwind CSS with custom colors (indigo, cream, gold)

### Integration Points
- **App.tsx:** Add Sentry error boundary wrapper
- **main.tsx:** Initialize Sentry before React render
- **vite.config.ts:** Add rollup plugin for Sentry source maps
- **package.json:** Add @sentry/react and @sentry/vite-plugin

</code_context>

<specifics>
## Specific Ideas

- "Get it over ASAP" — user priority is speed to launch
- Keep Sentry setup minimal, don't over-engineer monitoring
- Focus on real device testing over simulated perfection
- Privacy policy can be minimal for MVP (just need the link)
- Runbook should fit on one page — not a 20-page operations manual

</specifics>

<deferred>
## Deferred Ideas

- Advanced analytics (PostHog, Mixpanel) — v2 feature
- A/B testing framework — future phase
- Comprehensive monitoring dashboard — overkill for MVP
- Automated visual regression testing — nice to have later
- Multi-region performance testing — unnecessary for single-page static site

</deferred>

---

*Phase: 03-optimization-polish*
*Context gathered: 2026-03-13*
*Mode: YOLO — speed over exhaustive planning*
