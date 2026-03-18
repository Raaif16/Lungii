# Technology Stack

**Analysis Date:** 2025-03-18

## Languages

**Primary:**
- TypeScript 5.3+ - All source code
- JavaScript - Configuration files (postcss, tailwind, vite)
- CSS - Styling with Tailwind CSS 4.0
- HTML - Single page entry point

## Runtime

**Environment:**
- Node.js v24.13.1
- Vite 5.x as build tool and dev server

**Package Manager:**
- npm (inferred from `package-lock.json`)
- Lockfile: `package-lock.json` present

## Frameworks

**Core:**
- React 18.2+ - UI framework
- React Router DOM 7.13+ - Client-side routing
- React Helmet Async 3.0+ - SEO meta tag management

**Testing:**
- No testing framework detected

**Build/Dev:**
- Vite 5.x - Development server and production bundler
- TypeScript 5.3+ - Type checking and compilation
- Terser 5.46+ - JavaScript minification

**Styling:**
- Tailwind CSS 4.0 - Utility-first CSS framework
- PostCSS 8.4+ - CSS processing (with `@tailwindcss/postcss` plugin)
- Autoprefixer 10.4+ - CSS vendor prefixing

**Animation:**
- Framer Motion 12.0+ - React animation library

## Key Dependencies

**Critical:**
- `@emailjs/browser` 4.0+ - Email form submission service
- `@sentry/react` 10.43+ - Error tracking and monitoring
- `@sentry/vite-plugin` 5.1+ - Sentry source map upload during build

**Infrastructure:**
- `react-dom` 18.2+ - React DOM renderer
- `@vitejs/plugin-react` 4.2+ - Vite React plugin

**Fonts:**
- Google Fonts: Playfair Display, Source Sans 3 (loaded via `<link>` in `index.html`)

## Configuration

**Environment:**
- Variables prefixed with `VITE_` are available in browser
- Config source: `.env.example` (runtime: `.env` or environment variables)

**Required Environment Variables:**
- `VITE_EMAILJS_SERVICE_ID` - EmailJS service identifier
- `VITE_EMAILJS_TEMPLATE_ID` - EmailJS template identifier
- `VITE_EMAILJS_PUBLIC_KEY` - EmailJS public API key
- `VITE_SENTRY_DSN` - Sentry Data Source Name for error tracking
- `VITE_APP_VERSION` - Application version string
- `SENTRY_AUTH_TOKEN` - Sentry auth for source map upload (build-time only, no VITE_ prefix)

**Build:**
- `vite.config.ts` - Vite configuration with code splitting, minification, source maps
- `tsconfig.json` - TypeScript strict mode enabled
- `tailwind.config.js` - Tailwind with custom brand colors and typography
- `postcss.config.js` - PostCSS configuration for Tailwind CSS 4

**TypeScript Configuration:**
- Target: ES2020
- Module: ESNext with bundler resolution
- JSX: react-jsx transform
- Strict mode enabled with unused locals/params detection
- Types include `vite/client` for import meta

## Platform Requirements

**Development:**
- Node.js v20+
- npm or compatible package manager
- Port 5173 (Vite dev server, can use alternative)

**Production:**
- Static hosting (SPA, no server-side runtime required)
- Output: `dist/` directory
- Target: ES2020 browsers
- Supports all modern browsers with ES2020 support

---

*Stack analysis: 2025-03-18*
