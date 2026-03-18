---
phase: 03-optimization-polish
plan: 01
subsystem: monitoring

requires:
  - phase: 02-content-brand
    provides: React app with EmailJS integration

provides:
  - Production error tracking via Sentry
  - Automatic source map upload on builds
  - PII sanitization in error reports
  - Documented environment variables

affects:
  - 03-optimization-polish
  - launch-prep

tech-stack:
  added:
    - "@sentry/react@10.43.0"
    - "@sentry/vite-plugin@5.1.1"
    - "@types/node@22.13.10"
  patterns:
    - "Sentry initialization before React render"
    - "PII sanitization via beforeSend hook"
    - "Conditional source map upload in production"

key-files:
  created: []
  modified:
    - package.json
    - src/main.tsx
    - vite.config.ts
    - .env.example

key-decisions:
  - "Initialize Sentry before ReactDOM.createRoot() to capture render errors"
  - "Use beforeSend hook to redact emails and IP addresses from error reports"
  - "Enable source maps only in production builds to avoid dev overhead"
  - "Make Sentry plugin conditional on SENTRY_AUTH_TOKEN to allow builds without Sentry"

patterns-established:
  - "PII Sanitization: Always redact emails, IPs, and user identifiers before sending to error tracking"
  - "Conditional Integration: External services should gracefully degrade when not configured"
  - "Build-time vs Runtime: Use non-VITE_ prefix for build-time-only secrets"

requirements-completed:
  - PERF-01

duration: 39 min
completed: 2026-03-13
---

# Phase 3 Plan 1: Sentry Error Tracking Summary

**Production error monitoring with source maps and privacy-compliant configuration using Sentry SDK**

## Performance

- **Duration:** 39 min
- **Started:** 2026-03-13T10:00:00Z
- **Completed:** 2026-03-13T10:39:13Z
- **Tasks:** 3
- **Files modified:** 4

## Accomplishments

- Installed @sentry/react and @sentry/vite-plugin for comprehensive error tracking
- Configured Sentry initialization before React render to capture all errors including render failures
- Implemented PII sanitization via beforeSend hook (emails, IP addresses, user data)
- Set up automatic source map upload during production builds
- Documented all required environment variables in .env.example

## Task Commits

Each task was committed atomically:

1. **Task 1: Install Sentry dependencies** - `52e8f90` (chore)
2. **Task 2: Configure Sentry in main.tsx** - `e2e2d40` (feat)
3. **Task 3: Add Vite plugin for source maps** - `7c7fb30` (feat)

**Plan metadata:** pending (docs commit follows)

## Files Created/Modified

- `package.json` - Added @sentry/react, @sentry/vite-plugin, @types/node
- `src/main.tsx` - Sentry initialization with PII sanitization before React render
- `vite.config.ts` - sentryVitePlugin configuration for source map upload
- `.env.example` - Documented VITE_SENTRY_DSN, VITE_APP_VERSION, SENTRY_AUTH_TOKEN

## Decisions Made

1. **Initialize Sentry before React render** - Ensures errors during component initialization are captured
2. **PII sanitization in beforeSend** - Redacts emails from error messages and contexts, removes IP addresses
3. **Conditional Sentry activation** - Only initializes if VITE_SENTRY_DSN is present, allowing local dev without Sentry
4. **Graceful plugin degradation** - Build won't fail if source map upload fails; plugin only activates with valid auth token
5. **Source maps only in production** - Avoids dev build overhead and potential source map leakage

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

None - all tasks completed without issues.

## User Setup Required

**External services require manual configuration.** See below for:

### Sentry Setup Steps

1. **Create Sentry account:** Visit https://sentry.io/signup/ (free tier sufficient)
2. **Create new project:** Name it "lungi-landing" 
3. **Get DSN:** Copy the DSN from Project Settings → Client Keys (DSN)
4. **Get Auth Token:** Go to Settings → Account → API → Auth Tokens → Create New Token (needs `project:releases` and `org:read` scopes)
5. **Update organization slug:** Edit `vite.config.ts` line 13, replace `'lungi-landing'` with your actual Sentry org slug

### Environment Variables

Add to your `.env` file (not .env.example which has placeholders):

```
VITE_SENTRY_DSN=https://xxx@yyy.ingest.sentry.io/zzz
VITE_APP_VERSION=0.0.1
SENTRY_AUTH_TOKEN=sntrys_eyJ...your_token...
```

### Verification Commands

```bash
# Test Sentry is initialized
grep -q "Sentry.init" src/main.tsx && echo "✓ Sentry configured"

# Test build with source maps
npm run build
ls dist/assets/*.js.map  # Should see .map files in production build

# Verify environment vars
grep VITE_SENTRY_DSN .env
```

## Next Phase Readiness

- Error tracking infrastructure complete, ready for production deployment
- Source maps will automatically upload on production builds when SENTRY_AUTH_TOKEN is configured
- No blockers for Phase 3 remaining plans

---
*Phase: 03-optimization-polish*
*Completed: 2026-03-13*
