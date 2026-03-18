# External Integrations

**Analysis Date:** 2025-03-18

## APIs & External Services

**Email Service:**
- **EmailJS** - Email form submission service
  - SDK: `@emailjs/browser` 4.0+
  - Purpose: Sends contact form submissions to email
  - Implementation: `src/hooks/useEmailForm.ts`
  - Auth: `VITE_EMAILJS_PUBLIC_KEY` (client-side initialization)
  - Service ID: `VITE_EMAILJS_SERVICE_ID`
  - Template ID: `VITE_EMAILJS_TEMPLATE_ID`

**Error Tracking & Monitoring:**
- **Sentry** - Error tracking and performance monitoring
  - SDK: `@sentry/react` 10.43+
  - Build Plugin: `@sentry/vite-plugin` 5.1+
  - Implementation: `src/main.tsx`
  - Auth: `VITE_SENTRY_DSN` (runtime), `SENTRY_AUTH_TOKEN` (build-time)
  - Features:
    - Automatic error capturing
    - Source map upload in production builds
    - PII sanitization (email redaction, IP removal)
    - Environment tagging (development/production)
    - Release tracking with version

**Fonts:**
- **Google Fonts** - Web font loading
  - Fonts: Playfair Display (display), Source Sans 3 (body)
  - Implementation: `<link>` tags in `index.html`
  - Preconnect optimization to `fonts.googleapis.com` and `fonts.gstatic.com`

## Data Storage

**Databases:**
- Not applicable - Static SPA with no persistent server-side storage

**File Storage:**
- Local filesystem only for build artifacts (`dist/`)
- No cloud storage integration detected

**Caching:**
- Vite handles module caching during development
- No application-level caching detected

**State Management:**
- React useState for local component state
- No global state library (Redux, Zustand, etc.)

## Authentication & Identity

**Auth Provider:**
- Not implemented - This is a public-facing landing page

**Form Validation:**
- Client-side only via regex in `src/hooks/useEmailForm.ts`
- Email regex: `/^[^\s@]+@[^\s@]+\.[^\s@]+$/`

## Monitoring & Observability

**Error Tracking:**
- Sentry integration with PII sanitization
- Configured in `src/main.tsx` with `beforeSend` hook
- Automatically captures React errors

**Logs:**
- Console logging for EmailJS errors (`useEmailForm.ts`)
- No structured logging framework

## CI/CD & Deployment

**Hosting:**
- Static site hosting (platform not specified in codebase)
- Build output: `dist/` directory

**CI Pipeline:**
- Not configured in repository
- Available scripts:
  - `npm run build` - Production build with type checking
  - `npm run verify` - Build verification
  - `npm run preview` - Preview production build locally
  - `npm run audit` - Lighthouse audit placeholder

## Environment Configuration

**Required env vars:**
```
VITE_EMAILJS_SERVICE_ID     # EmailJS service ID from dashboard
VITE_EMAILJS_TEMPLATE_ID    # EmailJS template ID
VITE_EMAILJS_PUBLIC_KEY     # EmailJS public API key
VITE_SENTRY_DSN            # Sentry DSN for error tracking
VITE_APP_VERSION           # Application version
SENTRY_AUTH_TOKEN          # Build-time auth for source maps
```

**Secrets location:**
- `.env` file (not committed, per `.gitignore`)
- `.env.example` provides template (no real values)

## Webhooks & Callbacks

**Incoming:**
- None - Static SPA, no server endpoints

**Outgoing:**
- EmailJS send API calls from `useEmailForm` hook
- Sentry error reports (automatic, no explicit calls needed)

## Third-Party Assets

**Images:**
- Unsplash CDN for product images (referenced in `src/data/lungiImages.ts`)
- Local SVG assets (`vite.svg`)

**SEO/Open Graph:**
- `og-image.jpg` expected at root of production domain
- Structured data via JSON-LD schema in `src/data/seo.ts`

---

*Integration audit: 2025-03-18*
