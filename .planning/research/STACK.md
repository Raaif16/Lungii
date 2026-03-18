# Stack: React Landing Page with Framer Motion

**Project:** Indian Lungis Landing Page  
**Date:** March 12, 2026  
**Version:** 1.0  

---

## Overview

This stack prioritizes **developer velocity**, **performance**, and **smooth animations**. For a landing page MVP with Framer Motion animations, we emphasize minimal dependencies, fast builds, and production-ready tooling.

---

## Frontend Framework

### React 18.x → 19.x (Current: 18.x + 19 compatibility)

| Aspect | Rationale |
|--------|-----------|
| **Why** | Framer Motion requires React; largest animation ecosystem; mature patterns for landing pages |
| **Version** | `^18.3.0` (latest 18) or `^19.0.0` (latest 19) |
| **TypeScript** | Yes — use `"@types/react": "^18.x"` or `^19.x` |
| **Justification** | Non-negotiable project requirement. React 19 adds features like `<form>` actions and better performance, but 18.x is battle-tested. **Recommendation: Start with 18.x, optionally upgrade to 19 if team comfort level is high.** |
| **Confidence** | **HIGH** — React is the required framework per PROJECT.md |

**Installation:**
```bash
npm create vite@latest -- --template react-ts
# or
npx create-react-app lungi-landing --template cra-template-typescript
```

---

## Animation Library

### Framer Motion 12.x (Latest: 12.36.0)

| Aspect | Rationale |
|--------|-----------|
| **Why** | Purpose-built for React animations; GPU-accelerated; production-ready; 28M+ weekly downloads |
| **Version** | `^12.36.0` (released March 9, 2026 — current) |
| **Compatibility** | Works with React 18.x and 19.x; no breaking changes expected in minor versions |
| **Bundle Size** | ~25–30kB gzipped (tree-shakeable) |
| **Key Features** | Layout animations, gestures (hover/drag), variants, staggering, spring physics, scroll animations |
| **When to Use** | All animations — hero entrance, scroll effects, hover states, element transitions |
| **When NOT to Use** | Complex physics simulations or 3D transforms beyond CSS (use Three.js instead) |
| **Documentation** | https://www.framer.com/motion/ / https://motion.dev/docs/react |
| **Confidence** | **HIGH** — Framer Motion is the specified requirement; current version verified |

**Installation:**
```bash
npm install framer-motion
# TypeScript types are built-in
```

**Import Pattern:**
```typescript
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* content */}
    </motion.div>
  );
}
```

---

## Build Tool & Dev Server

### Vite 8.x (Latest: 8.0.0)

| Aspect | Rationale |
|--------|-----------|
| **Why** | **Lightning-fast** dev server (instant HMR); optimized production builds; minimal config; built on Rolldown; massive ecosystem |
| **Version** | `^8.0.0` (released early 2026; LTS-friendly) |
| **React Plugin** | `@vitejs/plugin-react` (or `@vitejs/plugin-react-swc` for faster builds) |
| **TypeScript** | Built-in, zero-config |
| **Performance** | Page load <2s, HMR <100ms (critical for iterating on animations) |
| **Alternatives** | Next.js (overkill for landing page, adds complexity), Create React App (slow HMR, less customizable), Astro (different paradigm) |
| **Confidence** | **HIGH** — Vite is the 2025 standard for React SPA projects; 40M+ weekly downloads |

**Installation:**
```bash
# Create new Vite + React project
npm create vite@latest lungi-landing -- --template react-ts

# Install Vite
npm install vite @vitejs/plugin-react
```

**vite.config.ts Sample:**
```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          if (id.includes('node_modules')) return 'vendor';
        },
      },
    },
  },
});
```

---

## Styling

### Tailwind CSS 4.x (Latest: 4.2)

| Aspect | Rationale |
|--------|-----------|
| **Why** | **Utility-first CSS** → faster development; smallest bundle (often <10kB gzipped); perfect for landing pages; pairs well with Framer Motion |
| **Version** | `^4.2` (latest with v4 features like CSS variables for theming) |
| **Why Not** | CSS Modules (verbose), styled-components (adds overhead), plain CSS (error-prone) |
| **PostCSS** | Required; Tailwind handles it automatically with Vite |
| **Configuration** | Minimal — just `tailwind.config.ts` |
| **Dark Mode** | Built-in with `dark:` variant |
| **Custom Theme** | Use CSS variables in `@theme` block (Tailwind v4) |
| **Confidence** | **HIGH** — Tailwind is standard for 2025 React projects |

**Installation:**
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**tailwind.config.ts:**
```typescript
import type { Config } from 'tailwindcss';

export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        lungi: {
          primary: '#FF6B35',    // Vibrant orange for playful brand
          dark: '#1A1A1A',
          accent: '#FFD60A',
        },
      },
      animation: {
        fadeIn: 'fadeIn 1s ease-in-out',
        slideUp: 'slideUp 0.8s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config;
```

**CSS Entry:**
```css
/* src/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## Meta Tags & SEO

### react-helmet-async

| Aspect | Rationale |
|--------|-----------|
| **Why** | Dynamically manage `<head>` meta tags (title, description, OG tags, schema markup) |
| **Version** | `^2.0.5` |
| **Size** | ~3kB gzipped |
| **When to Use** | Setting `<title>`, meta descriptions, Open Graph tags for social sharing, structured data (schema.org) |
| **Alternatives** | React Head (abandoned), manual DOM manipulation (fragile) |
| **Confidence** | **MEDIUM** — Works well; lower priority than animation/styling |

**Installation:**
```bash
npm install react-helmet-async
```

**Usage:**
```typescript
import { Helmet, HelmetProvider } from 'react-helmet-async';

export function App() {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Lungis: Redefining Comfort & Style</title>
        <meta name="description" content="Discover lungis as contemporary fashion for the global style-conscious." />
        <meta property="og:image" content="/og-image.png" />
        <meta name="theme-color" content="#FF6B35" />
      </Helmet>
      {/* Page content */}
    </HelmetProvider>
  );
}
```

---

## Image Optimization

### Vite Native + Modern Formats

| Aspect | Rationale |
|--------|-----------|
| **Strategy** | Vite optimizes images via plugins; use WebP/AVIF with fallbacks |
| **No Additional Library** | Not needed — use standard HTML with `<picture>` element or CSS `background-image` |
| **Lazy Loading** | Use native HTML `loading="lazy"` on `<img>` tags |
| **Best Practice** | Keep hero images <500kB (WebP), compress before deploy |
| **Tools** | ImageOptim, TinyPNG, or CloudFlare Image Optimization on hosting |
| **Confidence** | **HIGH** — Standard 2025 practice |

**Example:**
```html
<picture>
  <source srcSet="/hero.avif" type="image/avif" />
  <source srcSet="/hero.webp" type="image/webp" />
  <img src="/hero.png" alt="Lungi fashion hero" loading="lazy" />
</picture>
```

---

## Form Handling & Email Capture

### React Hook Form + EmailJS (or Resend)

| Technology | Version | Purpose | Why |
|------------|---------|---------|-----|
| **react-hook-form** | `^7.51.0` | Form state & validation | Lightweight, zero dependencies, perfect for landing page forms |
| **EmailJS** | `^3.10.0` | Send emails without backend | Free tier; easy setup; 300 emails/month free |
| **OR Resend** | Client-side SDK | Modern email API | Better DX, reliability; paid tier starts at $20/mo |

**Recommendation:** Start with **EmailJS** (free, simple), upgrade to **Resend** if volume increases.

**Installation:**
```bash
npm install react-hook-form
npm install @emailjs/browser  # for EmailJS
```

**Form Example:**
```typescript
import { useForm } from 'react-hook-form';
import emailjs from '@emailjs/browser';

export function EmailCapture() {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: { email: '' },
  });

  const onSubmit = async (data: { email: string }) => {
    try {
      await emailjs.send('service_id', 'template_id', data, 'public_key');
      reset();
      // Show success toast
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('email', { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ })} />
      <button type="submit">Join the List</button>
    </form>
  );
}
```

---

## Hosting & Deployment

### Vercel (Recommended) or Netlify

| Platform | Recommendation | Why |
|----------|-----------------|-----|
| **Vercel** | ⭐ **PRIMARY** | Optimized for Vite/React; instant deploys; free tier generous; built-in analytics & performance monitoring; preview URLs for PRs |
| **Netlify** | ✅ Secondary | Good alternative; similar free tier; slightly more manual config |
| **GitHub Pages** | ❌ Not ideal | No serverless support; slow builds |

**Vercel Setup:**
```bash
npm install -g vercel
vercel login
vercel deploy
```

**.env Configuration:**
```
VITE_EMAILJS_SERVICE_ID=service_xxx
VITE_EMAILJS_TEMPLATE_ID=template_xxx
VITE_EMAILJS_PUBLIC_KEY=public_xxx
```

**vercel.json:**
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

## Developer Experience Tools

### TypeScript, ESLint, Prettier

| Tool | Version | Purpose |
|------|---------|---------|
| **TypeScript** | `^5.3` | Type safety; catch bugs early |
| **ESLint** | `^8.56` | Linting; catch common mistakes |
| **Prettier** | `^3.1` | Code formatting; consistency |

**Installation:**
```bash
npm install -D typescript @types/react @types/node
npm install -D eslint eslint-plugin-react eslint-plugin-react-hooks
npm install -D prettier
```

**.eslintrc.json:**
```json
{
  "extends": [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended"
  ],
  "parser": "@typescript-eslint/parser",
  "rules": {
    "react/react-in-jsx-scope": "off",
    "react/prop-types": "off"
  }
}
```

---

## Complete Dependencies List

### Core Dependencies
```json
{
  "react": "^18.3.0",
  "react-dom": "^18.3.0",
  "framer-motion": "^12.36.0",
  "react-helmet-async": "^2.0.5",
  "react-hook-form": "^7.51.0",
  "@emailjs/browser": "^3.10.0"
}
```

### Dev Dependencies
```json
{
  "typescript": "^5.3.0",
  "@types/react": "^18.2.0",
  "@types/react-dom": "^18.2.0",
  "vite": "^8.0.0",
  "@vitejs/plugin-react": "^4.2.0",
  "tailwindcss": "^4.2.0",
  "postcss": "^8.4.32",
  "autoprefixer": "^10.4.16",
  "eslint": "^8.56.0",
  "prettier": "^3.1.0"
}
```

### Complete package.json Scripts
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint src --ext .ts,.tsx",
    "format": "prettier --write src/"
  }
}
```

---

## Recommendations Summary

| Decision | Recommendation | Confidence | Rationale |
|----------|---|------------|-----------|
| **Framework** | React 18.x | **HIGH** | Project requirement; mature; largest ecosystem |
| **Animations** | Framer Motion 12.x | **HIGH** | Project requirement; production-ready; 28M+ weekly downloads |
| **Build Tool** | Vite 8.x | **HIGH** | Fast HMR (<100ms); optimized builds; modern standard |
| **Styling** | Tailwind CSS 4.x | **HIGH** | Utility-first; smallest bundle; perfect for landing pages |
| **Hosting** | Vercel | **HIGH** | Optimized for Vite/React; fast deploys; generous free tier |
| **Meta Tags** | react-helmet-async | **MEDIUM** | Lightweight; works well; low priority for MVP |
| **Forms** | react-hook-form + EmailJS | **MEDIUM** | Minimal overhead; EmailJS free tier covers MVP needs |

---

## Anti-Patterns to Avoid

| Pattern | Why Avoid | Instead |
|---------|-----------|---------|
| **Next.js for landing page** | Adds complexity (SSR, API routes); slower HMR | Pure React + Vite (simpler, faster) |
| **CSS-in-JS (styled-components)** | Runtime overhead; larger bundle; slower animations | Tailwind (zero-runtime; static CSS) |
| **Multiple animation libraries** | Bloat; conflicting easing functions; confusion | Stick to Framer Motion (does everything needed) |
| **No TypeScript** | Errors at runtime; harder to refactor; poor DX | Always use TypeScript for production |
| **Unoptimized images** | Slow page load; kills Core Web Vitals | WebP/AVIF; lazy loading; compression |
| **Serverless form backend** | Unnecessary complexity for MVP | EmailJS or Resend (managed services) |

---

## Performance Targets

| Metric | Target | How to Achieve |
|--------|--------|---|
| **Lighthouse Performance Score** | ≥ 90 | Optimize images; code split; lazy load form libraries |
| **First Contentful Paint (FCP)** | < 1.5s | Vite async chunks; preload critical CSS |
| **Cumulative Layout Shift (CLS)** | < 0.1 | Reserve space for images; avoid font swaps |
| **Bundle Size (JS)** | < 150kB (gzipped) | Tree-shake unused Framer Motion; no unnecessary deps |
| **Bundle Size (CSS)** | < 10kB (gzipped) | Tailwind's purge; no redundant styles |

---

## Installation Checklist

```bash
# 1. Create project
npm create vite@latest lungi-landing -- --template react-ts

# 2. Install dependencies
npm install framer-motion react-helmet-async react-hook-form @emailjs/browser
npm install -D tailwindcss postcss autoprefixer eslint prettier

# 3. Setup Tailwind
npx tailwindcss init -p

# 4. Create necessary files
touch src/index.css
# Add Tailwind directives to src/index.css

# 5. Test
npm run dev
```

---

## Sources

- **Framer Motion:** https://www.framer.com/motion/ (v12.36.0, released Mar 9, 2026)
- **Vite:** https://vitejs.dev/ (v8.0.0, released early 2026)
- **React:** https://react.dev/ (current stable: 18.3.x)
- **Next.js:** https://nextjs.org/ (mentioned as context; 16.x current, but not recommended for this project)
- **Tailwind CSS:** https://tailwindcss.com/ (v4.2, latest 2026)
- **npm (Framer Motion package):** https://www.npmjs.com/package/framer-motion

---

**Next Steps:**
1. ✅ Use this stack to initialize the project (see Installation Checklist)
2. ✅ Set up git + .env.example for EmailJS keys
3. ✅ Create component structure (Hero, Features, EmailCapture, etc.)
4. ✅ Implement animations progressively using Framer Motion
5. ✅ Optimize images before launch
6. ✅ Test on mobile devices (responsive with Tailwind breakpoints)
7. ✅ Deploy to Vercel with auto-deploys from git
