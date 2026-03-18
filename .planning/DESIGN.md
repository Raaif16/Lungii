# Lungi Landing Page — Design Specification
## Pure Indigo Heritage Aesthetic

**Date:** March 13, 2026  
**Phase:** 1 (Foundation & Core MVP) Redesign  
**Status:** Approved for Implementation  
**Design Direction:** Aspirational & Premium + Minimal & Modern + Poetic & Lyrical

---

## 1. Design Philosophy

### Vision
Transform the Lungi landing page from a functional but uninspired template into a **distinctive, premium brand experience** that celebrates cultural heritage with contemporary restraint.

### Core Principles
- **Warmth through Simplicity:** Luxury comes from what you *remove*, not what you add
- **Cultural Grounding:** Every design choice should honor Indian textile heritage
- **Premium Restraint:** Single accent color, generous whitespace, intentional typography
- **Poetic Language:** Copy should inspire, not just inform

### Target Feeling
Visitors should feel: **"This is quality. This is heritage. This is beautiful."**

---

## 2. Color System & Design Tokens

### Primary Color Palette

| Token | Color | Hex | Usage | WCAG Contrast |
|-------|-------|-----|-------|---------------|
| **Indigo** | Deep Navy | `#1a3a52` | Primary accent, buttons, headlines, brand color | ✓ AAA on cream |
| **Indigo Light** | Medium Navy | `#2d5a6f` | Hover states, secondary emphasis, borders | ✓ AAA on cream |
| **Indigo Dark** | Very Dark Navy | `#0f1f2e` | Text on light backgrounds, maximum contrast | ✓ AAA on white |
| **Cream** | Warm Off-White | `#faf7f2` | Primary background, light text on dark | ✓ AAA on indigo |
| **White** | Pure White | `#ffffff` | Card backgrounds, surfaces, high-contrast zones | ✓ AAA on indigo |
| **Text Black** | Near-Black | `#1a1a1a` | Body text, labels, readable and warm | ✓ AAA on white/cream |
| **Muted Text** | Warm Taupe | `#78746f` | Secondary text, captions, de-emphasized | ✓ AA on white |
| **Gold Accent** | Warm Gold | `#c9a961` | Rare accents, premium highlights, subtle warmth | ✓ AA on indigo |

### Rationale
- **No pure black or cool gray:** Every color has warmth baked in
- **Single primary accent:** Indigo = cultural anchor + premium signal
- **Warm neutrals:** Cream backgrounds feel inviting, not sterile
- **Gold sparingly:** Used only for rare premium moments (sparingly = valuable)

### Color Usage by Component

**Hero Section:**
- Background: Cream (#faf7f2)
- Headline: Indigo (#1a3a52) in Georgia serif
- Body text: Text Black (#1a1a1a)
- CTA button: Indigo background, white text

**Product Grid:**
- Card background: White (#ffffff)
- Card border: Indigo at 10% opacity (#1a3a521a)
- Product name: Indigo (#1a3a52) in Georgia
- Description: Text Black (#1a1a1a) in Inter
- No shadows; border only

**Email Form:**
- Background: Indigo (#1a3a52)
- Text: Cream (#faf7f2)
- Inputs: Cream background, indigo border/text
- Button: Cream background, indigo text (inverted)

**Header:**
- Background: White (#ffffff)
- Logo: Indigo (#1a3a52) Georgia serif
- Nav links: Indigo (#1a3a52), hover to lighter indigo (#2d5a6f)

**Footer:**
- Background: Indigo (#1a3a52)
- Text: Cream (#faf7f2)
- Links: Cream hover to gold (#c9a961)

---

## 3. Typography System

### Font Pairing

**Display Font: Georgia**
- Classification: Serif, elegant, literary
- Usage: h1, h2, h3, hero headline, section headlines, key messaging
- Weight: Bold (700)
- Rationale: Serif conveys heritage, cultural depth, premium positioning. Georgia is timeless.
- Fallback: Crimson Text, Playfair Display, Times New Roman

**Body Font: Inter**
- Classification: Sans-serif, contemporary, clean, highly readable
- Usage: Body copy, form labels, descriptions, buttons, nav
- Weight: Regular (400) for body, Medium (500) for emphasis
- Rationale: Clean, contemporary, excellent readability on all devices. Perfect pairing with serif.
- Fallback: Poppins, Outfit, system sans-serif

### Type Scale

All sizes use fluid `clamp()` for responsive scaling:

```
h1: clamp(2rem, 5vw, 3.5rem)
    → 32px mobile, 56px desktop

h2: clamp(1.5rem, 4vw, 2.5rem)
    → 24px mobile, 40px desktop

h3: clamp(1.25rem, 3vw, 1.75rem)
    → 20px mobile, 28px desktop

body: clamp(1rem, 2.5vw, 1.125rem)
    → 16px mobile, 18px desktop

small: clamp(0.875rem, 2vw, 1rem)
    → 14px mobile, 16px desktop
```

### Text Hierarchy

| Element | Font | Size | Weight | Color | Line-Height |
|---------|------|------|--------|-------|-------------|
| h1 (Hero) | Georgia | h1 | 700 | Indigo | 1.2 |
| h2 (Section) | Georgia | h2 | 700 | Indigo | 1.3 |
| h3 (Subsection) | Georgia | h3 | 700 | Indigo | 1.3 |
| Body | Inter | body | 400 | Text Black | 1.6 |
| Label/Caption | Inter | small | 500 | Muted Text | 1.5 |
| Button | Inter | body | 600 | Varies | 1.5 |

---

## 4. Component Designs

### 4.1 Hero Section

**Purpose:** Create immediate premium, poetic impression. Hero is the brand promise.

**Layout:**
- Desktop: Two-column (text left 45%, image right 55%), asymmetric spacing
- Tablet: Two-column but adjusted spacing
- Mobile: Single column (text first, image below, CTA at bottom)

**Background:** Cream (#faf7f2)  
**Padding:** `clamp(2rem, 8vw, 6rem)` vertical, `clamp(1rem, 5vw, 3rem)` horizontal

**Content Structure:**
```
[Headline in Georgia, indigo, bold]
[Subheadline in Inter, text-black, regular]
[Decorative element: thin woven border pattern]
[CTA Button]
```

**Headline:**
- Copy: "Comfort woven into tradition. Tradition refined for today."
- Font: Georgia, Bold, h1 size, Indigo (#1a3a52)
- Line-height: 1.2 for compact, premium feel
- Max-width: 60ch on desktop for readability

**Subheadline:**
- Copy: "Experience the quality of heritage through contemporary comfort." (or similar poetic subtext)
- Font: Inter, Regular, body size, Text Black (#1a1a1a)
- Max-width: 50ch, line-height 1.6

**Image:**
- High-quality lungi product photography (lifestyle shot, draped, or folded elegantly)
- Aspect ratio: Roughly 1:1 (square or slightly portrait)
- No rounded corners (modern, clean)
- Subtle drop shadow: `0 8px 32px rgba(26, 58, 82, 0.08)` (soft indigo shadow)
- Alt text: Descriptive, accessibility-focused

**Decorative Element:**
- Thin horizontal line or woven pattern border between headline and subheadline
- Color: Indigo at 20% opacity (#1a3a5233)
- Height: 2–3px, width: 80px (not full width; restrained)

**CTA Button:**
- Text: "Explore Collection"
- Style: Solid indigo (#1a3a52) background, white text
- Padding: `1rem 2rem` (generous)
- Border-radius: `4px` (minimal; square-ish, premium)
- Hover: Lighter indigo (#2d5a6f) background
- Focus: Indigo border outline, 2–3px
- Font: Inter, Medium, body size, white

**Mobile Adjustments:**
- Column reversal: Image first (above fold), text follows
- Full-width image
- Centered text alignment
- Button full-width

---

### 4.2 Product Grid

**Purpose:** Showcase lungi variety while maintaining premium simplicity.

**Layout:**
- Desktop: 3 columns, equal spacing
- Tablet: 2 columns
- Mobile: 1 column, full-width cards

**Gap:** `clamp(1.5rem, 4vw, 2rem)` (responsive, breathing room)

**Section Heading:**
- Text: "Curated Collections"
- Font: Georgia, Bold, h2 size, Indigo (#1a3a52)
- Alignment: Left-aligned (not centered; premium = asymmetry)
- Margin below: `clamp(2rem, 5vw, 3rem)`

**Card Design:**

**Background:** White (#ffffff)  
**Border:** Indigo at 10% opacity (#1a3a521a), 1px  
**Border-radius:** `0px` (no rounding; modern, clean)  
**Padding:** `0` (image full-bleed)  
**Shadow:** None (premium = no drop shadow)

**Card Structure:**
```
[Image — full-bleed, no padding]
[Content area: 1.5rem padding]
  [Product name — Georgia, bold, h3 size, indigo]
  [Description — Inter, regular, body size, text-black]
  [Benefit tag — Inter, small, gold accent]
```

**Image:**
- Aspect ratio: 1:1 (square)
- Object-fit: `cover`
- Lazy-loaded: Yes (`loading="lazy"`)
- On hover: Subtle zoom (1.02x scale) + fade
- Transition: `transform 0.3s ease-out, opacity 0.3s ease-out`

**Product Name:**
- Font: Georgia, Bold, h3, Indigo (#1a3a52)
- Margin below: `0.5rem`
- Truncate: Single line (no wrap)

**Description:**
- Font: Inter, Regular, body size, Text Black (#1a1a1a)
- Line-clamp: 2 lines
- Margin below: `0.75rem`
- Color: Warm taupe if muted feel preferred, or Text Black for clarity

**Benefit Tag (Optional):**
- Text: 1–2 word benefit ("Cool. Comfortable." or "Festival Ready")
- Font: Inter, Medium, small size, Gold (#c9a961)
- Display: Only if space permits; add via data attribute

**Product Names (Improved Copy):**
| Current | Refined |
|---------|---------|
| Classic Indigo | Heritage Indigo |
| Vibrant Crimson | Celebration Red |
| Pastel Mint | Serenity Mint |
| Sunshine Yellow | Golden Warmth |
| Ocean Blue | Deep Shoreline |
| Tropical Green | Verdant Forest |

(Or keep current if preferred; these are suggestions)

**Hover State:**
- Image zooms slightly (1.02x)
- Border color brightens to `#2d5a6f` (lighter indigo)
- No card lift or shadow (premium = restraint)

---

### 4.3 Email Signup Form

**Purpose:** Convert visitors into waitlist. Must feel exclusive and valuable.

**Layout:**
- Max-width: 500px centered
- Background: Indigo (#1a3a52) — dramatic contrast
- Padding: `clamp(2.5rem, 6vw, 3.5rem)`
- Border-radius: `0px` (square edges, modern)

**Section Context:**
- Placed on cream background (#faf7f2) for maximum contrast
- Full-width section with indigo card centered

**Content Structure:**
```
[Headline — Georgia, cream, centered]
[Subheadline — Inter, cream muted, centered]
[Email input]
[Name input (optional)]
[Submit button]
[Success/Error messages]
```

**Headline:**
- Text: "Join the Community"
- Font: Georgia, Bold, h2 size, Cream (#faf7f2)
- Alignment: Center
- Margin below: `1rem`

**Subheadline:**
- Text: "Be among the first to experience curated lungis. Limited drops. Exclusive previews."
- Font: Inter, Regular, body size, Cream (#faf7f2) at 90% opacity
- Alignment: Center
- Max-width: 45ch
- Margin below: `2rem`

**Input Fields:**
- Style: Cream (#faf7f2) background, indigo (#1a3a52) text and border
- Border: 2px indigo on default, 3px on focus
- Padding: `0.75rem 1rem`
- Font: Inter, Regular, body size
- Border-radius: `4px`
- Margin below each: `1.5rem`
- Placeholder text: Cream at 60% opacity

**Labels:**
- Font: Inter, Medium, small size, Cream (#faf7f2)
- Display: Above input, margin below `0.5rem`
- Required indicator: Gold (#c9a961) asterisk if applicable

**Submit Button:**
- Text: "Signup" or "Join Now"
- Style: Cream (#faf7f2) background, indigo (#1a3a52) text (inverted)
- Padding: `0.875rem 2rem`
- Font: Inter, Medium (600), body size, indigo
- Border-radius: `4px`
- Hover: Slight darker cream background or gold outline
- Disabled state: Cream background, muted indigo text, cursor not-allowed
- Loading state: "Sending..." text, spinner animation
- Full-width: Yes

**Success Message:**
- Background: Light green (`#d4edda`)
- Text: Dark green (`#155724`)
- Icon: Checkmark or ✓
- Animation: Fade in, subtle scale (not bounce)
- Duration: 0.3s
- Persists for 3–5 seconds, then fade out

**Error Message:**
- Background: Light red (`#f8d7da`)
- Text: Dark red (`#721c24`)
- Icon: Warning or ✗
- Animation: Shake (subtle, not cartoonish) or fade in
- Persists until user corrects and resubmits

---

### 4.4 Header & Navigation

**Purpose:** Brand presence and navigation anchor.

**Layout:**
- Fixed/Sticky: Yes (`position: sticky, top: 0`)
- Height: `clamp(60px, 8vw, 80px)`
- Background: White (#ffffff)
- Border-bottom: Light cream (#f5f1e8) 1px border
- Z-index: 50 (above content)
- Padding: `1rem clamp(1rem, 5vw, 3rem)` (responsive)

**Logo/Brand:**
- Text: "Lungi" (no emoji)
- Font: Georgia, Bold, 24–28px, Indigo (#1a3a52)
- Alignment: Left
- Hover: No change (not clickable; brand anchor)

**Desktop Navigation (visible on md+ screens):**
- Layout: Horizontal, right-aligned
- Links: Inter, Regular, body size, Indigo (#1a3a52)
- Spacing: `2rem` between links
- Links: "Home", "Collections", "Signup"
- Hover: Color transition to lighter indigo (#2d5a6f), no underline
- Focus: Underline or outline (WCAG requirement)

**Mobile Menu (visible on sm- screens):**
- Toggle button: Custom SVG hamburger icon (not emoji), indigo (#1a3a52)
- Menu background: Cream (#faf7f2) or slightly darker
- Menu items: Same links, full-width buttons
- Spacing: `1rem` between items, vertical layout
- Animation: Smooth slide-down from top (0.3s ease-out)
- Close on link click: Yes

---

### 4.5 Footer

**Purpose:** Brand closure and additional navigation.

**Layout:**
- Background: Indigo (#1a3a52)
- Text: Cream (#faf7f2)
- Padding: `3rem clamp(1rem, 5vw, 3rem)` vertical and horizontal

**Structure:**
```
[3-column grid on desktop, 1 column on mobile]
  [Column 1: Brand info]
  [Column 2: Product links]
  [Column 3: Contact/Social]
[Divider line]
[Copyright & legal]
```

**Column 1 — Brand:**
- Heading: "Lungi" in Georgia, Bold, indigo-light (#2d5a6f) or cream
- Tagline: "Comfort woven into tradition." in Inter, small, cream at 80% opacity

**Column 2 — Product:**
- Heading: "Collections" in Inter, Medium, cream
- Links: Inter, Regular, cream
- Hover: Color transition to gold (#c9a961)
- Items: "All Products", "New Arrivals", "Gift Sets"

**Column 3 — Connect:**
- Heading: "Connect" in Inter, Medium, cream
- Links: "hello@lungi.co" (actual email), Social links if available
- Hover: Gold (#c9a961)

**Divider:**
- 1px line, indigo at 30% opacity (#1a3a524d)
- Full width of footer
- Margin: `2rem 0`

**Copyright Section:**
- Text: "© [Year] Lungi. All rights reserved." in Inter, small, cream at 70% opacity
- Alignment: Center
- Legal links: "Privacy Policy", "Terms of Service" in cream, hover to gold

**Mobile Adjustments:**
- Single column, links full-width
- Larger padding for touch targets
- Same spacing/hierarchy, just stacked

---

## 5. Spacing & Rhythm System

### Principles
- **Vary spacing intentionally:** No uniform padding everywhere
- **Create rhythm:** Alternate tight groupings with generous breathing room
- **Premium = whitespace:** More space = more luxury

### Spacing Scale

```
xs: 0.25rem (4px)   — very tight, rarely used
sm: 0.5rem (8px)    — tight, between inline elements
md: 1rem (16px)     — standard, card padding, input gaps
lg: 1.5rem (24px)   — medium sections, breathing room
xl: 2rem (32px)     — section breaks
2xl: 3rem (48px)    — major section breaks, generous
3xl: 4rem (64px)    — hero spacing, maximum breathing room
```

### Application

**Hero Section:**
- Top/Bottom padding: `3xl–4xl` (64px–96px, very generous)
- Internal spacing: `lg–xl` (24–32px)

**Product Cards:**
- Gap between cards: `lg` (24px)
- Internal padding: `md` (16px)

**Form Section:**
- Section padding: `2xl–3xl` (48–64px)
- Card padding: `2xl` (48px)
- Input gap: `lg` (24px)

**Global:**
- Section padding: `2xl–3xl` (48–64px)
- Container margins: Responsive, `max-w-6xl`
- Horizontal padding on mobile: `md` (16px), on desktop: `lg–xl` (24–32px)

---

## 6. Motion & Animations

### Principles
- **GPU-optimized:** Transform and opacity only, no layout thrashing
- **Meaningful motion:** Every animation serves a purpose (entrance, feedback, emphasis)
- **Reduced motion:** Graceful degradation for `prefers-reduced-motion`
- **Premium timing:** Smooth ease-out curves, no bounces (dated/tacky)

### Animation Library
- Framer Motion (existing, keep)
- Easing: `easeOut` for natural deceleration
- Timing: 300–600ms for most animations (feels smooth, not sluggish)

### Key Animations

**Page Entrance:**
- Hero headline/image: Fade in + subtle Y translation (0.6s ease-out)
- Section headings: Fade in (0.5s ease-out) when scrolled into view
- Product cards: Staggered entrance (100ms stagger, 0.5s each)

**Interactions:**
- Button hover: Color transition (0.2s ease-out)
- Link hover: Color transition (0.15s ease-out)
- Form input focus: Border color transition (0.15s ease-out)
- Product card image hover: Subtle zoom (1.02x, 0.3s ease-out)

**Form Feedback:**
- Success message: Fade in (0.3s ease-out)
- Error message: Shake or fade in (0.3s ease-out)
- Button loading: Spinner animation while submitting

**Reduced Motion:**
- All animations disabled or duration = 0
- State changes still visible (instant, no motion)
- Tested via `@media (prefers-reduced-motion: reduce)`

---

## 7. Responsive Design

### Breakpoints
- Mobile: 0–767px
- Tablet: 768px–1023px
- Desktop: 1024px+

(Using Tailwind defaults: `sm`, `md`, `lg`, `xl`)

### Key Breakpoint Changes

**Hero:**
- Mobile: Single column, center-aligned
- Desktop: Two-column, left-aligned text

**Product Grid:**
- Mobile: 1 column, full-width cards
- Tablet: 2 columns
- Desktop: 3 columns

**Header:**
- Mobile: Hamburger menu
- Desktop: Horizontal nav

**Footer:**
- Mobile: 1 column
- Desktop: 3-column grid

**Typography:**
- All sizes use fluid `clamp()` for smooth scaling across viewport
- No hard breakpoint jumps

### Mobile-First Strategy
- Base styles for mobile (single column, touch-friendly)
- Enhance on larger viewports (multi-column, spacing adjustments)
- Touch targets: Minimum 44×44px (inputs, buttons, interactive)
- Padding: Adequate on mobile, responsive on larger screens

---

## 8. Accessibility

### WCAG AA Compliance (Target)
- All color contrasts: 4.5:1+ for normal text, 3:1+ for large text
- Semantic HTML: Proper headings, landmarks, lists
- Keyboard navigation: Tab through all interactive elements, visible focus states
- ARIA labels: Forms, buttons, interactive regions labeled
- Images: Descriptive alt text on all product/hero images
- Form validation: Clear error messages, required indicators

### Implementation
- Focus indicators: 2–3px outline in indigo or gold
- Semantic tags: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`
- Form labels: Associated with inputs via `id` and `htmlFor`
- Icons: Text labels or aria-labels (no icon-only buttons)
- Skip links: Consider for Phase 2

---

## 9. Performance Targets

### Lighthouse Scores
- Performance: 100/100 (target: ≥85)
- Accessibility: 96/100+ (maintain current)
- First Contentful Paint (FCP): <2s on mobile 4G
- Cumulative Layout Shift (CLS): <0.1

### Optimization Strategies
- Images: Lazy-load (except hero), WebP format, responsive sizes
- Fonts: System font stack primary, custom fonts (Georgia, Inter) loaded via fallback
- Code: Tree-shake unused Tailwind, minify CSS/JS
- Animations: GPU-optimized (transform/opacity only)

---

## 10. Implementation Checklist

### Immediate (Phase 1 Redesign)
- [ ] Define design tokens in `tailwind.config.js` (indigo, cream, gold, etc.)
- [ ] Add custom fonts (Georgia serif, Inter sans) to `index.html`
- [ ] Redesign Hero section (layout, copy, imagery)
- [ ] Refactor Product Grid (cards, naming, styling)
- [ ] Redesign Email Form (indigo background, copy, inputs)
- [ ] Update Header (logo, nav styling, mobile menu)
- [ ] Update Footer (indigo background, content)
- [ ] Implement spacing system (varied, intentional)
- [ ] Add animations (entrance, hover, feedback)
- [ ] Test responsive design (mobile, tablet, desktop)
- [ ] Verify accessibility (contrast, keyboard nav, ARIA)
- [ ] Performance audit (Lighthouse)

### Future (Phase 2+)
- [ ] Professional product photography (replace stock images)
- [ ] Dark mode variant (secondary design system)
- [ ] Advanced animations (scroll parallax, micro-interactions)
- [ ] Content expansion (blog, educational sections)
- [ ] Analytics integration

---

## 11. Design Rationale Summary

| Decision | Why |
|----------|-----|
| **Deep Indigo (#1a3a52)** | Culturally resonant (traditional dye), premium, distinctive, single anchor |
| **Warm Cream (#faf7f2)** | Inviting, warm, luxury through simplicity, not sterile |
| **Georgia + Inter pairing** | Serif = heritage/elegance, sans = contemporary/clean. Strong contrast. |
| **Poetic copy** | "Comfort woven into tradition" elevates beyond functional to aspirational |
| **Minimal cards** | No shadows/rounded corners = premium restraint, modern aesthetic |
| **Asymmetric layouts** | Left-aligned, varied spacing = designed, not templated |
| **Responsive font sizes** | `clamp()` = smooth scaling, no jarring breakpoint jumps |
| **Limited motion** | GPU-optimized (transform/opacity), purposeful, ease-out curves (not bounces) |
| **Generous whitespace** | Luxury = space to breathe, not cramped density |

---

## 12. Design System Tokens (for `tailwind.config.js`)

```javascript
// Color tokens
colors: {
  indigo: '#1a3a52',
  'indigo-light': '#2d5a6f',
  'indigo-dark': '#0f1f2e',
  cream: '#faf7f2',
  'text-black': '#1a1a1a',
  'text-muted': '#78746f',
  gold: '#c9a961',
}

// Font families
fontFamily: {
  display: ['Georgia', 'serif'],
  body: ['Inter', 'sans-serif'],
}

// Spacing scale
spacing: {
  // ... keep Tailwind defaults, add custom if needed
}

// Border radius (minimal)
borderRadius: {
  '0': '0px',
  'sm': '4px',
  'DEFAULT': '4px',
}
```

---

## Document History

| Date | Version | Changes |
|------|---------|---------|
| 2026-03-13 | 1.0 | Initial design spec — Pure Indigo Heritage aesthetic approved |

