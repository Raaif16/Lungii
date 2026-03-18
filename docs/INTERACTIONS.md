# Interactive Elements

Documentation of all interactive features and animations in the Pure Indigo landing page.

## Scroll Animations

### Hero Section
- **Headline & Subheadline**: Fade and slide up animations (0.6s duration, easing: ease-out)
  - Headline: 100ms delay
  - Subheadline: 200ms delay
- **Decorative Line**: Parallax effect (0.3x scroll speed, moves slower than scroll)

### Product Grid
- **Cards**: Fade and slide in animations triggered on scroll
  - Stagger: 100ms between each card
  - Initial delay: 200ms before first card
  - Trigger: When grid is 30% in viewport
  - Plays once per page load

## Micro-interactions

### Buttons
- **Hover**: Scale 1.05 with y-offset (-2px), shadow lift
- **Tap/Click**: Scale 0.98 for press-down effect
- **Focus**: Gold outline with 2px offset (accessibility)

### Form Inputs
- **Focus**: Gold border (focus:ring-gold), subtle expansion
- **Blur**: Validation triggers on blur (not on change)
- **Validation Feedback**: 
  - Success (✓): Green text, animates in 200ms
  - Error (⚠): Red text, animates in 200ms
  - None: Returns null, hides on blur without value

### Loading State
- **Submit button**: Shows animated LoadingSpinner during submission
- **Spinner**: Gold color, rotates continuously at 1 rotation/second, linear easing

## User Engagement

### Product Cards
- **Hover**: Card lifts (y: -8px), shadow expands, image zooms (1.08x container, 1.05x image)
- **Click**: Opens modal with product details
- **Keyboard**: Enter or Space key opens modal
- **Modal**: 
  - Fade and scale in animation (0.3s duration)
  - Shows product image, description, color
  - Escape key closes
  - Backdrop click closes
  - Focus trap for accessibility

### Navigation & Progress

#### Header Progress Bar
- **Scroll Progress**: Gold line fills from left to right as page scrolls
- **Calculation**: (scrollTop / totalScrollHeight) * 100 = width percentage
- **Animation**: Tween animation with 0.1s duration (smooth but responsive)

#### Active Section Highlighting
- **Desktop Nav**: Link text turns gold when its section is visible
- **Animated Underline**: Gold underline animates smoothly to active link
  - Uses layoutId="activeUnderline" for shared animation
  - 0.3s transition duration
  - Appears below: Home, Collections, Join
- **Mobile Nav**: Same highlighting in mobile menu
- **Trigger**: Intersection Observer at 30% visibility threshold

## Accessibility Features

✓ **Reduced Motion Support**
- All animations check `prefers-reduced-motion` user setting
- Animations disabled if user has enabled reduce motion in OS settings
- Fallback to instant state changes (no animations)

✓ **Keyboard Navigation**
- Tab: Navigate through all interactive elements
- Enter/Space: Activate buttons and clickable cards
- Escape: Close modals
- Smooth scroll behavior on nav links

✓ **ARIA Labels & Roles**
- All buttons have aria-label attributes
- Modal has proper heading hierarchy (h2)
- Form inputs have aria-label and aria-required
- Modal close button has aria-label
- Product cards have aria-label describing the action
- ProductCard has role="button" and proper keyboard handling

✓ **Focus Management**
- Focus visible states use gold outline (focus:ring-gold)
- Focus trap in modal (returns focus to trigger when closed)
- All focus states meet WCAG AAA standards

## Performance

- **No new dependencies**: Uses Framer Motion (already installed)
- **Passive event listeners**: Scroll handlers use { passive: true }
- **Intersection Observer**: Efficient scroll detection, no constant calculations
- **Animation timings**: 300-600ms (fast enough to feel responsive, slow enough to feel premium)
- **Bundle impact**: ~5KB gzip additional (mostly from Framer Motion setup code)

### Target Lighthouse Scores
- Performance: 95+
- Accessibility: 96+
- Best Practices: 90+
- SEO: 100

## Browser Support

- Chrome/Edge: ✓ Full support
- Firefox: ✓ Full support
- Safari: ✓ Full support (iOS 12+)
- Mobile browsers: ✓ Touch events supported

## Color Reference

All interactive colors use Pure Indigo palette:
- **Primary**: Indigo (#1a3a52)
- **Accent**: Gold (#c9a961) - used for hover, active, focus states
- **Text**: Cream (#faf7f2) on indigo, Text Black (#1a1a1a) on light
- **Success**: Green (#16a34a)
- **Error**: Red (#dc2626)

## Animation Timings

| Element | Duration | Easing | Notes |
|---------|----------|--------|-------|
| Text reveal | 0.6s | ease-out | Headlines on page load |
| Card hover | 0.4s | ease-out | Image zoom |
| Modal enter | 0.3s | ease-out | Fade + scale |
| Modal exit | 0.3s | ease-out | Fade + scale |
| Loading spinner | 1.0s | linear | Continuous rotation |
| Validation message | 0.2s | default | Fade + slide |
| Progress bar | 0.1s | tween | Smooth width update |
| Nav underline | 0.3s | default | Smooth transition |
| Product card stagger | 0.1s | - | Delay between cards |

## Testing Checklist

- [ ] Page loads smoothly with all animations
- [ ] Scroll animations trigger at correct thresholds
- [ ] Hover states responsive and fast (<300ms)
- [ ] Modal opens/closes smoothly
- [ ] Form validation works on blur
- [ ] Loading spinner shows during submission
- [ ] Progress bar fills as you scroll
- [ ] Nav links highlight current section
- [ ] Keyboard navigation works (Tab, Enter, Escape)
- [ ] Mobile responsive at 375px, 768px, 1920px
- [ ] Reduced motion preference respected
- [ ] No console errors or warnings
- [ ] Lighthouse scores meet targets

## Known Limitations

- Parallax effect not visible on devices with `prefers-reduced-motion: reduce`
- Product comparison modal not yet implemented (stretch goal)
- Swipe gesture support for mobile not yet implemented (stretch goal)
- Confetti animation not yet implemented (stretch goal)
