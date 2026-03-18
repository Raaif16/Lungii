# Roadmap: Lungi Landing Page

**Project:** React landing page for Indian lungis  
**Core Value:** Introduce lungis as cool, wearable fashion through a playful, high-performance landing experience  
**Timeline:** 3–4 weeks (MVP validation)  
**Phases:** 3  
**Requirements:** 40 total, 100% mapped ✓  

---

## Phases

- [ ] **Phase 1: Foundation & Core MVP** - Build responsive landing with hero, products, email capture, and smooth animations
- [x] **Phase 2: Content & Brand** - Add educational content, SEO metadata, and footer; establish voice and discoverability
- [ ] **Phase 3: Optimization & Polish** - Performance audit, animation refinement, accessibility compliance, launch prep

---

## Phase Details

### Phase 1: Foundation & Core MVP

**Goal:** Deliver a fast, responsive, animated landing page that captures emails and showcases products; validate core assumptions (animations work on mobile, email form functions, responsive design works).

**Duration:** 3 weeks  
**Depends on:** None (first phase)  
**Requirements:** HERO-01, HERO-02, HERO-03, HERO-04, PROD-01, PROD-02, PROD-03, PROD-04, PROD-05, EMAIL-01, EMAIL-02, EMAIL-03, EMAIL-04, EMAIL-05, ANIM-01, ANIM-02, ANIM-04, A11Y-01, A11Y-02, A11Y-03, A11Y-04, A11Y-05, PERF-02, PERF-03, PERF-04, FOOT-04

**Success Criteria** (what must be TRUE when this phase completes):

1. **Page loads fast:** Landing page achieves <2 second First Contentful Paint (FCP) on mobile 4G; verified via Lighthouse audit
2. **Hero section engages:** Users see lungi imagery, playful headline, and clear CTA button on all devices without layout shift
3. **Product showcase works:** Users see 4–6 product cards with images, names, descriptions; hover animations are smooth and don't stutter on mobile
4. **Email capture converts:** Users can enter email + optional name, submit form, and receive success message within 2 seconds of submission
5. **Responsive design verified:** Page looks intentional and usable on mobile (375px), tablet (768px), and desktop (1920px+)
6. **Scroll animations delight:** Section reveals trigger smoothly as users scroll; animations respect `prefers-reduced-motion` for accessibility
7. **Keyboard navigation works:** All buttons, links, and form inputs are reachable and activatable via keyboard alone (Tab, Enter)
8. **Images optimized:** Product images load in WebP format with lazy loading; no cumulative layout shift (CLS <0.1)

**Plans:** 8 plans in 5 waves

- [x] 01-01-PLAN.md — Vite + React 18 + Tailwind 4 + Framer Motion project setup ✓ (2026-03-13, 2 min)
- [x] 01-02-PLAN.md — Hero section with responsive layout and scroll-to-email CTA ✓ (2026-03-13, 7 min)
- [x] 01-03-PLAN.md — Email capture form with validation and EmailJS integration ✓ (2026-03-13, 6 min)
- [x] 01-04-PLAN.md — Product grid with lazy-loaded images and responsive layout ✓ (2026-03-13, 15 min)
- [x] 01-05-PLAN.md — Scroll-triggered animations with Framer Motion and prefers-reduced-motion ✓ (2026-03-13)
- [x] 01-06-PLAN.md — Responsive refinement and sticky header with keyboard navigation ✓ (2026-03-13, 1 min)
- [ ] 01-07-PLAN.md — Footer with copyright and Phase 2 placeholders
- [ ] 01-08-PLAN.md — Performance optimization and Lighthouse audit

---

### Phase 2: Content & Brand

**Goal:** Transform the landing page from feature-complete to story-driven; add educational content that contextualizes lungis, establish brand voice, ensure discoverability via SEO and social sharing, and complete navigation infrastructure.

**Duration:** 1 week  
**Depends on:** Phase 1 (core experience must work before adding narrative layers)  
**Requirements:** CONT-01, CONT-02, CONT-03, CONT-04, SEO-01, SEO-02, SEO-03, FOOT-01, FOOT-02, FOOT-03

**Success Criteria** (what must be TRUE when this phase completes):

1. **"What is a Lungi?" section educates:** Users understand what lungis are, their cultural significance, and how to wear them after reading section on page
2. **Brand story resonates:** Brand mission section explains why lungis matter today in tone consistent with hero/product copy; users feel the voice
3. **Social shares work:** When page URL is shared on Twitter/LinkedIn/Facebook, preview shows correct title, description, and OG image
4. **SEO metadata in place:** Page title is unique and descriptive; meta description is <160 characters; structured data markup is present for search engines
5. **Footer is functional:** Contact email, social media links, and privacy policy link are present and clickable in footer visible on all pages
6. **Navigation is complete:** Header/navigation stays sticky and accessible throughout scrolling; users can jump to sections without friction

**Plans:** 4/4 plans executed ✓

- [x] 02-01-PLAN.md — React Helmet & SEO infrastructure setup (Wave 1) ✓ (2026-03-13)
- [x] 02-02-PLAN.md — SEO metadata tags & page title (Wave 2) ✓ (2026-03-13)
- [x] 02-03-PLAN.md — Educational content sections (WhatIsLungi, BrandStory) (Wave 3) ✓ (2026-03-13, 5 min)
- [x] 02-04-PLAN.md — Footer completion with links and navigation (Wave 3) ✓ (2026-03-13)

---

### Phase 3: Optimization & Polish

**Goal:** Achieve production-quality performance, ensure all animations feel premium and jank-free across devices, verify WCAG AA accessibility compliance, prepare for launch with error tracking and runbook.

**Duration:** 1 week  
**Depends on:** Phase 1 & 2 (must have complete experience to audit and optimize)  
**Requirements:** ANIM-03, PERF-01, PERF-05

**Success Criteria** (what must be TRUE when this phase completes):

1. **Lighthouse score ≥90:** Page scores 90+ on Lighthouse performance audit on both mobile and desktop
2. **Animations are jank-free:** User tests animations on real iPhone and Android; no stuttering, frame drops, or layout shifts during scroll animations
3. **WCAG AA compliance verified:** All color contrast ratios meet WCAG AA standards (4.5:1 for text); automated + manual accessibility audit passes
4. **Copy matches brand tone:** All text on page is reviewed and refined to match cheeky, irreverent voice; no mismatched or stiff messaging
5. **Zero console errors:** Launch with no JavaScript errors, warnings, or unhandled rejections visible in browser console
6. **Ready for launch:** Error tracking (Sentry) configured, email templates created, environment variables documented, runbook drafted for handling early signups

**Plans:** 3 plans in 2 waves

- [x] 03-01-PLAN.md — Sentry error tracking setup with source maps (Wave 1) ✓
- [x] 03-02-PLAN.md — Animation performance audit and privacy policy page (Wave 1) ✓
- [x] 03-03-PLAN.md — Launch runbook and final verification (Wave 2) ✓

---

## Progress Tracker

| Phase | Duration | Plans | Status | Completed |
|-------|----------|-------|--------|-----------|
| 1. Foundation & Core MVP | 3 weeks | 8 | Complete | 01-01, 01-02, 01-03, 01-04, 01-05, 01-06, 01-07, 01-08 (2026-03-13) |
| 2. Content & Brand | 1 week | 4 | Complete | 02-01, 02-02, 02-03, 02-04 (2026-03-13) |
| 3. Optimization & Polish | 1 week | 3 | Complete | 03-01, 03-02, 03-03 (2026-03-13) |

---

## Requirement Coverage

**Total v1 requirements:** 40  
**Mapped to phases:** 40  
**Unmapped:** 0 ✓

### Coverage by Category

| Category | Count | Mapped | Phase(s) |
|----------|-------|--------|----------|
| Hero & First Impression | 4 | 4 | 1 |
| Product Showcase | 5 | 5 | 1 |
| Email Capture & Leads | 5 | 5 | 1 |
| Animations & Polish | 4 | 4 | 1, 3 |
| Content & Education | 4 | 4 | 2 |
| SEO & Social | 3 | 3 | 2 |
| Accessibility & Inclusivity | 5 | 5 | 1, 3 |
| Performance & Optimization | 5 | 5 | 1, 3 |
| Footer & Navigation | 4 | 4 | 1, 2 |

---

## Dependency Chain

```
Phase 1: Foundation & Core MVP (weeks 1–3)
├─ Build Hero section
├─ Build Product showcase
├─ Build Email capture form
├─ Implement scroll animations
├─ Optimize images & performance
└─ Test on real mobile devices

Phase 2: Content & Brand (week 4) [depends on Phase 1 ✓]
├─ Add educational sections
├─ Add brand story
├─ Add SEO metadata
├─ Complete footer
└─ Gather early feedback

Phase 3: Optimization & Polish (week 4–5) [depends on Phase 1 & 2 ✓]
├─ Lighthouse audit & optimization
├─ Animation refinement on real devices
├─ WCAG AA accessibility audit
├─ Copy polish
└─ Launch prep (Sentry, email templates, runbook)
```

---

## Notes

- **YOLO Mode:** Timeline is aggressive (3–4 weeks). Prioritize MVP assumptions (animations work, email form functions, mobile performs) over perfection.
- **Coarse Granularity:** 3 phases compress the research-suggested 4-phase structure by merging launch prep into Phase 3.
- **Research Validated:** Phase structure aligns with SUMMARY.md recommendations; success criteria derived from pitfalls analysis (animation jank, form failures, mobile issues).
- **Coverage:** All 40 v1 requirements mapped; no orphans. Phase 1 is dense (26 requirements) but all are foundational; Phases 2 & 3 are tighter refinements.

---

*Roadmap created: 2026-03-12*  
*Last updated: 2026-03-13 after plan 02-03 completion*  
*Mode: YOLO | Granularity: Coarse | Status: Phase 2 complete (4/4 plans, 100%)*
