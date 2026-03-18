# Domain Pitfalls: React Landing Page with Animations

**Domain:** Single-page landing sites with heavy animations  
**Researched:** March 12, 2026  

---

## Critical Pitfalls

Mistakes that cause rewrites, performance nightmares, or brand damage.

### Pitfall 1: Animation Performance Degradation (Jank on Mobile)

**What goes wrong:**
- Smooth 60fps animations on desktop → 15–20fps stutters on iPhone/Android
- Users perceive site as "cheap" or broken
- High bounce rate from mobile visitors
- Negative brand impression

**Why it happens:**
- Framer Motion animations using `opacity` + `transform` (GPU-friendly) vs animating `width`, `height`, `left`, `top` (CPU-intensive)
- Too many animated elements on screen simultaneously
- Missing `will-change: transform` CSS hint
- Large unoptimized images blocking render thread
- No testing on real devices (only desktop Chrome DevTools)

**Consequences:**
- Visitor sees janky animations → assumes site is poorly built → leaves
- Time spent optimizing (2–3 weeks) if discovered post-launch
- Potential rewrite of entire animation layer

**Prevention:**
1. **Use GPU-friendly properties only:**
   - ✅ Animate: `transform` (x, y, rotate, scale), `opacity`
   - ❌ Don't animate: `width`, `height`, `left`, `top`, `margin`, `padding`

2. **Test on real devices:**
   - iPhone 11 / 12 (test on 4G, not WiFi)
   - Android (Pixel 6 or older Samsung)
   - Use Chrome DevTools device throttling as quick check, not final test

3. **Optimize images:**
   - WebP/AVIF format (30–40% smaller)
   - Compress before deploy (ImageOptim, TinyPNG)
   - Lazy load non-critical images

4. **Code pattern:**
   ```typescript
   // ✅ GOOD: Uses transform (GPU-accelerated)
   <motion.div
     animate={{ x: 100 }}
     style={{ willChange: 'transform' }}
   >
     Content
   </motion.div>

   // ❌ BAD: Animates width (CPU-intensive)
   <motion.div animate={{ width: 200 }}>
     Content
   </motion.div>
   ```

5. **Add performance monitoring:**
   ```typescript
   // Check FPS during animation
   import { MotionConfig } from 'framer-motion';
   
   <MotionConfig reducedMotion="user"> {/* Respects prefers-reduced-motion */}
     {/* Animations */}
   </MotionConfig>
   ```

**Detection:**
- Chrome DevTools Performance tab shows janky frames (red bars)
- Real device testing shows 20fps vs expected 60fps
- User complaints about stuttering on mobile
- Lighthouse Performance score < 70

---

### Pitfall 2: Email Capture Form Failures (Silent Errors)

**What goes wrong:**
- Form submissions "silently fail" → EmailJS doesn't send email
- User submits email → thinks they're subscribed → never follows up
- No one gets the lead
- Bounce rate increases if form is confusing

**Why it happens:**
- EmailJS API key misconfigured (wrong service/template ID)
- CORS errors (not whitelisted domain in EmailJS)
- Network error during submission (no retry logic)
- Form validation error messages unclear
- Success feedback not obvious to user
- No error logging/monitoring

**Consequences:**
- Lost leads at critical funnel point
- No way to know something broke (silent failure)
- Discovered post-launch → emergency debugging

**Prevention:**
1. **Test EmailJS in dev environment:**
   ```typescript
   // .env.example
   VITE_EMAILJS_SERVICE_ID=service_xxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxx
   VITE_EMAILJS_PUBLIC_KEY=public_xxx
   
   // Verify keys before shipping
   npm run dev
   // Fill out form → check EmailJS dashboard → verify email arrives
   ```

2. **Handle errors explicitly:**
   ```typescript
   const handleSubmit = async (email: string) => {
     try {
       const response = await emailjs.send(
         import.meta.env.VITE_EMAILJS_SERVICE_ID,
         import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
         { email },
         import.meta.env.VITE_EMAILJS_PUBLIC_KEY
       );
       
       if (response.status !== 200) {
         throw new Error(`EmailJS failed: ${response.status}`);
       }
       
       // Show success
       setSuccess(true);
     } catch (error) {
       // Show error message to user
       setError(error.message);
       // Log to Sentry/console for debugging
       console.error('Form submission failed:', error);
     }
   };
   ```

3. **Provide clear feedback:**
   ```typescript
   // Show loading state during submission
   <button disabled={isSubmitting}>
     {isSubmitting ? 'Joining...' : 'Join Waitlist'}
   </button>

   // Show success message (persistent, not just toast)
   {isSuccess && (
     <div className="text-green-600 font-semibold">
       ✓ Check your email to confirm!
     </div>
   )}

   // Show error message
   {error && (
     <div className="text-red-600 text-sm">
       {error}
     </div>
   )}
   ```

4. **Add retry logic:**
   ```typescript
   const submitWithRetry = async (email, maxRetries = 3) => {
     for (let i = 0; i < maxRetries; i++) {
       try {
         return await emailjs.send(...);
       } catch (error) {
         if (i === maxRetries - 1) throw error;
         // Wait before retry (exponential backoff)
         await new Promise(r => setTimeout(r, 1000 * (i + 1)));
       }
     }
   };
   ```

5. **Monitor form submissions:**
   - Use Vercel Analytics or Posthog to track form submissions
   - Set up Sentry for error tracking
   - Check EmailJS dashboard weekly

**Detection:**
- Users report they submitted email but never got confirmation
- Form appears to submit but no email arrives
- EmailJS dashboard shows "Throttled" or "Failed" status
- Network tab shows 4xx/5xx errors

---

### Pitfall 3: Missing Responsive Design (Mobile = Ignored)

**What goes wrong:**
- Desktop looks beautiful
- Mobile is unreadable: text too small, images crop oddly, buttons are tiny
- 60%+ of fashion traffic is mobile → lose majority of potential customers
- Layout breaks at specific widths (iPad landscape, foldables)

**Why it happens:**
- Desktop-first design (design desktop, then "make it mobile")
- No testing on real mobile devices
- Tailwind breakpoints not used (`md:`, `lg:`)
- Fixed widths instead of responsive values
- Images don't scale properly

**Consequences:**
- High mobile bounce rate (40–50% loss)
- SEO penalty (Google ranks mobile-first)
- User frustration
- Post-launch redesign

**Prevention:**
1. **Mobile-first design process:**
   - Design for 375px first (iPhone SE)
   - Then add layout for 768px (tablet)
   - Then 1200px (desktop)

2. **Use Tailwind breakpoints consistently:**
   ```typescript
   // ✅ GOOD: Mobile first, then breakpoints
   <div className="px-4 md:px-8 lg:px-16">
     {/* 16px padding mobile, 32px tablet, 64px desktop */}
   </div>

   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
     {/* 1 column mobile, 2 tablet, 3 desktop */}
   </div>

   // ❌ BAD: Fixed width
   <div style={{ width: '1200px' }}>
     {/* Breaks on anything < 1200px */}
   </div>
   ```

3. **Test on real devices:**
   - iPhone 11 (375px)
   - iPad (768px)
   - Android phone (360–480px)
   - Foldables if targeting that market

4. **CSS media queries with Tailwind:**
   ```typescript
   // Use Tailwind's @apply for complex responsive styles
   <style>{`
     @media (max-width: 640px) {
       .hero-text { font-size: 1.5rem; }
     }
     @media (min-width: 641px) {
       .hero-text { font-size: 3rem; }
     }
   `}</style>
   ```

5. **Viewport meta tag:**
   ```html
   <!-- index.html -->
   <meta name="viewport" content="width=device-width, initial-scale=1.0" />
   ```

**Detection:**
- Test on actual iPhone/Android device
- Chrome DevTools Device Mode (quick check, not authoritative)
- Vercel Analytics shows high mobile bounce rate
- Lighthouse audit on mobile < 60 score

---

### Pitfall 4: Accessibility Overlooked (Legal + Brand Risk)

**What goes wrong:**
- Button colors don't meet WCAG AA contrast (fail color-blind users)
- Images have no `alt` text (users on slow connections, screen readers, SEO)
- Form labels missing (screen reader users can't use form)
- No keyboard navigation (power users, accessibility users, mobile keyboard)
- Animations can't be disabled (users with vestibular disorders experience motion sickness)

**Why it happens:**
- "Accessibility is a v2 feature" mindset
- Lack of testing with screen readers or keyboard-only nav
- Designer didn't validate color contrast
- Pressure to ship fast → skip "non-critical" features

**Consequences:**
- Legal liability (ADA lawsuits, especially in US; AODA in Canada; GDPR in EU)
- Users with disabilities excluded → bad brand optics
- SEO penalty (Google prioritizes accessible sites)
- Vercel/hosting provider may flag

**Prevention:**
1. **Color contrast:**
   ```typescript
   // Use tools: https://webaim.org/resources/contrastchecker/
   // Target: WCAG AA (4.5:1 for text, 3:1 for large text)
   
   // ✅ GOOD: Dark text on light background
   <button className="bg-white text-lungi-dark"> {/* ~14:1 contrast */}
   
   // ❌ BAD: Light gray on white
   <button className="bg-white text-gray-400"> {/* ~2:1 contrast, fails */}
   ```

2. **Alt text on images:**
   ```typescript
   // ✅ GOOD: Descriptive alt text
   <img src="lungi-orange.jpg" alt="Orange cotton lungi with traditional striping pattern" />
   
   // ❌ BAD: Empty alt or generic
   <img src="lungi-orange.jpg" alt="lungi" />
   <img src="lungi-orange.jpg" /> {/* No alt attribute */}
   ```

3. **Form labels:**
   ```typescript
   // ✅ GOOD: Associated label
   <label htmlFor="email">Email Address</label>
   <input id="email" type="email" {...register('email')} />
   
   // ❌ BAD: No label
   <input type="email" placeholder="Email" />
   ```

4. **Keyboard navigation:**
   ```typescript
   // ✅ GOOD: Semantic buttons (natural tab order)
   <button onClick={handleClick}>Submit</button>
   <a href="/next">Next Page</a>
   
   // ❌ BAD: Non-semantic elements
   <div onClick={handleClick}>Submit</div>
   <span onClick={navigate}>Next Page</span>
   
   // If using div: add tabIndex + keyboard handler
   <div
     onClick={handleClick}
     onKeyDown={(e) => e.key === 'Enter' && handleClick()}
     tabIndex={0}
     role="button"
   >
     Submit
   </div>
   ```

5. **Respect prefers-reduced-motion:**
   ```typescript
   // ✅ GOOD: Check user preference
   const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   
   <motion.div
     animate={prefersReducedMotion ? {} : { opacity: 1 }}
     transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.5 }}
   >
     Content
   </motion.div>
   
   // Or use Framer Motion's MotionConfig
   import { MotionConfig } from 'framer-motion';
   
   <MotionConfig reducedMotion="user">
     {/* All child animations respect prefers-reduced-motion */}
   </MotionConfig>
   ```

6. **Test with axe DevTools:**
   - Install axe DevTools (Chrome extension)
   - Run scan on page
   - Fix errors (not just warnings)

**Detection:**
- axe DevTools scan reveals 10+ errors
- Screen reader test (use NVDA on Windows, VoiceOver on Mac)
- Keyboard-only navigation (try navigating with Tab key only)
- Lighthouse audit includes accessibility checks

---

## Moderate Pitfalls

### Pitfall 5: Bloated Dependencies (Slow Builds, Large Bundle)

**What goes wrong:**
- Each small feature adds a library → npm install bloat
- `node_modules/` becomes 500MB+
- Build takes 2+ minutes
- Bundle size > 200kB gzipped
- Page load > 3 seconds

**Why it happens:**
- "Just add a library for X" for every feature
- Not checking bundle size before adding deps
- No tree-shaking configured

**Prevention:**
- Check bundle size: https://bundlephobia.com/
- Use `npm ls` to audit dependencies
- Prefer vanilla JS or smaller libraries
- Example: date picker with 100kB library vs native `<input type="date">`

**Recommendation for this project:**
- ✅ framer-motion (~25kB)
- ✅ react-hook-form (~6kB)
- ✅ @emailjs/browser (~10kB)
- ❌ Don't add: Redux, Zustand, date pickers, carousels (build your own)

---

### Pitfall 6: Analytics Overkill (Privacy + Performance Hit)

**What goes wrong:**
- Multiple analytics libraries (Google Analytics + Mixpanel + Hotjar)
- Each one loads 50–100kB of JS
- Bundle bloats; page load slows
- Privacy concerns (trackers send data to third parties)
- GDPR non-compliance (require explicit consent)

**Why it happens:**
- Marketing wants Google Analytics, Product wants Mixpanel, Design wants Hotjar
- No prioritization

**Prevention for MVP:**
- Use **only** Vercel Analytics (built-in, free, lightweight)
- Track: page views, form submissions, errors
- Upgrade to Posthog or Mixpanel in v2 if needed

---

### Pitfall 7: Hero Image Too Large (Kills Page Load)

**What goes wrong:**
- Hero image is 5MB PNG
- Page takes 8+ seconds to load
- 50%+ of users bounce before seeing anything
- Core Web Vitals fail

**Why it happens:**
- Designer exports high-res image for print
- No compression before upload
- No lazy loading or format conversion

**Prevention:**
1. **Compress images:**
   - ImageOptim (Mac)
   - TinyPNG/TinyJPG (online)
   - Squoosh (Google tool)
   - Target: < 200kB for hero image

2. **Use modern formats:**
   - AVIF (best, 20–30% smaller than WebP)
   - WebP (30–40% smaller than PNG/JPG)
   - PNG/JPG (fallback)

3. **Lazy load:**
   ```typescript
   <picture>
     <source srcSet="/hero.avif" type="image/avif" />
     <source srcSet="/hero.webp" type="image/webp" />
     <img src="/hero.jpg" alt="..." loading="eager" /> {/* Eager for hero */}
   </picture>
   ```

---

## Minor Pitfalls

### Pitfall 8: Copy Doesn't Match Brand Tone

**Detection:** Copy is formal/stuffy, but brand is "cheeky & playful"  
**Fix:** Have copywriter review before launch; iterate copy during design phase

### Pitfall 9: No 404 / Error Page

**Detection:** User navigates to invalid URL → blank page or React error  
**Fix:** Create 404.tsx; set up redirect in vercel.json

### Pitfall 10: SEO Meta Tags Missing

**Detection:** Share link on Twitter → shows no preview or generic preview  
**Fix:** Add Open Graph tags (og:title, og:description, og:image) via react-helmet-async

### Pitfall 11: CTA Button Too Small or Hidden

**Detection:** Users scroll past CTA or can't see it  
**Fix:** Large, sticky button on mobile; multiple CTAs on page

### Pitfall 12: Form Success State Unclear

**Detection:** User submits email → nothing visible happens → tries again  
**Fix:** Show success message, disable form, optional confetti animation

---

## Phase-Specific Warnings

| Phase | Topic | Likely Pitfall | Mitigation |
|-------|-------|----------------|-----------|
| **Planning** | Technology Choice | Choose Next.js instead of Vite (unnecessary complexity) | Use Vite for landing page; save Next.js for full app |
| **Planning** | Scope Creep | Add e-commerce, user accounts, blog in MVP | Stick to landing page MVP; defer features to v2 |
| **Design** | Animations | Over-animate; make page feel slow | Animate sparingly; test on real devices early |
| **Design** | Color Contrast | Design low-contrast buttons (looks good, fails accessibility) | Validate WCAG AA during design, not after dev |
| **Dev** | Build Tool | Set up unnecessarily complex build pipeline | Use Vite; keep simple |
| **Dev** | Dependencies | Add every npm package that looks useful | Be selective; audit bundle size |
| **Testing** | Mobile Testing | Only test on Chrome DevTools | Test on real iPhone + Android |
| **Testing** | Accessibility | Skip a11y testing (consider v2) | Test keyboard nav + screen reader in dev |
| **Launch** | Deployment | Deploy to static host without SPA routing support | Use Vercel or Netlify (both handle SPA routing) |
| **Launch** | Email Capture | Don't test EmailJS integration before launch | Test form end-to-end; verify email arrives |
| **Post-Launch** | Monitoring | No error tracking; silent failures go undetected | Use Sentry or Vercel Analytics; set up alerts |

---

## Quick Checklist: Pre-Launch

Before deploying to production:

- [ ] **Performance:** Lighthouse audit ≥ 90 on mobile
- [ ] **Images:** All images < 200kB each; WebP format
- [ ] **Animations:** Smooth 60fps on iPhone 11 (test on real device)
- [ ] **Mobile:** Responsive on 375px–2560px widths
- [ ] **Forms:** Email form tested end-to-end; email arrives
- [ ] **Accessibility:** WCAG AA contrast; semantic HTML; keyboard nav works
- [ ] **SEO:** OG tags; unique title/description; canonical URL
- [ ] **Errors:** No console errors; Sentry set up (optional)
- [ ] **Env Vars:** .env.local excluded from git; .env.example committed
- [ ] **Analytics:** Vercel Analytics enabled

---

## Sources

- **Performance Pitfalls:** https://web.dev/performance/
- **Animation Performance:** https://www.framer.com/motion/ (performance guide)
- **Accessibility:** https://www.w3.org/WAI/WCAG21/quickref/
- **EmailJS Troubleshooting:** https://www.emailjs.com/docs/
- **Image Optimization:** https://web.dev/image-optimization/
- **Common React Mistakes:** https://react.dev/learn/keeping-components-pure
