# Architecture: React Landing Page with Framer Motion

**Domain:** Single-page landing site (SPA)  
**Researched:** March 12, 2026  
**Pattern:** Component-driven with animation-first design  

---

## Recommended Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────┐
│                     HTML / Browser                       │
├─────────────────────────────────────────────────────────┤
│                      React App (SPA)                     │
│  ┌──────────────┬──────────────┬──────────────────────┐ │
│  │  Page/Layout │  Components  │  Hooks & Context     │ │
│  │  (root.tsx)  │  (reusable)  │  (state, animations) │ │
│  └──────────────┴──────────────┴──────────────────────┘ │
│  ┌──────────────────────────────────────────────────────┐ │
│  │            Animation Layer (Framer Motion)           │ │
│  │  - Scroll triggers                                   │ │
│  │  - Gesture handlers (hover, drag)                    │ │
│  │  - Transition orchestration (variants, stagger)      │ │
│  └──────────────────────────────────────────────────────┘ │
│  ┌──────────────────────────────────────────────────────┐ │
│  │                  Styling (Tailwind)                  │ │
│  │  - Responsive grid                                   │ │
│  │  - Utility classes + custom theme                    │ │
│  │  - Dark mode support (optional)                      │ │
│  └──────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────┤
│          Third-Party Services (External)                 │
│  ┌──────────────┬──────────────────────────────────────┐ │
│  │   EmailJS    │          Vercel Analytics            │ │
│  │(form sender) │          (optional)                   │ │
│  └──────────────┴──────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

### Directory Structure

```
lungi-landing/
├── src/
│   ├── App.tsx                    # Root component
│   ├── index.css                  # Tailwind directives
│   ├── main.tsx                   # Entry point
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx        # Navigation bar + logo
│   │   │   ├── Footer.tsx        # Contact, social, legal
│   │   │   └── ScrollToTop.tsx   # Scroll button
│   │   │
│   │   ├── sections/
│   │   │   ├── Hero.tsx          # Hero section (title, CTA, bg video)
│   │   │   ├── ProductShowcase.tsx # Grid of lungi styles
│   │   │   ├── WhatIsLungi.tsx   # Educational explainer
│   │   │   ├── BrandStory.tsx    # Founder story + mission
│   │   │   ├── EmailCapture.tsx  # Waitlist signup form
│   │   │   └── CallToAction.tsx  # Final CTA before footer
│   │   │
│   │   └── common/
│   │       ├── Button.tsx        # Reusable button component
│   │       ├── Card.tsx          # Product card component
│   │       ├── Input.tsx         # Form input component
│   │       ├── Toast.tsx         # Success/error notifications
│   │       └── Loader.tsx        # Loading spinner
│   │
│   ├── hooks/
│   │   ├── useScrollAnimation.ts # Custom hook for scroll triggers
│   │   ├── useInView.ts          # Detect when element enters viewport
│   │   └── useFormSubmit.ts      # EmailJS integration
│   │
│   ├── types/
│   │   ├── product.ts            # Product type definitions
│   │   └── form.ts               # Form submission types
│   │
│   ├── config/
│   │   ├── products.ts           # Hardcoded product data (lungis)
│   │   ├── emailjs.ts            # EmailJS service IDs
│   │   └── animation.ts          # Shared animation variants
│   │
│   └── utils/
│       ├── cn.ts                 # Tailwind classname merger
│       ├── validate.ts           # Form validation rules
│       └── analytics.ts          # Analytics event tracking
│
├── public/
│   ├── og-image.png             # Open Graph image
│   ├── lungi-hero.webp          # Hero background
│   └── products/
│       ├── lungi-1.webp
│       ├── lungi-2.webp
│       └── ...
│
├── vite.config.ts               # Vite configuration
├── tailwind.config.ts           # Tailwind theme config
├── tsconfig.json                # TypeScript config
├── .env.example                 # Environment variables template
└── package.json                 # Dependencies

```

---

## Component Boundaries

### Layer 1: Page/Layout Components

| Component | Responsibility | Communicates With |
|-----------|---|---|
| **App.tsx** | Root component; renders HelmetProvider + main layout; manages page-level state | All child sections |
| **Header** | Logo + navigation (sticky on scroll); mobile menu toggle | Tailwind responsive classes; Framer Motion for sticky animation |
| **Footer** | Contact email, social links, copyright, privacy policy | Plain HTML; links to external pages |

### Layer 2: Section Components (Page Content)

| Component | Responsibility | Communicates With |
|-----------|---|---|
| **Hero** | Large hero image/video + headline + subheading + primary CTA button | Framer Motion (entrance animation); optional video player |
| **ProductShowcase** | Grid of 4–6 lungi products with hover effects; images + color/name | Tailwind grid; Framer Motion hover/stagger animations; product data from config |
| **WhatIsLungi** | Educational content explaining what a lungi is + history + versatility | Framer Motion scroll triggers; text animation; optional carousel for images |
| **BrandStory** | Founder story + mission statement + why lungis matter now | Framer Motion fade-in on scroll; Tailwind text layout |
| **EmailCapture** | Email signup form (email + optional name); success/error states | react-hook-form validation; EmailJS API; Toast notifications |
| **CallToAction** | Final CTA section before footer (e.g., "Ready to join?") | Link to EmailCapture form or scroll anchor |

### Layer 3: Reusable Common Components

| Component | Responsibility | Use Cases |
|-----------|---|---|
| **Button** | Clickable button with variants (primary, secondary, outline) | Hero CTA, form submit, navigation |
| **Card** | Product card container with image, title, price, "Learn More" link | ProductShowcase grid; testimonials (future) |
| **Input** | Form text input with label, error state, validation feedback | EmailCapture form |
| **Toast** | Toast notification for form success/error | After email submission |
| **Loader** | Loading spinner for async operations | EmailJS submission pending state |

---

## Data Flow

### Single-Page Application (SPA) Pattern

```
User Interaction
    ↓
React Event Handler
    ↓
Hook (useFormSubmit, useScrollAnimation)
    ↓
State Update / Side Effect (API call, animation)
    ↓
Component Re-render
    ↓
Framer Motion Animation (if triggered)
    ↓
DOM Update
    ↓
Browser Paints UI
```

### Example: Email Form Submission

```typescript
// EmailCapture.tsx
import { useForm } from 'react-hook-form';
import { useFormSubmit } from '../hooks/useFormSubmit';

export function EmailCapture() {
  const { register, handleSubmit, watch, reset } = useForm({
    defaultValues: { email: '', name: '' }
  });
  
  const { submit, isLoading, isSuccess } = useFormSubmit();

  const onSubmit = async (data) => {
    await submit(data);
    reset();
    // Toast notification triggered in hook
  };

  return (
    <motion.form onSubmit={handleSubmit(onSubmit)}>
      {/* Input fields */}
      <button disabled={isLoading}>{isLoading ? 'Joining...' : 'Join Waitlist'}</button>
      {isSuccess && <Toast message="Awesome! Check your email." />}
    </motion.form>
  );
}
```

**Data Flow:**
1. User types email → `register('email')` captures value
2. User clicks "Join Waitlist" → `onSubmit()` triggered
3. `useFormSubmit()` hook calls EmailJS API
4. EmailJS returns success/error → state updates
5. Component re-renders with success message
6. Toast notification animated in with Framer Motion

---

## Animation Architecture

### Scroll Triggers Pattern

Using Framer Motion's `whileInView` to animate sections as they scroll into view:

```typescript
// useScrollAnimation.ts
import { useInView } from 'react-intersection-observer';

export function useScrollAnimation() {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true, // Animate once
  });
  
  return { ref, inView };
}

// Component usage
function Section() {
  const { ref, inView } = useScrollAnimation();
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
    >
      Content
    </motion.div>
  );
}
```

### Variants for Orchestration

Centralized animation definitions in `config/animation.ts`:

```typescript
// animation.ts
export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

export const staggerItem = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 }
};

// Component usage
function ProductShowcase() {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
    >
      {products.map((product) => (
        <motion.div key={product.id} variants={staggerItem}>
          <ProductCard {...product} />
        </motion.div>
      ))}
    </motion.div>
  );
}
```

---

## State Management

**No Redux / Zustand needed.** Landing page is simple enough for:

1. **React hooks + Context API** (for theme, form state)
2. **Component-local state** (for UI toggles, form values)
3. **Third-party service hooks** (EmailJS, analytics)

### Example: Form State with useForm

```typescript
// EmailCapture.tsx
const { register, handleSubmit, formState: { errors }, reset } = useForm({
  defaultValues: { email: '', name: '' },
  mode: 'onBlur' // Validate on blur
});
```

**No global state needed** because:
- Email form is isolated to EmailCapture component
- Product data is static (config/products.ts)
- Analytics are fire-and-forget (no state)
- Animations are component-local (Framer Motion)

---

## Styling Strategy

### Tailwind CSS with Custom Configuration

**tailwind.config.ts:**
```typescript
export default {
  theme: {
    extend: {
      colors: {
        lungi: {
          primary: '#FF6B35',   // Brand orange
          dark: '#1A1A1A',      // Dark text
          accent: '#FFD60A',    // Accent yellow
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
      }
    }
  }
}
```

**Utility-First Approach:**
- No CSS files beyond `index.css` (Tailwind directives)
- Styles directly in JSX via `className` prop
- Responsive via `md:`, `lg:` prefixes
- Hover states via `hover:` prefix
- Animations via Framer Motion (not Tailwind animations)

---

## Performance Patterns

### Code Splitting & Lazy Loading

```typescript
// App.tsx
import { lazy, Suspense } from 'react';

const Hero = lazy(() => import('./components/sections/Hero'));
const ProductShowcase = lazy(() => import('./components/sections/ProductShowcase'));
const EmailCapture = lazy(() => import('./components/sections/EmailCapture'));

export function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Hero />
      <ProductShowcase />
      <EmailCapture />
    </Suspense>
  );
}
```

**Why:** Reduces initial JS bundle; later sections load only when needed.

### Image Optimization

```typescript
// ProductCard.tsx
export function ProductCard({ image, alt }) {
  return (
    <picture>
      <source srcSet={image.avif} type="image/avif" />
      <source srcSet={image.webp} type="image/webp" />
      <img src={image.png} alt={alt} loading="lazy" />
    </picture>
  );
}
```

**Why:** WebP/AVIF are 30–40% smaller than PNG; lazy loading prevents unnecessary downloads.

### Will-Change for Animations

```typescript
// Expensive animations
<motion.div
  animate={{ scale: 1.05 }}
  style={{ willChange: 'transform' }} // Hint to browser
>
  Animated element
</motion.div>
```

**Why:** Tells browser to prepare GPU acceleration for smooth 60fps animations.

---

## Patterns to Follow

### Pattern 1: Section Component with Scroll Animation

```typescript
// sections/SectionTemplate.tsx
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { fadeInUp } from '../config/animation';

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

export function Section({ title, children }: SectionProps) {
  const { ref, inView } = useInView({
    threshold: 0.2,
    triggerOnce: true,
  });

  return (
    <section ref={ref} className="py-20 px-4">
      <motion.h2
        variants={fadeInUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="text-4xl font-bold mb-12 text-center"
      >
        {title}
      </motion.h2>
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        {children}
      </motion.div>
    </section>
  );
}
```

**When to Use:** Every section in the landing page.

### Pattern 2: Hover Card with Framer Motion

```typescript
export function ProductCard({ product }) {
  return (
    <motion.div
      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-lg overflow-hidden cursor-pointer"
    >
      <img src={product.image} alt={product.name} />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        <p className="text-gray-600">{product.description}</p>
      </div>
    </motion.div>
  );
}
```

**When to Use:** Interactive elements (cards, buttons, links).

### Pattern 3: Form with Validation

```typescript
export function EmailForm() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { email: '' }
  });

  const onSubmit = async (data) => {
    // API call
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register('email', {
          required: 'Email is required',
          pattern: {
            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
            message: 'Invalid email'
          }
        })}
        disabled={isSubmitting}
      />
      {errors.email && <span className="text-red-500">{errors.email.message}</span>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit'}
      </button>
    </form>
  );
}
```

**When to Use:** Email capture form in EmailCapture component.

---

## Anti-Patterns to Avoid

### Anti-Pattern 1: Animations on Critical Path

**❌ Bad:**
```typescript
function Page() {
  // Visitor can't see content until animation finishes
  const [showContent, setShowContent] = useState(false);
  
  useEffect(() => {
    setTimeout(() => setShowContent(true), 3000); // 3 second delay!
  }, []);
  
  return showContent && <Content />;
}
```

**✅ Good:**
```typescript
function Page() {
  // Content shows immediately, animations are bonus
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <Content />
    </motion.div>
  );
}
```

**Why:** Users should always see content fast; animations enhance, don't block.

### Anti-Pattern 2: Too Many State Variables

**❌ Bad:**
```typescript
const [isLoading, setIsLoading] = useState(false);
const [isSuccess, setIsSuccess] = useState(false);
const [isError, setIsError] = useState(false);
const [errorMessage, setErrorMessage] = useState('');
// Manage each state manually
```

**✅ Good:**
```typescript
const { isLoading, isSuccess, isError, errorMessage } = useFormSubmit();
// Encapsulated in custom hook
```

**Why:** Custom hooks prevent state management mess; easier to test.

### Anti-Pattern 3: Inline Variant Objects

**❌ Bad:**
```typescript
// Scattered throughout components
<motion.div variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}>
  Content
</motion.div>
```

**✅ Good:**
```typescript
// Centralized in config/animation.ts
import { fadeInUp } from '../config/animation';

<motion.div variants={fadeInUp}>
  Content
</motion.div>
```

**Why:** DRY principle; easier to maintain consistent animations; single source of truth.

### Anti-Pattern 4: Unoptimized Images

**❌ Bad:**
```typescript
<img src="/hero-5MB.png" alt="Hero" /> // 5MB PNG!
```

**✅ Good:**
```typescript
<picture>
  <source srcSet="/hero.avif" type="image/avif" />
  <source srcSet="/hero.webp" type="image/webp" />
  <img src="/hero.png" alt="Hero" loading="lazy" />
</picture>
```

**Why:** Modern formats are 30–40% smaller; lazy loading prevents unnecessary downloads.

---

## Testing Strategy (Optional for MVP)

For a landing page, focus on:

1. **Visual regression testing** (Chromatic, Percy) — catch animation breaks
2. **Accessibility testing** (axe DevTools) — WCAG AA compliance
3. **Performance testing** (Lighthouse) — target ≥90 score
4. **Form validation** (unit tests for react-hook-form logic)

No need for E2E tests (landing page is simple), but consider later if adding checkout.

---

## Deployment & CI/CD

### Vercel (Recommended)

**Why:** Optimized for React/Next.js/Vite; instant deploys; preview URLs for PRs.

**Setup:**
1. Push code to GitHub
2. Connect Vercel to repo
3. Auto-deploys on push
4. Preview URLs on PR opens

**Environment Variables:**
```
.env.local (local dev)
.env.example (committed to repo, no secrets)
.env.production (set in Vercel dashboard)
```

**Vercel Config (vercel.json):**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=3600" }
      ]
    }
  ]
}
```

---

## Sources

- **Framer Motion Patterns:** https://www.framer.com/motion/examples/
- **React Hooks Best Practices:** https://react.dev/reference/react
- **Tailwind Architecture:** https://tailwindcss.com/docs
- **Web Performance:** https://web.dev/performance/
- **Accessibility:** https://www.w3.org/WAI/WCAG21/quickref/
