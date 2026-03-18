# Requirements: Lungi Landing Page

**Defined:** 2026-03-12
**Core Value:** Introduce lungis as cool, wearable fashion to a global audience through a playful, high-performance landing experience

## v1 Requirements

Requirements for MVP launch. Each maps to roadmap phases.

### Hero & First Impression

- [ ] **HERO-01**: Landing page displays immediately with fast load time (<2s FCP)
- [ ] **HERO-02**: Hero section shows lungi imagery with playful headline and CTA button
- [x] **HERO-03**: Hero section is responsive and looks great on mobile, tablet, desktop
- [ ] **HERO-04**: CTA button triggers scroll to email capture or "Learn More" section

### Product Showcase

- [x] **PROD-01**: Product grid displays 4-6 lungi styles with product images
- [x] **PROD-02**: Each product card shows image, name, and brief description
- [x] **PROD-03**: Product cards have hover animations that feel smooth and premium
- [x] **PROD-04**: Product grid is responsive and adapts to screen size
- [x] **PROD-05**: Images load efficiently (WebP format, lazy loading) without performance hit

### Email Capture & Leads

- [ ] **EMAIL-01**: Email capture form accepts email and optional name
- [ ] **EMAIL-02**: Form validates email format before submission
- [ ] **EMAIL-03**: Form submission succeeds and shows success message to user
- [ ] **EMAIL-04**: Failed submissions show clear error message to user
- [ ] **EMAIL-05**: Form data persists to EmailJS or backend for lead tracking

### Animations & Polish

- [ ] **ANIM-01**: Scroll-triggered animations reveal sections as user scrolls
- [ ] **ANIM-02**: Product cards have staggered entrance animations
- [x] **ANIM-03**: Animations perform smoothly on mobile (no jank or stuttering)
- [ ] **ANIM-04**: All animations use Framer Motion and respect `prefers-reduced-motion`

### Content & Education

- [x] **CONT-01**: "What is a Lungi?" section explains the garment and its cultural significance
- [x] **CONT-02**: Section includes visuals and clear, accessible text
- [x] **CONT-03**: Brand story / mission section explains why lungis matter now
- [x] **CONT-04**: Copy matches cheeky, irreverent tone throughout

### SEO & Social

- [x] **SEO-01**: Page has unique, descriptive title and meta description
- [x] **SEO-02**: Open Graph tags render correctly for social shares (LinkedIn, Twitter, Facebook)
- [x] **SEO-03**: Page includes structured data (if applicable) for search engines

### Accessibility & Inclusivity

- [x] **A11Y-01**: All images have descriptive alt text
- [x] **A11Y-02**: Page follows semantic HTML (proper heading hierarchy, nav structure)
- [x] **A11Y-03**: Links, buttons, and form inputs are keyboard accessible
- [x] **A11Y-04**: Color contrast meets WCAG AA standards throughout
- [ ] **A11Y-05**: Page is navigable with screen readers

### Performance & Optimization

- [x] **PERF-01**: Page scores 90+ on Lighthouse performance audit
- [x] **PERF-02**: Images are optimized and appropriately sized for each breakpoint (Vite asset optimization, 01-01)
- [x] **PERF-03**: Code is split and lazy-loaded where appropriate (Vite code splitting configured, 01-01)
- [x] **PERF-04**: Page performs smoothly on 4G mobile connections (Vite build optimizations, Tailwind purge, 01-01)
- [x] **PERF-05**: No layout shifts during load (Cumulative Layout Shift < 0.1)

### Footer & Navigation

- [x] **FOOT-01**: Footer includes contact email
- [x] **FOOT-02**: Footer includes links to social media profiles
- [x] **FOOT-03**: Footer includes minimal legal (privacy policy link or statement)
- [x] **FOOT-04**: Header/navigation is sticky and accessible throughout page

## v2 Requirements

Features validated post-MVP. Tracked but not in current roadmap.

### Advanced Product Experience

- **PROD-02**: Lungi styling guide with interactive carousel of outfit combinations
- **PROD-03**: Product detail pages with fabric info, care instructions, size guide
- **PROD-04**: Interactive color picker for pre-orders or interest expression

### E-Commerce

- **ECOM-01**: Shopping cart functionality
- **ECOM-02**: Checkout and payment processing (Stripe or Shopify)
- **ECOM-03**: Inventory management and order tracking

### Community & Content

- **COMM-01**: Customer testimonials with photos (UGC)
- **COMM-02**: Behind-the-scenes Instagram feed integration
- **COMM-03**: Blog / news section for content marketing
- **COMM-04**: Email newsletter signup with preference management

### Analytics & Growth

- **ANAL-01**: Advanced analytics (PostHog or Mixpanel)
- **ANAL-02**: Heat maps and user session recording
- **ANAL-03**: A/B testing framework for copy and design variations

### Polish & Accessibility

- **POLISH-01**: Dark mode toggle
- **POLISH-02**: Multi-language support (i18n)
- **POLISH-03**: Live chat or support widget

## Out of Scope

Features explicitly excluded from v1. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Full e-commerce | Out of scope for MVP; use manual fulfillment initially |
| User accounts | Overcomplicates early stage; guest experience only |
| Blog / content marketing | Too much work for MVP; link to external content instead |
| Chat / live support | Labor-intensive; email/Discord sufficient for early stage |
| Multiple languages | Scope creep; English MVP only |
| Dark mode | Not critical for fashion brand; add in v2 |
| Video autoplay | Performance killer on mobile; use static images with optional links |
| Complex product filtering | Unnecessary with 4-6 product variations |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Category | Phase | Status |
|-------------|----------|-------|--------|
| HERO-01 | Hero & First Impression | Phase 1 | Pending |
| HERO-02 | Hero & First Impression | Phase 1 | Pending |
| HERO-03 | Hero & First Impression | Phase 1 | Pending |
| HERO-04 | Hero & First Impression | Phase 1 | Pending |
| PROD-01 | Product Showcase | Phase 1 | Pending |
| PROD-02 | Product Showcase | Phase 1 | Pending |
| PROD-03 | Product Showcase | Phase 1 | Pending |
| PROD-04 | Product Showcase | Phase 1 | Pending |
| PROD-05 | Product Showcase | Phase 1 | Pending |
| EMAIL-01 | Email Capture & Leads | Phase 1 | Pending |
| EMAIL-02 | Email Capture & Leads | Phase 1 | Pending |
| EMAIL-03 | Email Capture & Leads | Phase 1 | Pending |
| EMAIL-04 | Email Capture & Leads | Phase 1 | Pending |
| EMAIL-05 | Email Capture & Leads | Phase 1 | Pending |
| ANIM-01 | Animations & Polish | Phase 1 | Pending |
| ANIM-02 | Animations & Polish | Phase 1 | Pending |
| ANIM-03 | Animations & Polish | Phase 3 | Pending |
| ANIM-04 | Animations & Polish | Phase 1 | Pending |
| CONT-01 | Content & Education | Phase 2 | Pending |
| CONT-02 | Content & Education | Phase 2 | Pending |
| CONT-03 | Content & Education | Phase 2 | Pending |
| CONT-04 | Content & Education | Phase 2 | Pending |
| SEO-01 | SEO & Social | Phase 2 | Pending |
| SEO-02 | SEO & Social | Phase 2 | Pending |
| SEO-03 | SEO & Social | Phase 2 | Pending |
| A11Y-01 | Accessibility & Inclusivity | Phase 1 | Pending |
| A11Y-02 | Accessibility & Inclusivity | Phase 1 | Pending |
| A11Y-03 | Accessibility & Inclusivity | Phase 1 | Pending |
| A11Y-04 | Accessibility & Inclusivity | Phase 1 | Pending |
| A11Y-05 | Accessibility & Inclusivity | Phase 1 | Pending |
| PERF-01 | Performance & Optimization | Phase 3 | Pending |
| PERF-02 | Performance & Optimization | Phase 1 | Pending |
| PERF-03 | Performance & Optimization | Phase 1 | Pending |
| PERF-04 | Performance & Optimization | Phase 1 | Pending |
| PERF-05 | Performance & Optimization | Phase 3 | Pending |
| FOOT-01 | Footer & Navigation | Phase 2 | Pending |
| FOOT-02 | Footer & Navigation | Phase 2 | Pending |
| FOOT-03 | Footer & Navigation | Phase 2 | Pending |
| FOOT-04 | Footer & Navigation | Phase 1 | Pending |

**Coverage:**
- v1 requirements: 40 total
- Mapped to phases: 40
- Unmapped: 0 ✓

### Phase Distribution

| Phase | Requirements | Count |
|-------|--------------|-------|
| Phase 1: Foundation & Core MVP | HERO-01/02/03/04, PROD-01/02/03/04/05, EMAIL-01/02/03/04/05, ANIM-01/02/04, A11Y-01/02/03/04/05, PERF-02/03/04, FOOT-04 | 26 |
| Phase 2: Content & Brand | CONT-01/02/03/04, SEO-01/02/03, FOOT-01/02/03 | 10 |
| Phase 3: Optimization & Polish | ANIM-03, PERF-01/05 | 3 |

---
*Requirements defined: 2026-03-12*
*Last updated: 2026-03-12 after research completion*
