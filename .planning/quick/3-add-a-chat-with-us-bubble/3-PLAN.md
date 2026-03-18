---
phase: quick
plan: 3
type: execute
wave: 1
depends_on: []
files_modified:
  - src/components/ChatBubble.tsx
  - src/App.tsx
autonomous: true
must_haves:
  truths:
    - Chat bubble floats fixed at bottom-right of viewport
    - Bubble has hover and tap interactions
    - Clicking bubble opens chat or triggers action
    - Animation is smooth (Framer Motion)
  artifacts:
    - path: src/components/ChatBubble.tsx
      provides: Floating chat bubble component
    - path: src/App.tsx
      provides: Integration point for chat bubble
  key_links:
    - from: App.tsx
      to: ChatBubble.tsx
      via: Component import and render
---

## Objective

Add a floating "Chat with Us" bubble to the Lungi landing page. The bubble will appear fixed at the bottom-right corner, providing visitors an easy way to reach out for questions about lungis.

**Purpose:** Improve visitor engagement and reduce friction for potential customers who have questions
**Output:** Floating chat bubble component integrated into the main App

## Context

@.planning/STATE.md

**Existing patterns to follow:**
- Framer Motion for animations (already in use for scroll-triggered reveals)
- Tailwind 4 for styling (atomic CSS pattern)
- Mobile-first responsive design
- WCAG AA accessibility standards

**Design context from prior work:**
- Color scheme: Based on lungi fabrics (likely warm, vibrant tones)
- Animation style: Subtle, performant (transform/opacity only)
- Positioning: Fixed elements already established (sticky navbar pattern)

## Tasks

<task type="auto">
  <name>Task 1: Create ChatBubble component</name>
  <files>src/components/ChatBubble.tsx</files>
  <action>
    Create a floating chat bubble component at src/components/ChatBubble.tsx:
    
    - Fixed position at bottom-right (bottom-6 right-6 on mobile, bottom-8 right-8 on desktop)
    - Circular button with chat/message icon (Lucide-react MessageCircle or similar)
    - Size: 56px (w-14 h-14) for easy tap target
    - Background: Primary brand color (use existing color from design system)
    - White icon for contrast
    - Shadow for elevation (shadow-lg)
    - Framer Motion hover scale effect (scale: 1.1 on hover)
    - Click handler that opens mailto: link OR external chat URL
    - Accessibility: aria-label="Chat with us", focus-visible ring
    - Z-index above all content (z-50)
    
    For MVP: Link to mailto:support@lungi.com or WhatsApp link. Keep it simple — no complex chat widget.
  </action>
  <verify>
    <automated>grep -q "ChatBubble" src/components/ChatBubble.tsx && echo "Component exists"</automated>
  </verify>
  <done>ChatBubble.tsx exists with floating button, icon, hover animation, and click handler</done>
</task>

<task type="auto">
  <name>Task 2: Integrate ChatBubble into App</name>
  <files>src/App.tsx</files>
  <action>
    Import and render ChatBubble component in App.tsx:
    
    - Add import: `import { ChatBubble } from './components/ChatBubble'`
    - Place <ChatBubble /> at the end of the main container (after all sections, before closing div)
    - Ensure it's outside any relative/overflow-hidden containers so fixed positioning works
    - Verify no z-index conflicts with existing navbar (navbar likely z-40, bubble z-50)
  </action>
  <verify>
    <automated>grep -q "ChatBubble" src/App.tsx && echo "Integration exists"</automated>
  </verify>
  <done>ChatBubble is imported and rendered in App.tsx, visible on all pages</done>
</task>

<task type="auto">
  <name>Task 3: Verify mobile responsiveness and animation</name>
  <files>src/components/ChatBubble.tsx</files>
  <action>
    Test and refine the chat bubble:
    
    - Verify tap target is at least 44x44px (accessibility requirement)
    - Ensure bubble doesn't overlap footer content on scroll
    - Test animation: Hover should scale smoothly (spring animation preferred)
    - Check mobile: Bottom spacing accounts for safe areas (iOS home indicator)
    - Optional: Add entrance animation (slide up + fade in on page load)
    
    Run dev server and visually confirm:
    - Bubble appears at bottom-right
    - Hover/tap animation works
    - Click opens expected action
  </action>
  <verify>
    <automated>npm run dev &amp; sleep 3 &amp; curl -s http://localhost:5173 | head -20</automated>
  </verify>
  <done>Bubble is visible, animated, accessible, and functional on both mobile and desktop</done>
</task>

## Verification

- [ ] Chat bubble renders at bottom-right corner
- [ ] Icon is clearly visible (MessageCircle or chat icon)
- [ ] Hover/tap animation is smooth (Framer Motion)
- [ ] Click action works (mailto link or external chat)
- [ ] Accessible: proper aria-label, keyboard focusable
- [ ] Mobile-friendly: large tap target, safe area respected

## Success Criteria

1. **Visual:** Floating circular button at bottom-right with chat icon
2. **Interaction:** Hover scales up, click opens communication channel
3. **Accessibility:** Screen reader label, keyboard focus ring
4. **Performance:** Animation uses transform/opacity only (GPU-friendly)
5. **Mobile:** Positioned correctly on small screens, no overlap issues

## Output

After completion, update `.planning/quick/3-add-a-chat-with-us-bubble/SUMMARY.md` with what was implemented.
