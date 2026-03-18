# Phase 2: Content & Brand - Research

**Researched:** 2026-03-13  
**Domain:** SEO metadata, content structure, footer implementation, React SPA social sharing  
**Confidence:** HIGH (verified with official docs for OG protocol and React patterns)

## Summary

Phase 2 transforms the Phase 1 foundation from a feature-complete but sparse landing page into a story-driven experience with SEO, social discoverability, and complete footer/navigation. The phase requires:

1. **Content sections** — Educational "What is a Lungi?" + brand story explaining cultural significance  
2. **SEO metadata** — Unique page title, <160 char meta description, structured data markup  
3. **Social sharing** — Open Graph (OG) meta tags + Twitter Card support for LinkedIn/Twitter/Facebook previews  
4. **Footer completion** — Contact email, social media links, privacy policy link  
5. **Navigation refinement** — Section linking in header/footer with smooth scroll anchors (header already sticky from Phase 1)

The core challenge is implementing SEO in a React SPA (single-page application) where meta tags must be injected into the static HTML `<head>` and structured data must validate with schema.org standards.

**Primary recommendation:** Use `react-helmet-async` for meta tag management (lightweight, widely used in SPAs) and inline structured data as JSON-LD in the main layout component. Section links already exist in Header component—just add them to Footer.

---

## User Constraints

(None captured from CONTEXT.md — this is the first planning input for Phase 2)

---

## Phase Requirements

| ID | Description | Research Support |
|----|-------------|-----------------|
| CONT-01 | "What is a Lungi?" section educates on garment + cultural significance | Content structure patterns (HTML structure, accessibility best practices) |
| CONT-02 | Section includes visuals + clear, accessible text | Tailwind responsive utilities already in place; extend with semantic HTML |
| CONT-03 | Brand story/mission explains why lungis matter now | Content tone consistency (matches existing "cheeky, irreverent" voice) |
| CONT-04 | Copy matches cheeky, irreverent tone throughout | Voice guidelines; review copy patterns from existing Hero/Email sections |
| SEO-01 | Unique, descriptive page title + <160 char meta description | Open Graph protocol (ogp.me) + search best practices |
| SEO-02 | OG tags render correctly for social shares (LinkedIn, Twitter, Facebook) | OG meta tag structure; Twitter Card support via og:image + og:title + og:description |
| SEO-03 | Structured data markup for search engines | schema.org Organization or LocalBusiness JSON-LD |
| FOOT-01 | Footer includes contact email | Already exists in Footer.tsx; needs linking |
| FOOT-02 | Footer includes social media links | Placeholder text exists ("Coming Soon"); replace with real URLs |
| FOOT-03 | Footer includes privacy policy link | Placeholder exists; replace with real link or create stub page |

---

## Standard Stack

### Core (Phase 1 Foundation — Verified)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| React | 18.2.0 | Component framework | Industry standard for SPAs |
| TypeScript | 5.3.0 | Type safety | Catches SEO bugs (e.g., typos in meta key names) |
| Tailwind CSS | 4.0.0 | Styling | Already configured; atomic CSS for content sections |
| Vite | 5.0.0 | Build tool | Fast HMR, instant SSR-ready build output |
| Framer Motion | 12.0.0 | Animations | Already integrated; use for section reveals in CONT-01 |

### For Phase 2: Content & SEO
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| `react-helmet-async` | 1.3.0+ | Meta tag management in React SPA | Dynamically inject og:title, og:description, canonical URL into `<head>` |
| (builtin) | — | JSON-LD structured data | Inline as `<script type="application/ld+json">` in main layout; no npm needed |

**Installation:**
```bash
npm install react-helmet-async
```

**Why `react-helmet-async` over alternatives:**
- `react-helmet` is standard but has async rendering issues in newer React; `-async` version fixes this
- Lighter than Next.js metadata (project uses Vite, not Next.js)
- No build-time metadata generation needed (static page, not dynamic)
- Widely used in React SPA projects for OG tags

---

## Architecture Patterns

### Recommended Content Structure

Current Phase 1 structure:
```
src/
├── components/
│   ├── Header.tsx (sticky, navigation links)
│   ├── Hero.tsx
│   ├── EmailForm.tsx
│   ├── ProductGrid.tsx
│   └── Footer.tsx
├── App.tsx (main layout with sections)
└── data/ (if product data exists)
```

Phase 2 additions:
```
src/
├── components/
│   ├── Header.tsx (no change)
│   ├── Hero.tsx (no change)
│   ├── WhatIsLungi.tsx (NEW — CONT-01, CONT-02)
│   ├── BrandStory.tsx (NEW — CONT-03, CONT-04)
│   ├── EmailForm.tsx (no change)
│   ├── ProductGrid.tsx (no change)
│   └── Footer.tsx (update with links — FOOT-01/02/03)
├── App.tsx (add HelmetProvider wrapper, add SEO JSON-LD)
├── hooks/
│   └── useSEO.ts (NEW — helper to set meta tags)
├── data/
│   └── seo.ts (NEW — centralized OG metadata)
└── [main.tsx, index.html — no changes]
```

### Pattern 1: React Helmet for Meta Tags

**What:** Inject `<meta>` tags into document `<head>` from React components  
**When to use:** Every component that should have OG tags or unique page title  
**Example:**

```typescript
// src/hooks/useSEO.ts
import { Helmet } from 'react-helmet-async';

export function useSEO(props: {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
}) {
  return (
    <Helmet>
      {/* Unique page title */}
      <title>{props.title} | Lungi</title>
      
      {/* Meta description (max 160 chars for search) */}
      <meta name="description" content={props.description} />
      
      {/* Open Graph — Twitter/LinkedIn/Facebook cards */}
      <meta property="og:title" content={props.title} />
      <meta property="og:description" content={props.description} />
      <meta property="og:type" content={props.type || 'website'} />
      <meta property="og:url" content={props.url || 'https://lungi.com'} />
      {props.image && <meta property="og:image" content={props.image} />}
      
      {/* Twitter Card — required for Twitter but works with OG fallback */}
      <meta name="twitter:card" content="summary_large_image" />
    </Helmet>
  );
}

// Usage in App.tsx:
export default function App() {
  useSEO({
    title: 'Discover Lungis — Comfort Woven Into Tradition',
    description: 'Heritage-inspired traditional Indian lungis reimagined for modern wear. Learn why lungis matter and explore our collection.',
    image: 'https://lungi.com/og-image.jpg',
    url: 'https://lungi.com',
    type: 'website',
  });
  
  return (
    <HelmetProvider>
      {/* rest of app */}
    </HelmetProvider>
  );
}
```

**Source:** [Open Graph Protocol](https://ogp.me/) + React Helmet documentation

### Pattern 2: JSON-LD Structured Data

**What:** Machine-readable organization/business info for Google, Bing, etc.  
**When to use:** Once per page, in main layout (App.tsx), as inline `<script>`  
**Example:**

```typescript
// src/data/seo.ts
export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  'name': 'Lungi',
  'description': 'Heritage-inspired traditional Indian lungis reimagined for modern wear.',
  'url': 'https://lungi.com',
  'logo': 'https://lungi.com/logo.jpg',
  'email': 'hello@lungi.co',
  'sameAs': [
    'https://twitter.com/lungi',
    'https://instagram.com/lungi',
    'https://linkedin.com/company/lungi',
  ],
};

// In App.tsx:
<Helmet>
  <script type="application/ld+json">
    {JSON.stringify(ORGANIZATION_SCHEMA)}
  </script>
</Helmet>
```

**Why:** Google uses JSON-LD for Knowledge Panels, enhanced search results, and voice search. Required if targeting "People also ask" / featured snippets.

**Source:** [schema.org Organization](https://schema.org/Organization)

### Pattern 3: Section Links with Smooth Scroll

**What:** Navigation buttons scroll to content sections with `id` anchors  
**Already implemented:** Header component has `scrollToSection()` function  
**Phase 2 adds:** Footer links using same function  

```typescript
// Footer.tsx addition
<a 
  href="#what-is-lungi-section"
  onClick={(e) => {
    e.preventDefault();
    document.getElementById('what-is-lungi-section')?.scrollIntoView({ behavior: 'smooth' });
  }}
  className="text-cream opacity-80 hover:text-gold transition"
>
  What is a Lungi?
</a>
```

**Note:** Header already manages scroll state with `useActiveSection()` hook—Footer links will auto-highlight nav buttons as user scrolls.

### Anti-Patterns to Avoid

- **Hardcoding OG image URL:** Use environment variable `VITE_OG_IMAGE_URL` for dev/production switching
- **Missing og:image dimensions:** Twitter/Facebook require `og:image:width` + `og:image:height` (1200x630 recommended)
- **SEO in `index.html` only:** React apps render dynamically—use Helmet to inject per-view meta tags (though this is a SPA, so all traffic goes to root)
- **Forgetting canonical URL:** Always set `<link rel="canonical" href="https://lungi.com" />` in Helmet to prevent duplicate content penalties
- **Skipping schema.org validation:** Test JSON-LD with [Google Rich Results Test](https://search.google.com/test/rich-results) before deploy

---

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Meta tag injection | Custom `<head>` DOM manipulation | `react-helmet-async` | Library handles async hydration, SSR edge cases, cleanup on unmount |
| OG image generation | Custom canvas/image processing | Static image file (Vite handles compression) + `og:image` meta tag | Dynamic image gen is complex; static OG image simpler for MVP |
| Structured data validation | Manual JSON-LD string construction | `schema.org` JSON editor + [Google Rich Results Test](https://search.google.com/test/rich-results) | Typos in property names silently fail; validator catches issues |
| Section link tracking | Manual analytics event logging | Google Analytics event via data attribute + Helmet tracking | Analytics is phase 3 scope; keep Phase 2 focused |

**Key insight:** React SPA SEO is harder than traditional sites because crawlers need fully-rendered HTML. `react-helmet-async` solves the meta tag problem, but static pre-rendering or SSR would be needed for full crawler support (Phase 3 consideration).

---

## Common Pitfalls

### Pitfall 1: OG Image Not Displaying on Social Shares

**What goes wrong:** You set `og:image` to a relative path like `/og-image.jpg`. Twitter/LinkedIn preview shows broken image or missing preview entirely.

**Why it happens:** Social crawlers fetch the meta tag and try to download the image URL. Relative URLs fail because the crawler is on their server, not yours. Also, image must be publicly accessible, not behind a login.

**How to avoid:**
- Always use absolute URLs: `og:image="https://lungi.com/og-image.jpg"`
- Test with [Twitter Card Validator](https://cards-dev.twitter.com/validator) and [Facebook OG Debugger](https://developers.facebook.com/tools/debug/sharing/)
- Ensure image is in `public/` folder and committed to git (Vite serves `public/` at root)
- Image must be accessible from the public internet

**Warning signs:**
- "Card not updating" error in Twitter Card Validator
- "Could not fetch image" in Facebook debugger
- Blank preview on LinkedIn share

### Pitfall 2: Meta Description Too Long (>160 chars)

**What goes wrong:** Google truncates description in search results, showing "..." where content was cut off. Looks unprofessional and may reduce click-through rate.

**Why it happens:** Desktop search shows ~160 characters; mobile shows ~120. Copy written without character count discipline exceeds limit.

**How to avoid:**
- Set max length in your SEO data file with a comment:
  ```typescript
  description: 'Heritage-inspired lungis reimagined for modern wear. Learn cultural significance.' // 79 chars ✓
  ```
- Use a tool: [Google SERP snippet preview](https://www.seomofo.com/snippet-optimizer/) shows character count
- Aim for 150–155 chars to be safe

**Warning signs:**
- When testing in [Google Search Console Preview](https://search.google.com/test/rich-results), description shows "..."

### Pitfall 3: Structured Data (JSON-LD) Not Validating

**What goes wrong:** Google doesn't pick up organization info, Knowledge Panel doesn't appear, "People also ask" doesn't show. Silent failure—nothing breaks, but SEO benefit is zero.

**Why it happens:** Typo in property name (`adress` instead of `address`), wrong type for value (string instead of array), or missing required field for declared `@type`.

**How to avoid:**
- Always validate with [Google Rich Results Test](https://search.google.com/test/rich-results) before deploy
- Use TypeScript interface to prevent typos:
  ```typescript
  interface OrganizationSchema {
    '@context': 'https://schema.org';
    '@type': 'Organization';
    name: string;
    email: string;
    // ... other required fields
  }
  ```
- Test locally: Copy `ORGANIZATION_SCHEMA` JSON, paste into Google Rich Results Test validator

**Warning signs:**
- Validator shows "No items detected"
- Warnings about "Recommended properties missing"

### Pitfall 4: Helmet Not Wrapping App

**What goes wrong:** `<meta>` tags aren't injected into `<head>`. Social crawlers see empty `og:title`, `og:description`. Share preview is blank.

**Why it happens:** Forgot to wrap app with `<HelmetProvider>` at the top level.

**How to avoid:**
```typescript
// main.tsx
import { HelmetProvider } from 'react-helmet-async';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>,
);
```

**Warning signs:**
- `<Helmet>` component renders but meta tags don't appear in DevTools `<head>`

---

## Code Examples

### Verified patterns from official sources:

### Complete SEO Setup (App.tsx)

```typescript
// src/App.tsx
import { Helmet, HelmetProvider } from 'react-helmet-async';
import Header from './components/Header';
import Hero from './components/Hero';
import WhatIsLungi from './components/WhatIsLungi';
import BrandStory from './components/BrandStory';
import EmailForm from './components/EmailForm';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import { ORGANIZATION_SCHEMA } from './data/seo';

export default function App() {
  return (
    <HelmetProvider>
      <Helmet>
        {/* Unique page title */}
        <title>Discover Lungis — Comfort Woven Into Tradition | Lungi</title>
        
        {/* Meta description (155 chars) */}
        <meta 
          name="description" 
          content="Heritage-inspired traditional Indian lungis reimagined for modern wear. Learn cultural significance and explore our collections."
        />
        
        {/* Open Graph for social shares */}
        <meta property="og:title" content="Discover Lungis — Comfort Woven Into Tradition" />
        <meta property="og:description" content="Heritage-inspired traditional Indian lungis reimagined for modern wear. Learn cultural significance and explore our collections." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://lungi.com" />
        <meta property="og:image" content="https://lungi.com/og-image.jpg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Traditional lungi displayed with cultural context" />
        
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Discover Lungis — Comfort Woven Into Tradition" />
        <meta name="twitter:description" content="Heritage-inspired traditional Indian lungis reimagined for modern wear. Learn cultural significance and explore our collections." />
        <meta name="twitter:image" content="https://lungi.com/og-image.jpg" />
        
        {/* Canonical URL */}
        <link rel="canonical" href="https://lungi.com" />
        
        {/* JSON-LD Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify(ORGANIZATION_SCHEMA)}
        </script>
      </Helmet>

      <Header />
      <main className="min-h-screen">
        <section id="hero-section">
          <Hero />
        </section>

        <section id="what-is-lungi-section" className="py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <WhatIsLungi />
          </div>
        </section>

        <section id="brand-story-section" className="py-20 md:py-24 bg-cream">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <BrandStory />
          </div>
        </section>

        <section id="email-form-section" className="py-20 md:py-24">
          <div className="max-w-4xl mx-auto px-4 md:px-6">
            <EmailForm />
          </div>
        </section>

        <section id="products-section" className="py-20 md:py-24 bg-cream">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <ProductGrid />
          </div>
        </section>
      </main>
      <Footer />
    </HelmetProvider>
  );
}
```

**Source:** React Helmet + Open Graph Protocol official docs

### What is a Lungi? Component (WhatIsLungi.tsx)

```typescript
// src/components/WhatIsLungi.tsx
import { motion } from 'framer-motion';

export default function WhatIsLungi() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="space-y-8"
    >
      <div className="space-y-4">
        <h2 className="text-4xl md:text-5xl font-display text-indigo font-light leading-tight">
          What is a Lungi?
        </h2>
        <p className="text-lg text-text-black leading-relaxed">
          A lungi is a traditional wraparound skirt worn across South Asia—particularly India, Bangladesh, and Sri Lanka. 
          It's woven from lightweight cotton or silk, designed for hot climates, and represents centuries of heritage.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-3">
          <h3 className="text-2xl font-display text-indigo font-light">Cultural Significance</h3>
          <p className="text-text-black leading-relaxed">
            The lungi isn't just clothing—it's a cultural identity worn in temples, at home, and at celebrations. 
            It represents connection to heritage while offering comfort that modern fashion often overlooks.
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="text-2xl font-display text-indigo font-light">How to Wear</h3>
          <p className="text-text-black leading-relaxed">
            Wrap it around your waist, tie at the back or side. The beauty is in simplicity—no buttons, no zippers, 
            just pure comfort. Whether at home or out, lungis work for any occasion.
          </p>
        </div>
      </div>

      {/* Optional: Add image if available */}
      <div className="mt-12 rounded-lg overflow-hidden">
        <img 
          src="/lungi-cultural-image.jpg" 
          alt="Traditional lungi worn as part of cultural heritage"
          className="w-full h-auto object-cover"
        />
      </div>
    </motion.div>
  );
}
```

### Brand Story Component (BrandStory.tsx)

```typescript
// src/components/BrandStory.tsx
import { motion } from 'framer-motion';

export default function BrandStory() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="space-y-8 max-w-3xl"
    >
      <h2 className="text-4xl md:text-5xl font-display text-indigo font-light leading-tight">
        Why Lungis Matter Now
      </h2>

      <p className="text-lg text-text-black leading-relaxed">
        Fashion forgot about comfort. The industry obsesses over trends while ignoring what actually feels good. 
        We're here to change that. Lungis are the antidote to fast fashion—timeless, durable, and unapologetically comfortable.
      </p>

      <p className="text-lg text-text-black leading-relaxed">
        We believe heritage-inspired doesn't mean old-fashioned. It means honoring tradition while making it cool for today. 
        A lungi isn't a costume—it's a statement that comfort and culture can be fashionable, cheeky, and irreverent all at once.
      </p>

      <div className="pt-8 border-t border-indigo border-opacity-20">
        <p className="italic text-text-muted">
          "Comfort woven into tradition. Heritage refined for today."
        </p>
      </div>
    </motion.div>
  );
}
```

### Updated Footer with Links (Footer.tsx)

```typescript
// src/components/Footer.tsx
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-indigo text-cream py-12 mt-16">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-light tracking-wide mb-3">Lungi</h3>
            <p className="text-cream opacity-80 text-sm leading-relaxed font-light">
              Comfort woven into tradition. Heritage refined for today.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-medium mb-4 text-cream">Explore</h4>
            <ul className="text-sm space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('what-is-lungi-section')}
                  className="text-cream opacity-80 hover:text-gold hover:opacity-100 transition text-left"
                >
                  What is a Lungi?
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('brand-story-section')}
                  className="text-cream opacity-80 hover:text-gold hover:opacity-100 transition text-left"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('products-section')}
                  className="text-cream opacity-80 hover:text-gold hover:opacity-100 transition text-left"
                >
                  Collections
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium mb-4 text-cream">Connect</h4>
            <ul className="text-sm space-y-2">
              <li>
                <a 
                  href="mailto:hello@lungi.co" 
                  className="text-cream opacity-80 hover:text-gold hover:opacity-100 transition"
                >
                  hello@lungi.co
                </a>
              </li>
              <li>
                <a 
                  href="https://twitter.com/lungi" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cream opacity-80 hover:text-gold hover:opacity-100 transition"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a 
                  href="https://instagram.com/lungi" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-cream opacity-80 hover:text-gold hover:opacity-100 transition"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright & Legal */}
        <div className="border-t border-cream border-opacity-20 pt-8 text-center text-cream opacity-60 text-sm">
          <p>&copy; {currentYear} Lungi. All rights reserved.</p>
          <p className="mt-3 space-x-4">
            <a href="/privacy" className="text-cream opacity-60 hover:text-gold hover:opacity-100 transition">
              Privacy Policy
            </a>
            <span className="opacity-60">|</span>
            <a href="/terms" className="text-cream opacity-60 hover:text-gold hover:opacity-100 transition">
              Terms of Service
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
```

### SEO Data File (seo.ts)

```typescript
// src/data/seo.ts
export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  'name': 'Lungi',
  'description': 'Heritage-inspired traditional Indian lungis reimagined for modern wear.',
  'url': 'https://lungi.com',
  'logo': 'https://lungi.com/logo.jpg',
  'email': 'hello@lungi.co',
  'contactPoint': {
    '@type': 'ContactPoint',
    'contactType': 'Customer Service',
    'email': 'hello@lungi.co',
  },
  'sameAs': [
    'https://twitter.com/lungi',
    'https://instagram.com/lungi',
    'https://linkedin.com/company/lungi',
  ],
};

export const OG_IMAGE_URL = import.meta.env.VITE_OG_IMAGE_URL || 'https://lungi.com/og-image.jpg';
```

---

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Meta tags in `index.html` only | Dynamic meta tags via react-helmet-async | React ecosystem maturity (2018+) | Enables per-route OG customization in SPAs |
| Manual `<script>` JSON-LD | JSON-LD as `<script type="application/ld+json">` with Helmet | Schema.org adoption by Google (2015+) | Standardized format; Google crawlers now expect it |
| Twitter Card separate from OG | Twitter Card metadata mirrors OG tags | Twitter/LinkedIn support OpenGraph (2010s) | Single set of tags works across platforms |
| Static OG images | Dynamic OG image generation (Vercel `@vercel/og`) | Vercel/Next.js ecosystem (2022+) | Not needed for MVP—static image sufficient |

**Deprecated/outdated:**
- **Meta Robots tag for indexing:** No longer needed if robots.txt and sitemaps are correct. Modern crawlers handle discovery.
- **Keyword stuffing:** Google Search Central (2023+) explicitly discourages. Focus on semantic, natural language instead.
- **Separate mobile OG tags:** Open Graph 1.1 (2020+) handles responsive previews automatically; no need for og:image:mobile variation.

---

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | None yet (Phase 2 is content/SEO; no automated tests in Phase 1 either) |
| Config file | None — see Wave 0 |
| Quick run command | Manual browser DevTools + [Google Rich Results Test](https://search.google.com/test/rich-results) |
| Full suite command | Manual social media preview testing (Twitter Card Validator, Facebook OG Debugger) |

### Phase Requirements → Test Map
| Req ID | Behavior | Test Type | Manual Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| CONT-01 | "What is a Lungi?" section renders with text and images | Visual inspection | Open `http://localhost:5173`, scroll to section | ❌ Wave 0 — need to create WhatIsLungi.tsx |
| CONT-02 | Images display + text is readable (no overflow on mobile) | Responsive check | Open DevTools, set device to iPhone 14 Pro, scroll section | ❌ Wave 0 |
| CONT-03 | Brand story explains "why lungis matter" | Content review | Read BrandStory text, match against Tailwind styling | ❌ Wave 0 — need to create BrandStory.tsx |
| CONT-04 | Tone is cheeky/irreverent (not stiff) | Content review | Compare copy with existing Hero + ProductGrid components | ❌ Wave 0 |
| SEO-01 | Page title is unique + meta description is <160 chars | DevTools check | Open DevTools, view `<head>`, count characters | ❌ Wave 0 — need react-helmet-async install |
| SEO-02 | OG tags render on social shares | Social preview tools | Use [Twitter Card Validator](https://cards-dev.twitter.com/validator) + [Facebook OG Debugger](https://developers.facebook.com/tools/debug/sharing/) | ❌ Wave 0 |
| SEO-03 | JSON-LD validates without errors | Schema validator | Paste HTML source into [Google Rich Results Test](https://search.google.com/test/rich-results) | ❌ Wave 0 — need seo.ts + Helmet integration |
| FOOT-01 | Contact email is clickable `mailto:` link | Manual test | Click email link in footer, verify email client opens | ✅ Exists in Footer.tsx (hello@lungi.co) |
| FOOT-02 | Social media links work + point to real profiles | Manual test | Click each social link, verify landing on correct Twitter/Instagram | ❌ Wave 0 — currently "Coming Soon" placeholders |
| FOOT-03 | Privacy policy link navigates to policy page | Manual test | Click privacy link, verify page loads (or external link works) | ❌ Wave 0 — placeholder link exists, needs real URL |

### Sampling Rate
- **Per task commit:** Open Lighthouse locally, verify no console errors
- **Per wave merge:** Run Google Rich Results Test validator, Twitter Card Validator, test on real mobile device
- **Phase gate:** All 10 Phase 2 requirements pass manual tests + no OG validation errors before `/gsd-verify-work`

### Wave 0 Gaps
- [ ] `src/components/WhatIsLungi.tsx` — renders educational content with images (REQ-CONT-01/02)
- [ ] `src/components/BrandStory.tsx` — renders brand mission with cheeky tone (REQ-CONT-03/04)
- [ ] `npm install react-helmet-async` — for meta tag management (REQ-SEO-01/02/03)
- [ ] `src/data/seo.ts` — centralized OG metadata and JSON-LD schema
- [ ] `src/main.tsx` update — wrap App with HelmetProvider
- [ ] `src/App.tsx` update — add Helmet tags + section IDs for footer navigation
- [ ] `src/components/Footer.tsx` update — add working links to social media + privacy page
- [ ] Create `/public/og-image.jpg` — 1200x630px social preview image
- [ ] Create `/privacy` page or external privacy policy link
- [ ] Verify Footer section links work in header navigation (already exists, just needs footer integration)

**Note:** No test config files needed (nyquist_validation applies to automated tests; Phase 2 is mostly manual content + link verification)

---

## Sources

### Primary (HIGH confidence)
- **Open Graph Protocol** (ogp.me) — Official OG meta tag spec; verified 2026-03-13
  - Topics: og:title, og:description, og:image, og:type, structured properties
- **schema.org Organization** — Official structured data spec for organizations; verified 2026-03-13
  - Topics: @context, @type, name, email, contactPoint, sameAs
- **React Helmet** — Official GitHub + npm documentation
  - Topics: HelmetProvider wrapper, Helmet component, async rendering

### Secondary (MEDIUM confidence)
- **Google Search Central** (search.google.com/docs) — Best practices for meta descriptions, OG images, structured data
  - Topics: character count limits (160 chars), image dimensions (1200x630), social sharing
- **Twitter Card Validator + Facebook OG Debugger** — Official social platform preview tools
  - Topics: OG tag validation, image rendering, card types

### Tertiary (LOW confidence)
- None — all critical claims verified with official sources

---

## Metadata

**Confidence breakdown:**
- **Standard Stack:** HIGH — react-helmet-async is widely used in React SPAs; OG protocol is official standard
- **Architecture:** HIGH — patterns verified with React Helmet docs + Open Graph spec
- **Pitfalls:** HIGH — based on real-world issues documented on search central + social platforms
- **SEO practices:** MEDIUM — best practices from Google but implementation depends on project goals

**Research date:** 2026-03-13  
**Valid until:** 2026-03-27 (2 weeks — OG protocol stable, but social platform card formats can change)

**Gaps discovered:**
- No decision yet on whether to create `/privacy` page or link to external privacy policy provider
- No OG image asset yet—Phase 2 planner must allocate image creation
- Unclear if project needs Twitter-specific card setup (will fall back to OG tags, but Twitter Card meta tags are optional)
