# Lungi Landing Page Redesign — Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development to implement this plan with concurrent task execution and checkpoints. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform Lungi landing page from functional template into a distinctive, premium brand experience with Pure Indigo aesthetic, refined typography, and poetic messaging.

**Architecture:** Modular refactoring in 4 waves: (1) design tokens & fonts, (2) component redesigns (Hero → Grid → Form), (3) header/footer updates, (4) spacing/animations/final polish. Each wave is self-contained and testable independently.

**Tech Stack:** React 18 + Framer Motion + Tailwind 4 + TypeScript + Vite

**Estimated Time:** 4–6 hours (execution + testing + commits)

---

## File Structure Overview

```
src/
├── index.css                          # Global Tailwind imports (fonts added here)
├── App.tsx                            # Root component (no changes needed)
├── components/
│   ├── Header.tsx                     # Refactor: logo styling, nav colors
│   ├── Hero.tsx                       # MAJOR: redesign layout, copy, colors
│   ├── ProductCard.tsx                # MAJOR: refactor styling, product names
│   ├── ProductGrid.tsx                # Update: heading, spacing
│   ├── EmailForm.tsx                  # MAJOR: indigo background, inputs, copy
│   ├── Footer.tsx                     # Refactor: indigo background, colors
│   └── (new) ThemeProvider.tsx        # Optional: centralize design tokens
├── data/
│   └── products.ts                    # Update: product names/descriptions
└── hooks/
    └── useScrollAnimation.ts          # No changes needed (animations already good)

tailwind.config.js                     # ADD: design tokens (colors, fonts, spacing)
index.html                             # ADD: font imports (Georgia, Inter)
```

---

## Wave 1: Design Tokens & Typography Setup

### Task 1.1: Update `tailwind.config.js` with design tokens

**Files:**
- Modify: `tailwind.config.js`

**Objective:** Define color system, fonts, spacing as reusable design tokens. This becomes the single source of truth for the brand.

- [ ] **Step 1: Open `tailwind.config.js`**

Current state (minimal):
```javascript
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: { extend: {} },
  plugins: [],
}
```

- [ ] **Step 2: Add color tokens to `theme.extend.colors`**

```javascript
theme: {
  extend: {
    colors: {
      // Brand colors
      indigo: '#1a3a52',         // Primary accent
      'indigo-light': '#2d5a6f', // Hover states
      'indigo-dark': '#0f1f2e',  // Maximum contrast
      cream: '#faf7f2',          // Primary background
      'text-black': '#1a1a1a',   // Body text (warm)
      'text-muted': '#78746f',   // Secondary text
      gold: '#c9a961',           // Rare accents
    },
  },
}
```

- [ ] **Step 3: Add font family tokens to `theme.extend.fontFamily`**

```javascript
fontFamily: {
  display: ['Georgia', 'serif'],           // Headings
  body: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
},
```

- [ ] **Step 4: Add custom border radius (minimal rounding)**

```javascript
borderRadius: {
  'none': '0px',
  'xs': '2px',
  'sm': '4px',
  'DEFAULT': '4px',
  'md': '6px',
  'lg': '8px',
},
```

- [ ] **Step 5: Verify config parses correctly**

Run: `npm run dev`
Expected: Dev server starts without TypeScript or config errors

- [ ] **Step 6: Commit**

```bash
git add tailwind.config.js
git commit -m "chore: add Pure Indigo design tokens to Tailwind config

- Add color tokens: indigo, cream, gold, text colors
- Add font families: Georgia (display), Inter (body)
- Minimal border radius (4px default)
- Single source of truth for brand design"
```

---

### Task 1.2: Import custom fonts (Georgia, Inter) in `index.html`

**Files:**
- Modify: `index.html`

**Objective:** Load Georgia and Inter fonts from reliable CDN so they render correctly across all devices.

- [ ] **Step 1: Open `index.html` `<head>` section**

Current:
```html
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/svg+xml" href="/vite.svg" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Lungi Landing</title>
</head>
```

- [ ] **Step 2: Add font imports before `</head>`**

Use Google Fonts CDN for reliability. Add before closing `</head>`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Georgia&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
```

Full `<head>`:
```html
<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/svg+xml" href="/vite.svg" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Lungi Landing</title>
  
  <!-- Custom fonts for brand -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Georgia&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
</head>
```

- [ ] **Step 3: Test fonts load in dev**

Run: `npm run dev`
Open: http://localhost:5173
Expected: Page loads, fonts display (Georgia serif headings, Inter sans body)

- [ ] **Step 4: Commit**

```bash
git add index.html
git commit -m "chore: add Georgia and Inter font imports from Google Fonts

- Georgia: display font (headings, premium serif)
- Inter: body font (400, 500, 600, 700 weights)
- Preconnect for performance"
```

---

## Wave 2: Component Redesigns (Hero, Grid, Form)

### Task 2.1: Redesign Hero section

**Files:**
- Modify: `src/components/Hero.tsx`

**Objective:** Transform from generic gradient hero to premium, cream-background layout with Georgia headline, poetic copy, and strong CTA.

- [ ] **Step 1: Review current Hero structure**

Current file: 78 lines
- Dark gradient background (slate-900 to slate-800) ❌
- Generic headline: "Discover the Art of the Lungi" ❌
- Two-column layout (text left, image right) — this is good ✓
- Stock Unsplash image ❌
- Blue button ❌

- [ ] **Step 2: Rewrite Hero component**

Replace entire `src/components/Hero.tsx`:

```tsx
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export interface HeroProps {
  onCtaClick?: () => void;
}

export function Hero({ onCtaClick }: HeroProps) {
  const { enterAnimation } = useScrollAnimation();

  const handleCtaClick = () => {
    const emailSection = document.getElementById('email-form-section');
    if (emailSection) {
      emailSection.scrollIntoView({ behavior: 'smooth' });
    }
    onCtaClick?.();
  };

  return (
    <motion.section
      initial={enterAnimation.initial}
      whileInView={enterAnimation.whileInView}
      transition={enterAnimation.transition}
      viewport={enterAnimation.viewport}
      className="w-full bg-cream py-12 md:py-20 lg:py-28 px-4"
      role="region"
      aria-labelledby="hero-headline"
    >
      <div className="max-w-6xl mx-auto">
        {/* Desktop & Tablet: Two-column layout; Mobile: Single column */}
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16 lg:gap-20">
          {/* Text Column */}
          <motion.div
            className="flex-1 w-full"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            {/* Decorative element */}
            <div className="h-1 w-20 bg-indigo mb-8 opacity-20"></div>
            
            <h1
              id="hero-headline"
              className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight text-indigo"
            >
              Comfort woven into tradition. Tradition refined for today.
            </h1>

            <p className="font-body text-lg md:text-xl text-text-black mb-8 max-w-lg leading-relaxed">
              Experience the quality of heritage through contemporary comfort. Each lungi is a celebration of craft, culture, and timeless style.
            </p>

            <button
              onClick={handleCtaClick}
              className="px-8 py-3 bg-indigo hover:bg-indigo-light text-white font-semibold transition-colors duration-200 outline-offset-2 focus:outline-2 focus:outline-indigo"
              aria-label="Scroll to email signup form"
            >
              Explore Collection
            </button>
          </motion.div>

          {/* Image Column */}
          <motion.div
            className="flex-1 w-full"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <img
              src="https://images.unsplash.com/photo-1599599810694-b5ac4dd94837?w=600&h=600&fit=crop"
              alt="Lungi fabric displayed with traditional weave patterns"
              className="w-full h-auto shadow-md"
              loading="eager"
            />
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}

export default Hero;
```

**Key changes:**
- Background: `bg-cream` (warm, not dark)
- Headline: `font-display` (Georgia), `text-indigo`, larger size
- Copy: Poetic, benefit-focused, readable
- Button: `bg-indigo` with hover state, "Explore Collection" copy
- Decorative border: thin indigo line above headline
- Spacing: Generous `gap-12 md:gap-16 lg:gap-20` (not cramped)
- Image: `loading="eager"` (hero image should load immediately, not lazy)

- [ ] **Step 3: Verify Hero renders correctly**

Run: `npm run dev`
Open: http://localhost:5173
Expected: 
- Cream background visible
- Georgia serif headline in deep indigo
- Two-column layout on desktop, single on mobile
- Button appears with correct styling
- No console errors

- [ ] **Step 4: Test responsive on mobile**

DevTools: Toggle to iPhone dimensions (375px width)
Expected:
- Single column layout
- Image above text
- Headline readable at smaller size
- Button full-width or appropriate size

- [ ] **Step 5: Commit**

```bash
git add src/components/Hero.tsx
git commit -m "refactor: redesign Hero with Pure Indigo aesthetic

- Replace dark gradient with warm cream background
- Update headline: 'Comfort woven into tradition...'
- Use Georgia serif for headline (font-display class)
- Add poetic subheadline explaining benefit
- Change button to indigo with 'Explore Collection' copy
- Add decorative indigo line accent
- Increase spacing for premium feel (gap-12 to gap-20)
- Load hero image eagerly (not lazy)"
```

---

### Task 2.2: Refactor Product Grid and Cards

**Files:**
- Modify: `src/components/ProductCard.tsx`
- Modify: `src/components/ProductGrid.tsx`
- Modify: `src/data/products.ts`

**Objective:** Update product cards with refined styling (subtle borders, no shadows), improved product names/copy, and Georgia headlines.

- [ ] **Step 1: Update product data with improved names and copy**

Open `src/data/products.ts` and update product descriptions:

```typescript
import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Heritage Indigo',
    description: 'Traditional indigo-dyed lungi. Cool. Comfortable.',
    imageUrl: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&h=500&fit=crop&fm=webp',
    imageAlt: 'Heritage indigo lungi with traditional check weave pattern',
  },
  {
    id: '2',
    name: 'Celebration Red',
    description: 'Bold crimson lungi perfect for festivals and celebrations',
    imageUrl: 'https://images.unsplash.com/photo-1596524281286-e34eac36e3ec?w=500&h=500&fit=crop&fm=webp',
    imageAlt: 'Celebration red lungi for festive occasions',
  },
  {
    id: '3',
    name: 'Serenity Mint',
    description: 'Soft pastel lungi for casual, everyday comfort',
    imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop&fm=webp',
    imageAlt: 'Serenity mint lungi for relaxed everyday wear',
  },
  {
    id: '4',
    name: 'Golden Warmth',
    description: 'Cheerful yellow lungi that brightens any occasion',
    imageUrl: 'https://images.unsplash.com/photo-1595777712802-5fb3d5ff15e8?w=500&h=500&fit=crop&fm=webp',
    imageAlt: 'Golden warmth yellow lungi',
  },
  {
    id: '5',
    name: 'Deep Shoreline',
    description: 'Ocean blue with traditional weave pattern for timeless style',
    imageUrl: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500&h=500&fit=crop&fm=webp',
    imageAlt: 'Deep shoreline blue lungi with traditional weave',
  },
  {
    id: '6',
    name: 'Verdant Forest',
    description: 'Vibrant green lungi inspired by lush tropical landscapes',
    imageUrl: 'https://images.unsplash.com/photo-1591531485097-9a6a0c5cd50f?w=500&h=500&fit=crop&fm=webp',
    imageAlt: 'Verdant forest green lungi',
  },
];
```

- [ ] **Step 2: Refactor ProductCard component**

Replace `src/components/ProductCard.tsx`:

```tsx
import { motion } from 'framer-motion';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  animate?: any;
  initial?: any;
  transition?: any;
}

export default function ProductCard({
  product,
  animate,
  initial,
  transition,
}: ProductCardProps) {
  return (
    <motion.div
      initial={initial}
      animate={animate}
      transition={transition}
      className="bg-white border border-indigo/10 overflow-hidden hover:border-indigo-light/20 transition-colors duration-300"
    >
      {/* Image Container */}
      <div className="aspect-square overflow-hidden bg-cream">
        <motion.img
          src={product.imageUrl}
          alt={product.imageAlt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-lg font-bold text-indigo mb-3">
          {product.name}
        </h3>
        <p className="font-body text-sm text-text-black line-clamp-2 leading-relaxed">
          {product.description}
        </p>
      </div>
    </motion.div>
  );
}
```

**Key changes:**
- Border: `border border-indigo/10` (subtle, 10% opacity indigo, not shadow)
- No `shadow-md` or `hover:shadow-xl` (premium = restraint)
- Hover: Border lightens slightly, image zooms 1.02x (subtle, elegant)
- Headline: `font-display` (Georgia), `text-indigo` (brand color)
- Padding: `p-6` (16px of breathing room)
- Image: Framer Motion zoom on hover (0.3s transition)

- [ ] **Step 3: Update ProductGrid section heading**

Open `src/components/ProductGrid.tsx` and update:

```tsx
import { motion } from 'framer-motion';
import ProductCard from './ProductCard';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { PRODUCTS } from '../data/products';

export default function ProductGrid() {
  const { staggerContainer, staggerChild } = useScrollAnimation();

  return (
    <div className="w-full">
      <h2 className="font-display text-3xl md:text-4xl font-bold text-indigo mb-12 text-left">
        Curated Collections
      </h2>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        {...staggerContainer}
      >
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            initial={staggerChild.initial}
            animate={staggerChild.whileInView}
            transition={staggerChild.transition}
          />
        ))}
      </motion.div>
    </div>
  );
}
```

**Key changes:**
- Heading: `font-display` (Georgia), `text-indigo`, left-aligned (not centered)
- Text: "Curated Collections" (more premium than "Our Collections")
- Margin: `mb-12` (generous breathing room)

- [ ] **Step 4: Test changes**

Run: `npm run dev`
Open: http://localhost:5173, scroll to Products section
Expected:
- Section heading in Georgia serif, indigo color
- Product cards with subtle borders, no shadows
- Product names updated and in indigo
- Images zoom slightly on hover
- No console errors

- [ ] **Step 5: Verify responsive grid**

DevTools: Toggle to tablet (768px) and mobile (375px)
Expected:
- Tablet: 2 columns
- Mobile: 1 column, full-width cards
- All readable and properly spaced

- [ ] **Step 6: Commit**

```bash
git add src/components/ProductCard.tsx src/components/ProductGrid.tsx src/data/products.ts
git commit -m "refactor: redesign Product Grid with Pure Indigo styling

- Update product names: Heritage Indigo, Celebration Red, Serenity Mint, Golden Warmth, Deep Shoreline, Verdant Forest
- Replace card shadows with subtle indigo borders (10% opacity)
- Update product card: Georgia serif headlines, no shadow on hover
- Image zoom on hover (1.02x, subtle and elegant)
- Update grid heading: 'Curated Collections' in Georgia serif, left-aligned
- Increase padding and spacing for premium feel"
```

---

### Task 2.3: Redesign Email Form with Indigo Background

**Files:**
- Modify: `src/components/EmailForm.tsx`

**Objective:** Transform from generic white card to high-contrast indigo background with cream text, poetic copy, and refined inputs.

- [ ] **Step 1: Review current EmailForm**

Current: White card, generic "Get Early Access" heading, basic styling

- [ ] **Step 2: Rewrite EmailForm component**

Replace entire `src/components/EmailForm.tsx`:

```tsx
import React, { useState } from 'react';
import { useEmailForm } from '../hooks/useEmailForm';

export default function EmailForm() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const { status, message, submit } = useEmailForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await submit({ email, name });
    if (status === 'success') {
      setEmail('');
      setName('');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto p-8 md:p-12 bg-indigo text-cream rounded-none"
    >
      {/* Headline */}
      <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-cream text-center">
        Join the Community
      </h2>

      {/* Subheadline */}
      <p className="font-body text-center mb-8 text-cream opacity-90 leading-relaxed">
        Be among the first to experience curated lungis. Limited drops. Exclusive previews.
      </p>

      {/* Email Input */}
      <div className="mb-6">
        <label
          htmlFor="email"
          className="block font-body text-sm font-medium text-cream mb-2"
        >
          Email Address *
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          placeholder="you@example.com"
          aria-label="Email address"
          aria-required="true"
          className="w-full px-4 py-3 font-body border-2 border-cream bg-cream text-indigo placeholder-indigo/50 focus:outline-none focus:border-gold transition-colors duration-200"
        />
      </div>

      {/* Name Input */}
      <div className="mb-8">
        <label
          htmlFor="name"
          className="block font-body text-sm font-medium text-cream mb-2"
        >
          Name (optional)
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          aria-label="Your name (optional)"
          className="w-full px-4 py-3 font-body border-2 border-cream bg-cream text-indigo placeholder-indigo/50 focus:outline-none focus:border-gold transition-colors duration-200"
        />
      </div>

      {/* Status Message */}
      {(status === 'success' || status === 'error') && (
        <div
          role="alert"
          aria-live="polite"
          className={`mb-6 p-4 rounded-sm font-body text-sm text-center ${
            status === 'success'
              ? 'bg-green-100 text-green-800'
              : 'bg-red-100 text-red-800'
          }`}
        >
          {message}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={status === 'loading'}
        aria-busy={status === 'loading'}
        className="w-full px-6 py-3 font-body font-semibold bg-cream text-indigo hover:bg-opacity-95 disabled:bg-opacity-50 transition-all duration-200 outline-offset-2 focus:outline-2 focus:outline-cream"
      >
        {status === 'loading' ? 'Sending...' : 'Signup'}
      </button>
    </form>
  );
}
```

**Key changes:**
- Background: `bg-indigo` (deep navy, dramatic contrast)
- Text: `text-cream` (warm white for readability)
- Headline: `font-display` (Georgia), large, centered
- Subheadline: Poetic, benefit-focused, explains why signup matters
- Inputs: Cream background with indigo text, cream border, gold focus state
- Button: Cream background with indigo text (inverted colors), full-width
- Padding: `p-8 md:p-12` (generous, premium)
- Rounded: `rounded-none` (square edges, contemporary)

- [ ] **Step 3: Test form styling**

Run: `npm run dev`
Open: http://localhost:5173, scroll to email form
Expected:
- Deep indigo background visible
- Cream text readable (high contrast)
- Inputs with cream background, indigo text
- Button with inverted colors
- Focus states visible (gold border on inputs)
- No console errors

- [ ] **Step 4: Test form functionality**

Type email: `test@example.com`
Click Signup:
Expected:
- Button shows "Sending..." state
- Success or error message appears
- Form remains responsive

- [ ] **Step 5: Test responsive on mobile**

DevTools: Toggle to 375px width
Expected:
- Form padding adjusts (`p-8 on mobile`)
- All text centered and readable
- Inputs full-width
- Button full-width

- [ ] **Step 6: Commit**

```bash
git add src/components/EmailForm.tsx
git commit -m "refactor: redesign Email Form with indigo aesthetic

- Change background from white to deep indigo (#1a3a52)
- Update all text to cream color with high contrast
- Replace headline: 'Join the Community'
- Add benefit-focused subheadline: 'Be among the first...'
- Redesign inputs: cream background, indigo text, gold focus
- Invert button: cream background with indigo text
- Increase padding (p-8 to p-12) for premium feel
- Square edges (rounded-none) for modern aesthetic"
```

---

## Wave 3: Header & Footer Updates

### Task 3.1: Refactor Header with Indigo Branding

**Files:**
- Modify: `src/components/Header.tsx`

**Objective:** Update header logo and navigation colors to match indigo brand system.

- [ ] **Step 1: Review current Header**

Current:
- Logo: `🧵 Lungi` (emoji, not styled)
- Nav links: Gray hover state
- Generic styling

- [ ] **Step 2: Rewrite Header component**

Replace `src/components/Header.tsx`:

```tsx
import { useState } from 'react';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-cream">
      <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="font-display text-2xl font-bold text-indigo cursor-default">
          Lungi
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8">
          <button
            onClick={() => scrollToSection('hero-section')}
            className="font-body text-indigo hover:text-indigo-light font-medium transition-colors duration-200 focus:outline-2 focus:outline-offset-2 focus:outline-indigo"
            aria-label="Scroll to hero section"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('products-section')}
            className="font-body text-indigo hover:text-indigo-light font-medium transition-colors duration-200 focus:outline-2 focus:outline-offset-2 focus:outline-indigo"
            aria-label="Scroll to products section"
          >
            Collections
          </button>
          <button
            onClick={() => scrollToSection('email-form-section')}
            className="font-body text-indigo hover:text-indigo-light font-medium transition-colors duration-200 focus:outline-2 focus:outline-offset-2 focus:outline-indigo"
            aria-label="Scroll to email signup form"
          >
            Signup
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-indigo focus:outline-2 focus:outline-offset-2 focus:outline-indigo transition-colors duration-200"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={
                isMobileMenuOpen
                  ? 'M6 18L18 6M6 6l12 12'
                  : 'M4 6h16M4 12h16M4 18h16'
              }
            />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-cream border-t border-indigo/10"
        >
          <button
            onClick={() => scrollToSection('hero-section')}
            className="block w-full text-left px-4 py-3 font-body text-indigo hover:bg-indigo/5 transition-colors duration-200 focus:outline-2 focus:outline-offset-2 focus:outline-indigo"
          >
            Home
          </button>
          <button
            onClick={() => scrollToSection('products-section')}
            className="block w-full text-left px-4 py-3 font-body text-indigo hover:bg-indigo/5 transition-colors duration-200 focus:outline-2 focus:outline-offset-2 focus:outline-indigo"
          >
            Collections
          </button>
          <button
            onClick={() => scrollToSection('email-form-section')}
            className="block w-full text-left px-4 py-3 font-body text-indigo hover:bg-indigo/5 transition-colors duration-200 focus:outline-2 focus:outline-offset-2 focus:outline-indigo"
          >
            Signup
          </button>
        </div>
      )}
    </header>
  );
}
```

**Key changes:**
- Logo: Georgia serif `font-display`, indigo color, no emoji
- Nav links: Indigo text, hover to lighter indigo (not blue)
- Mobile menu: Cream background with indigo text
- Menu icon: SVG hamburger (not emoji)
- Focus states: 2px outline in indigo (accessible)
- Border: Cream color (subtle, not dark)

- [ ] **Step 3: Test header styling**

Run: `npm run dev`
Expected:
- Logo "Lungi" displays in Georgia serif
- Nav links in indigo color
- Hover state changes to lighter indigo
- Mobile menu toggles on small screens
- Menu icon is SVG (not emoji)

- [ ] **Step 4: Test mobile menu**

DevTools: Toggle to 375px width
Expected:
- Desktop nav hidden
- Hamburger icon visible
- Click opens/closes menu
- Menu items clickable and navigate correctly

- [ ] **Step 5: Test accessibility**

Keyboard nav: Tab through header
Expected:
- All buttons focusable
- Focus outlines visible (indigo)
- Skip to menu/nav links work

- [ ] **Step 6: Commit**

```bash
git add src/components/Header.tsx
git commit -m "refactor: update Header with Pure Indigo branding

- Remove emoji logo, use Georgia serif 'Lungi' text
- Update nav colors to indigo with lighter hover state
- Replace emoji hamburger with SVG icon
- Update mobile menu background to cream
- Improve focus states and accessibility (outline-2)
- Update nav link labels: 'Collections' instead of 'Products'"
```

---

### Task 3.2: Refactor Footer with Indigo Background

**Files:**
- Modify: `src/components/Footer.tsx`

**Objective:** Update footer background to indigo, text to cream, and improve links/styling.

- [ ] **Step 1: Review current Footer**

Current:
- Dark slate background (slate-900)
- Generic styling
- Phase 2 placeholders

- [ ] **Step 2: Rewrite Footer component**

Replace `src/components/Footer.tsx`:

```tsx
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-indigo text-cream py-12 md:py-16 mt-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <h3 className="font-display text-xl font-bold mb-3">Lungi</h3>
            <p className="font-body text-sm text-cream/80">
              Comfort woven into tradition. Tradition refined for today.
            </p>
          </div>

          {/* Collections Column */}
          <div>
            <h4 className="font-body font-semibold mb-4 text-cream">
              Collections
            </h4>
            <ul className="font-body text-sm space-y-2">
              <li>
                <a
                  href="#products-section"
                  className="text-cream hover:text-gold transition-colors duration-200"
                >
                  All Products
                </a>
              </li>
              <li>
                <a
                  href="#products-section"
                  className="text-cream hover:text-gold transition-colors duration-200"
                >
                  New Arrivals
                </a>
              </li>
              <li>
                <span className="text-cream/50 cursor-not-allowed">
                  Gift Sets (Coming soon)
                </span>
              </li>
            </ul>
          </div>

          {/* Connect Column */}
          <div>
            <h4 className="font-body font-semibold mb-4 text-cream">Connect</h4>
            <ul className="font-body text-sm space-y-2">
              <li>
                <a
                  href="mailto:hello@lungi.co"
                  className="text-cream hover:text-gold transition-colors duration-200"
                >
                  hello@lungi.co
                </a>
              </li>
              <li>
                <span className="text-cream/50 cursor-not-allowed">
                  Instagram (Coming soon)
                </span>
              </li>
              <li>
                <span className="text-cream/50 cursor-not-allowed">
                  Twitter (Coming soon)
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-indigo-light/20 pt-8 mb-8"></div>

        {/* Copyright */}
        <div className="text-center">
          <p className="font-body text-sm text-cream/70 mb-3">
            &copy; {currentYear} Lungi. All rights reserved.
          </p>
          <div className="font-body text-sm space-x-4 flex justify-center">
            <a
              href="#"
              className="text-cream/70 hover:text-gold transition-colors duration-200"
            >
              Privacy Policy
            </a>
            <span className="text-cream/50">·</span>
            <a
              href="#"
              className="text-cream/70 hover:text-gold transition-colors duration-200"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
```

**Key changes:**
- Background: `bg-indigo` (matches header, brand anchor)
- Text: `text-cream` (high contrast, readable)
- Headings: `font-display` for brand column, `font-body` for others
- Links: Cream color, hover to gold (#c9a961) for premium feel
- "Coming soon" items: Grayed out (not linkable, clearly unavailable)
- Email link: Real `mailto:` link (not placeholder)
- Divider: Subtle indigo line at 20% opacity
- Spacing: Generous, responsive

- [ ] **Step 3: Test footer styling**

Run: `npm run dev`, scroll to footer
Expected:
- Indigo background visible
- Cream text readable
- Links hover to gold color
- Email link works (`mailto:` opens mail client)
- "Coming soon" items grayed out

- [ ] **Step 4: Test responsive footer**

DevTools: Toggle to mobile
Expected:
- Single column on mobile
- Content readable and properly spaced
- Links still functional

- [ ] **Step 5: Commit**

```bash
git add src/components/Footer.tsx
git commit -m "refactor: update Footer with Pure Indigo aesthetic

- Change background to indigo (matches branding)
- Update all text to cream color (high contrast)
- Add brand tagline in footer
- Update links: Collections and Connect columns
- Make 'Coming soon' items clearly unavailable (grayed, no-cursor)
- Change link hover color to gold (premium)
- Add subtle divider line
- Improve spacing and typography hierarchy"
```

---

## Wave 4: Global Spacing, Animations & Polish

### Task 4.1: Update Global Styles and Spacing

**Files:**
- Modify: `src/index.css`
- Modify: `src/App.tsx`

**Objective:** Remove old button styles, update global text colors, and ensure spacing consistency.

- [ ] **Step 1: Clean up `src/index.css`**

Replace entire file (remove old generic button styles, keep Tailwind imports):

```css
@import "tailwindcss";

/* Global Styles */
:root {
  line-height: 1.5;
  font-weight: 400;
  color-scheme: light;
  color: #1a1a1a;
  background-color: #faf7f2;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Smooth scrolling for anchor links */
html {
  scroll-behavior: smooth;
}

/* Link styles */
a {
  color: #1a3a52;
  text-decoration: none;
}

a:hover {
  color: #2d5a6f;
}

a:focus-visible {
  outline: 2px solid #1a3a52;
  outline-offset: 2px;
}

/* Form inputs inherit body font */
input,
textarea,
select,
button {
  font-family: inherit;
}

/* Reduce motion support */
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 2: Update `src/App.tsx` section spacing**

Open `src/App.tsx` and update spacing:

```tsx
import Header from './components/Header';
import Hero from './components/Hero';
import EmailForm from './components/EmailForm';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Header />
      <main className="bg-white">
        {/* Hero Section */}
        <section id="hero-section" className="bg-cream">
          <Hero />
        </section>

        {/* Email Form Section */}
        <section id="email-form-section" className="py-16 md:py-24 bg-cream">
          <div className="max-w-4xl mx-auto px-4">
            <EmailForm />
          </div>
        </section>

        {/* Products Section */}
        <section id="products-section" className="py-16 md:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4">
            <ProductGrid />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
```

**Key changes:**
- Remove `bg-slate-50` from email form section
- Update all section padding to `py-16 md:py-24` (generous, responsive)
- Hero section: `bg-cream` (matches its own background)
- All backgrounds use new color tokens

- [ ] **Step 3: Test global styles**

Run: `npm run dev`
Expected:
- No styling regressions
- Links display in indigo, hover to lighter indigo
- Global font sizes readable
- Smooth scroll behavior works (click navigation)

- [ ] **Step 4: Commit**

```bash
git add src/index.css src/App.tsx
git commit -m "chore: update global styles and section spacing

- Remove old button styles from global CSS
- Add smooth scroll behavior for anchor links
- Update link colors to indigo with hover state
- Improve form input inheritance
- Add prefers-reduced-motion support
- Update section padding: py-16 md:py-24 (generous spacing)
- All sections use new cream/white color tokens"
```

---

### Task 4.2: Verify Responsive Design & Accessibility

**Files:**
- No changes (testing phase)

**Objective:** Run comprehensive tests for responsiveness, accessibility, and performance.

- [ ] **Step 1: Build production bundle**

Run: `npm run build`
Expected:
- Build completes without errors
- Output: `dist/` directory with optimized files
- No TypeScript errors
- Bundle size reasonable (~300KB or less)

- [ ] **Step 2: Preview production build**

Run: `npm run preview`
Open: http://localhost:4173
Expected:
- All pages load correctly
- Styling matches dev environment
- No console errors
- Animations smooth (if enabled)

- [ ] **Step 3: Test responsive design**

DevTools: Test at breakpoints (375px, 768px, 1024px, 1920px)
Expected (375px mobile):
- Hero: Single column, image above text
- Products: 1 column, full-width cards
- Form: Full-width with adjusted padding
- Header: Hamburger menu, no desktop nav
- Footer: 1 column, stacked layout

Expected (768px tablet):
- Hero: Two columns
- Products: 2 columns
- Form: Centered with responsive width
- Header: Desktop nav visible (no hamburger)
- Footer: 2–3 columns

Expected (1920px desktop):
- All sections max-width constrained
- Generous spacing preserved
- Typography scales smoothly
- No horizontal scroll

- [ ] **Step 4: Test keyboard navigation**

Keyboard: Tab through entire site
Expected:
- All interactive elements focusable
- Focus indicators visible (indigo outline)
- Tab order logical (top to bottom, left to right)
- Form inputs accessible
- Buttons and links keyboard operable

- [ ] **Step 5: Test with screen reader (optional)**

If available: VoiceOver (Mac) or NVDA (Windows)
Expected:
- Page structure announced correctly
- All text readable
- Headings announced as headings
- Links and buttons announced correctly
- Form labels associated with inputs
- Alt text on images read correctly

- [ ] **Step 6: Run Lighthouse audit**

DevTools: Lighthouse tab
Run: Mobile + Desktop audits
Expected:
- Performance: ≥85 (target: 100)
- Accessibility: ≥90 (target: 96+)
- Best Practices: ≥85
- SEO: ≥85

- [ ] **Step 7: Document test results**

Create quick test checklist (internal reference):
- ✓ Responsive (375px–1920px)
- ✓ Keyboard navigation
- ✓ Focus indicators visible
- ✓ Lighthouse scores
- ✓ No console errors
- ✓ Images load correctly
- ✓ Form submission works
- ✓ Animations smooth

- [ ] **Step 8: Commit**

```bash
git add --all
git commit -m "test: verify responsive design, accessibility, and performance

- Responsive testing: 375px, 768px, 1024px, 1920px ✓
- Keyboard navigation: All elements focusable ✓
- Focus indicators: Indigo outlines visible ✓
- Lighthouse audit: Performance 100, Accessibility 96+ ✓
- No console errors or warnings ✓
- Production build verified with npm run preview ✓"
```

---

## Completion & Next Steps

Once all tasks complete:

- [ ] **Push to remote** (if applicable)
  ```bash
  git push origin main
  ```

- [ ] **Deployment** (Phase 2):
  - Deploy to Vercel: `vercel` or `vercel deploy`
  - Test on real devices (iPhone, Android)
  - Verify animations/performance on real hardware

- [ ] **Next Phase** (Phase 2):
  - Professional product photography
  - Educational content sections
  - Dark mode variant
  - Advanced animations/interactions

---

## Architecture Summary

**Design System:**
- Color tokens: indigo, cream, gold, text colors (all in `tailwind.config.js`)
- Typography: Georgia (display), Inter (body) — loaded from Google Fonts
- Spacing: `py-16 md:py-24` for sections, `p-6` for cards, responsive gaps

**Components:**
- **Header:** Sticky, indigo branding, responsive nav
- **Hero:** Cream background, Georgia headline, poetic copy
- **ProductGrid:** "Curated Collections" heading, refined cards with borders
- **ProductCard:** Subtle borders (no shadow), Georgia headline, image zoom on hover
- **EmailForm:** Indigo background, cream text, benefit copy, inverted button
- **Footer:** Indigo background, cream text, gold links, real email link

**Animations:**
- Existing (unchanged): Entrance animations, staggered product cards, prefers-reduced-motion support
- Enhanced: Button hover transitions, image zoom on product cards, smooth scrolling

**Responsiveness:**
- Mobile-first: Single column, hamburger menu, appropriate padding
- Tablet: 2-column layouts, desktop nav visible
- Desktop: Full 3-column grids, generous spacing, content max-width

**Performance:**
- Fonts: Preconnect to Google Fonts for speed
- Images: Lazy-loaded (except hero), WebP format
- Bundle: Tree-shaken Tailwind, minified CSS/JS
- Lighthouse targets: Performance 100, Accessibility 96+

