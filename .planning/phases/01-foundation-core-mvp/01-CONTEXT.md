# Phase 1: Foundation & Core MVP - Context

**Gathered:** 2026-03-13
**Status:** Ready for planning

<domain>
## Phase Boundary

Deliver a fast, responsive, animated landing page that captures emails and showcases products. Core experience includes hero section, 4–6 product cards with smooth animations, email capture form, and scroll-triggered animations that work on mobile. Validates core assumptions: animations don't jank on real phones, email form functions end-to-end, responsive design works across 375px–1920px+.

</domain>

<decisions>
## Implementation Decisions

### Animation Strategy

- **Scroll trigger mechanism:** Use `useViewportScroll` from Framer Motion for scroll position-based animation (vs. viewport-based InView component)
  - Enables dynamic scroll-coupled effects; more premium feel on desktop
  - Requires careful GPU optimization for mobile
  
- **CSS properties:** Use shared layout animations with Framer Motion's `layoutId` for premium transitions
  - Animates transform, opacity, and layout shifts simultaneously
  - More visually impressive than GPU-only approach; requires close performance monitoring on iOS 11+
  
- **Product card entrance:** Staggered animation sequence as cards enter viewport
  - Each card delays by ~50-100ms from previous
  - Creates choreographed, playful feel aligned with brand
  
- **Reduced motion handling:** Flexible approach during implementation
  - Detect `prefers-reduced-motion`; decide per-animation whether to disable or simplify
  - Not hard requirement, but implement thoughtfully

### Claude's Discretion

- **Hero section visual** — Image placement (full-width bg, side-by-side, overlay), headline style, CTA copy and design
- **Product card layout** — Grid columns, information density (what shows per card), hover state details
- **Email form UX** — Form placement on page, required vs optional fields, success/error messaging style
- **Specific animation easing curves** — Will optimize during implementation based on Framer Motion defaults + testing

</decisions>

<specifics>
## Specific Ideas

- Brand is "cheeky and playful" — animations should feel fun and premium, not corporate
- Research flagged animation jank on mobile as critical risk — will test on real iPhone during Phase 1
- Research flagged silent email form failures — end-to-end test EmailJS before Phase 1 ends

</specifics>

<code_context>
## Existing Code Insights

### Reusable Assets

- None yet — greenfield codebase
- Plan to establish reusable animation patterns (scroll trigger wrapper, card animation variant, form success animation) early for consistency across hero, products, and email capture

### Established Patterns

- None yet — first phase will establish foundational patterns for Framer Motion usage, Tailwind responsive breakpoints (mobile-first), form handling

### Integration Points

- Hero section must link CTA button scroll to email capture form
- Product showcase → email form conversion flow
- All animations must integrate with `prefers-reduced-motion` detection at root level

</code_context>

<deferred>
## Deferred Ideas

- **Dark mode toggle** — Phase 2 or later
- **Interactive outfit carousel** — Belongs to Phase 2+ (Product Experience)
- **Advanced analytics** — PostHog/Mixpanel integration deferred to Phase 2+
- **Blog / content marketing** — Phase 2+

</deferred>

---

*Phase: 01-foundation-core-mvp*
*Context gathered: 2026-03-13*
