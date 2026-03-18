# Feature Landscape: React Landing Page for Indian Lungis

**Domain:** Direct-to-consumer fashion/lifestyle landing page  
**Researched:** March 12, 2026  
**Target Audience:** Global fashion-conscious consumers, diaspora communities  

---

## Table Stakes

Features users expect from a modern fashion landing page. Missing these = product feels incomplete or amateurish.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **Responsive Design (Mobile/Tablet/Desktop)** | 60%+ of fashion traffic is mobile; design breaks on small screens = lost conversions | Low | Use Tailwind breakpoints (`md:`, `lg:`, etc.); test on 375px–2560px widths |
| **Hero Section with Strong Imagery** | First 2 seconds determine if visitor stays; lungis are visual → strong photo required | Low | Hero image/video with Framer Motion fade-in + text overlay |
| **Product Showcase** | Users need to see what they're buying; product photos show fit, color, texture, versatility | Medium | Grid of 4–6 lungi styles with hover effects; maybe lightbox or detail view |
| **Clear Call-to-Action (CTA)** | "Buy", "Join Waitlist", "Learn More" — must be obvious and repeatable | Low | Sticky header CTA button; floating action button on mobile |
| **Email Signup / Waitlist** | Capture leads before going live with e-commerce; validate demand | Low | Simple form (email + optional name) with validation |
| **Mobile Performance** | Slow mobile sites lose 50%+ of visitors; animations must not stutter | Medium | Optimize images; lazy load non-critical sections; test on 4G |
| **Social Proof / Trust Signals** | New brand = skepticism; testimonials/followers/mentions build confidence | Low | Partner quotes, press mentions, early customer photos, Instagram follow |
| **Fast Load Time** | Bounce rate increases 40% per second of delay; animations are heavy | Medium | Target <2s FCP; code split; lazy load forms; compress images |
| **Accessibility (Basics)** | Legal risk (ADA); moral imperative; expands audience | Medium | Alt text on images; semantic HTML; keyboard nav; WCAG AA colors |
| **SEO Metadata** | Without proper titles/descriptions, search traffic is lost; social shares look bad | Low | Unique title/description per page; OG tags for LinkedIn/Twitter shares |

---

## Differentiators

Features that set this product apart. Not expected, but valued — and especially important for a cheeky, irreverent brand.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **Playful Copy & Tone** | Most fashion brands are serious/formal; lungi brand is cheeky/irreverent → copy should match | Low | Conversational, humorous headings; irreverent taglines; personality in descriptions |
| **Smooth Scroll Animations** | Creates a premium, "wow" feeling; makes brand feel tech-forward & fresh | Medium | Framer Motion scroll triggers; parallax effects; stagger animations on product cards |
| **Cultural Context Section** | Education about lungi history/versatility removes barrier (many Westerners don't know what it is) | Medium | Short explainer: "What is a lungi?", "How to wear it", "Why now?"; animated timeline or carousel |
| **Lungi Styling Guide** | Show how to style lungis for different occasions (casual, formal, trending on social) | Medium | Carousel of outfit combinations; maybe interactive "try different styles" section |
| **Diaspora Connection Story** | Emotionally resonant for South Asian diaspora; differentiates from pure fashion marketing | Medium | Founder story; community testimonials; mission statement (reclaim cultural wear as cool) |
| **Limited Edition / Scarcity Messaging** | Drives urgency without being pushy; "exclusive first batch" type messaging | Low | Small "Limited Edition" badge; "Only X spots in first batch" | countdown timer (optional) |
| **Behind-the-Scenes Content** | Humanizes brand; builds community | Low | Maybe a link to Instagram Reels or TikTok showing production/design process |
| **Interactive Color Picker** | Lets users "pre-order" or "express interest" in specific colors; collects preference data | High | Maybe skip for MVP; add in v2 |
| **Testimonials with Photos** | User-generated content is more trusted than brand copy | Low | Early customer photos wearing lungis; permission-based; maybe light curation |

---

## Anti-Features

Features to explicitly NOT build. These distract from the core mission or create technical debt.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| **Full E-Commerce (Shopping Cart)** | Out of scope; adds complexity (inventory, payments, shipping); MVP is validation, not sales | Use Stripe/PayPal link or "Express Interest" form → handle manually initially |
| **User Accounts / Authentication** | No need yet; overcomplicates early stage; data privacy complexity | Guest checkouts only; optional email for updates |
| **Blog / Content Marketing** | Too much work for MVP; dilutes focus on product landing | Link to external Medium/Substack posts; save blog for v2 |
| **Multiple Languages** | Scope creep; translation maintenance burden | English MVP only; add i18n in v2 if demand from specific markets |
| **Chat / Live Support** | Labor-intensive; not critical for landing page | Use email or linked Discord/Telegram for now |
| **Complex Filtering / Search** | Unnecessary with only 4–6 product variations | Simple grid is enough for MVP |
| **Video Autoplay** | Kills mobile performance; annoying to users; accessibility issues | Use static images with optional play button; link to YouTube video |
| **Third-Party Analytics (Beyond Vercel)** | Extra dependencies; privacy concerns; data collection overkill for MVP | Use Vercel Analytics only; add Posthog/Mixpanel in v2 if needed |
| **Dark Mode Toggle** | Nice-to-have; adds CSS complexity; not critical for fashion brand | Stick with light theme; can add dark mode in v2 |

---

## Feature Dependencies

Some features require others to work well:

```
Email Signup Form → Email Capture Service (EmailJS or Resend)
  ↓
  Requires: Validation Library (react-hook-form)
  Requires: Backend connectivity or third-party API

Product Showcase → Image Optimization
  ↓
  Requires: High-quality product photos (WebP format)
  Requires: Lazy loading to avoid performance hit

Smooth Animations → Framer Motion
  ↓
  Requires: CSS-in-JS or Tailwind (for styling animated elements)
  Requires: Mobile performance testing

Accessibility → Semantic HTML + Testing
  ↓
  Requires: Accessible color contrast (checked against WCAG AA)
  Requires: Keyboard navigation testing

SEO Metadata → react-helmet-async
  ↓
  Requires: Open Graph image file
  Requires: Unique title/description per page
```

---

## MVP Recommendation (Phase 1)

**Launch with these features:**

1. ✅ **Hero Section** — Stunning visuals + playful headline + CTA (Learn/Join Waitlist)
2. ✅ **Product Grid** — 4–6 lungi styles with hover animations; simple product cards
3. ✅ **Email Capture** — Waitlist form (email + optional name); Framer Motion entrance animation
4. ✅ **Responsive Design** — Works on mobile, tablet, desktop
5. ✅ **Smooth Scroll Animations** — Section transitions; staggered product reveals
6. ✅ **What is a Lungi? Section** — Short explainer with visuals
7. ✅ **Brand Story / Mission** — Founder blurb + "why lungis matter now"
8. ✅ **SEO Metadata** — Title, description, OG tags for social shares
9. ✅ **Accessibility Basics** — Alt text, semantic HTML, keyboard nav, color contrast
10. ✅ **Footer** — Contact email, social links, privacy policy (minimal)

**Total Implementation Time:** 3–4 weeks  
**Complexity:** Low-Medium  
**Team Size:** 1 designer + 1 engineer (or 1 full-stack)

---

## Phase 2 Features (Post-MVP, if demand validates)

- Lungi Styling Guide (interactive carousel)
- Customer testimonials with photos
- Behind-the-scenes Instagram feed integration
- Product detail pages (fabric info, care instructions, size guide)
- Simple e-commerce (Shopify plugin or custom Stripe integration)
- Blog / news section
- Dark mode toggle
- Advanced analytics (Posthog, Mixpanel)

---

## Feature Checklist for Phase 1

| Feature | Status | Estimated Effort | Notes |
|---------|--------|---|---|
| Hero Section | ✅ Required | 4h | Image, headline, subheading, button |
| Product Showcase | ✅ Required | 8h | 4–6 products; grid layout; hover animations |
| Email Form | ✅ Required | 6h | Validation; EmailJS integration; success/error states |
| Responsive Design | ✅ Required | 6h | Mobile-first; Tailwind breakpoints; test on devices |
| Smooth Animations | ✅ Required | 10h | Scroll triggers; entrance animations; staggering |
| What is a Lungi | ✅ Required | 4h | Text + imagery; maybe short explainer video link |
| Brand Story | ✅ Required | 3h | Founder blurb; mission statement |
| SEO / Meta Tags | ✅ Required | 2h | Title, description, OG tags, structured data |
| Footer | ✅ Required | 2h | Minimal: email, social links, legal |
| Accessibility | ✅ Required | 4h | Alt text, semantic HTML, color contrast, keyboard nav |
| Performance Optimization | ✅ Required | 5h | Image compression, code splitting, lazy loading |
| **TOTAL** | | **54 hours** | ~1.3 weeks for experienced dev; ~3 weeks for junior |

---

## Success Metrics (How to Measure Feature Value)

| Metric | Target | How to Track |
|--------|--------|---|
| **Email Signups** | 100+ in first week | EmailJS dashboard; manual count |
| **Bounce Rate** | < 40% | Vercel Analytics |
| **Time on Site** | > 90 seconds | Vercel Analytics |
| **Mobile Conversion** | ≥ 50% of desktop | Track signup rate on mobile vs desktop |
| **Lighthouse Score** | ≥ 90 | Vercel built-in audit |
| **Social Shares** | OG tags rendering correctly | Open Graph Debugger (Facebook) |
| **Mobile Performance** | <2s FCP on 4G | Lighthouse; real-device testing |
| **Accessibility** | WCAG AA compliance | axe DevTools; manual audit |

---

## Risks & Mitigations

| Risk | Impact | Mitigation |
|------|--------|-----------|
| **Animation performance on mobile** | Stutter/jank kills engagement; negative brand perception | Test animations on real iPhone 11 / Android; use Framer Motion's `will-change` optimization |
| **Email capture fails** | No lead generation; MVP is worthless | Use two providers (EmailJS + backup email-to-Slack bot); test form before launch |
| **Poor image quality** | Fashion product = visual-first; bad photos = lost conversions | Use professional photography; compress but don't lose quality; WebP format |
| **Accessibility overlooked** | Legal risk; excludes users; poor optics for a "cool" brand | Build a11y in from day 1; use semantic HTML; test with keyboard & screen reader |
| **No mobile optimization** | 60%+ of traffic lost; Google penalizes non-mobile sites | Design mobile-first; test on real devices; Tailwind breakpoints |
| **Copy doesn't match brand tone** | Messaging doesn't resonate; feels inauthentic | Involve brand voice person early; iterate copy in design phase |

---

## Questions to Validate During Phase 1

Before expanding features in Phase 2, test these assumptions:

1. Do users understand what a lungi is from the landing page? (Track scroll-depth on "What is a lungi?" section)
2. Do users engage with animations or do they feel gimmicky? (Heat maps; user testing)
3. What color/style is most popular among signups? (Track form data; preference signals)
4. Are diaspora users or Western fashion audiences more interested? (Survey signups)
5. Is email capture enough, or do users want immediate checkout? (Track abandonment; survey)

---

## Sources

- **Fashion Landing Page Best Practices:** Pattern observed in brands like Allbirds, Glossier, Marine Layer (static rendering + animations + email capture)
- **Conversion Rate Optimization:** https://unbounce.com/conversion-rate-optimization/ (landing page design patterns)
- **Web Vitals:** https://web.dev/vitals/ (Core Web Vitals targets)
- **Accessibility:** https://www.w3.org/WAI/WCAG21/quickref/ (WCAG 2.1 Level AA standards)
- **Framer Motion Capabilities:** https://www.framer.com/motion/ (scroll animations, gestures, variants)
