import { useEffect, useState } from 'react';
import type { Transition } from 'framer-motion';

/**
 * Easing curves for animations:
 * Using Framer Motion's built-in spring timing for playful, premium feel
 * - Spring damping: 20 (light bounce)
 * - Spring stiffness: 100 (responsive)
 */

export function useScrollAnimation() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Detect prefers-reduced-motion setting
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Spring timing for playful, premium feel
  const springTransition: Transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.6 };

  const springChildTransition: Transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.5 };

  return {
    prefersReducedMotion,
    // Entrance animation for sections
    enterAnimation: {
      initial: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 },
      whileInView: { opacity: 1, y: 0 },
      transition: springTransition,
      viewport: { once: true, margin: '0px 0px -100px 0px' },
    },
    // Staggered animation for child items
    staggerContainer: {
      initial: { opacity: 1 },
      whileInView: { opacity: 1 },
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.1,
        delayChildren: prefersReducedMotion ? 0 : 0.2,
      },
      viewport: { once: true, margin: '0px 0px -50px 0px' },
    },
    staggerChild: {
      initial: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
      whileInView: { opacity: 1, y: 0 },
      transition: springChildTransition,
    },
    // Parallax animation for depth effects
    parallaxVariant: {
      initial: { y: 0 },
      animate: { y: 0 },
      exit: { y: 0 },
    },
    // Slow parallax with 50% scroll speed background effect
    slowParallax: {
      initial: { y: 0 },
      animate: (offset: number) => ({
        y: prefersReducedMotion ? 0 : offset * 0.5,
      }),
    },
    // Text reveal with staggered character/line animations
    textReveal: {
      initial: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };
}
