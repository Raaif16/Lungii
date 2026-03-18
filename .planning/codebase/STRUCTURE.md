# Codebase Structure

**Analysis Date:** 2025-03-18

## Directory Layout

```
/Users/raaif/Desktop/vibes/
├── .planning/          # Planning documents and codebase analysis
│   └── codebase/       # Architecture and structure docs
├── dist/               # Build output (Vite production build)
├── docs/               # Documentation (superpowers plans)
├── src/                # Source code
│   ├── components/     # React UI components
│   ├── data/           # Static data and configuration
│   ├── hooks/          # Custom React hooks
│   ├── pages/          # Page-level route components
│   └── types/          # TypeScript type definitions
├── index.html          # HTML entry point
├── package.json        # Dependencies and scripts
├── tailwind.config.js  # Tailwind CSS configuration
├── tsconfig.json       # TypeScript configuration
├── vite.config.ts      # Vite build configuration
└── postcss.config.js   # PostCSS configuration
```

## Directory Purposes

**src/components/:**
- Purpose: Reusable UI components and sections
- Contains: 13 component files (.tsx)
- Key files:
  - `App.tsx`: Root application component with routing
  - `Header.tsx`: Navigation header with scroll tracking
  - `Hero.tsx`: Landing hero with color selector
  - `EmailForm.tsx`: Newsletter signup form
  - `ProductGrid.tsx` & `ProductCard.tsx`: Product display
  - `ModalDialog.tsx`: Accessible modal component
  - `ChatBubble.tsx`: Floating contact button

**src/hooks/:**
- Purpose: Custom React hooks for reusable logic
- Contains: 4 hook files
- Key files:
  - `useActiveSection.ts`: IntersectionObserver for scroll spy
  - `useEmailForm.ts`: EmailJS integration with validation
  - `useScrollAnimation.ts`: Framer Motion configs with a11y
  - `useScrollProgress.ts`: Global scroll position tracking

**src/data/:**
- Purpose: Static data, configuration, and assets
- Contains: 3 data files
- Key files:
  - `products.ts`: Product catalog with Unsplash images
  - `lungiImages.ts`: Inline SVG data URIs for products
  - `seo.ts`: JSON-LD schema and OG image config

**src/pages/:**
- Purpose: Top-level route components
- Contains: 1 page file
- Key files:
  - `PrivacyPolicy.tsx`: Static privacy policy page

**src/types/:**
- Purpose: TypeScript interface definitions
- Contains: 1 type file
- Key files:
  - `index.ts`: Shared types (Product, FormData, SubmitResponse, PageSection)

## Key File Locations

**Entry Points:**
- `index.html`: Browser entry, loads fonts, mounts React
- `src/main.tsx`: Application bootstrap, Sentry init, router setup
- `src/App.tsx`: Route definitions, page layout composition

**Configuration:**
- `vite.config.ts`: Build optimization, code splitting, Sentry plugin
- `tailwind.config.js`: Brand colors, custom fonts, border radius
- `tsconfig.json`: Strict TypeScript, ES2020 target, bundler module
- `postcss.config.js`: Tailwind v4 PostCSS integration

**Core Logic:**
- `src/hooks/useEmailForm.ts`: Form submission with EmailJS
- `src/hooks/useScrollAnimation.ts`: Animation system with reduced-motion support
- `src/components/ModalDialog.tsx`: Accessible modal with focus trap

**Styling:**
- `src/index.css`: Global styles, CSS variables, reset styles
- `tailwind.config.js`: Design system tokens

**Environment:**
- `.env.example`: Required environment variables template
- Vite env vars: `VITE_EMAILJS_*`, `VITE_SENTRY_DSN`, `VITE_APP_VERSION`

## Naming Conventions

**Files:**
- Components: PascalCase (e.g., `ProductCard.tsx`, `EmailForm.tsx`)
- Hooks: camelCase with `use` prefix (e.g., `useActiveSection.ts`)
- Utilities/Data: camelCase (e.g., `products.ts`, `seo.ts`)
- Types: camelCase, grouped in `index.ts`

**Directories:**
- Lowercase with hyphens if needed (none currently used)
- Plural names for collections (`components/`, `hooks/`, `pages/`)

**Exports:**
- Components: `export default function ComponentName()`
- Hooks: `export function useHookName()`
- Types: `export interface TypeName`
- Data: `export const CONST_NAME`

## Where to Add New Code

**New Page/Route:**
- Implementation: `src/pages/NewPage.tsx`
- Registration: `src/App.tsx` (add Route to Routes)

**New Section Component:**
- Implementation: `src/components/NewSection.tsx`
- Usage: Import and render in `App.tsx` (HomePage component)

**New Reusable UI Component:**
- Implementation: `src/components/ComponentName.tsx`
- Usage: Import into parent components

**New Custom Hook:**
- Implementation: `src/hooks/useHookName.ts`
- Usage: Import into components that need the logic

**New Static Data:**
- Implementation: `src/data/dataFile.ts`
- Types: Add interfaces to `src/types/index.ts`
- Usage: Import into components/hooks

**New Types:**
- Implementation: `src/types/index.ts`
- Export: Named exports from index

## Special Directories

**dist/:**
- Purpose: Production build output
- Generated: Yes (by `npm run build`)
- Committed: No (in `.gitignore`)
- Contents: Minified JS, CSS, assets

**node_modules/:**
- Purpose: Dependencies
- Generated: Yes (by `npm install`)
- Committed: No (in `.gitignore`)

**docs/superpowers/plans/:**
- Purpose: Implementation plans and documentation
- Generated: No
- Committed: Yes

**.planning/codebase/:**
- Purpose: Codebase analysis documents
- Generated: No (created by `/gsd-map-codebase`)
- Committed: Yes

---

*Structure analysis: 2025-03-18*
