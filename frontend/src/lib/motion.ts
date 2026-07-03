import type { Variants, Transition } from "framer-motion";

/**
 * Motion design system
 * Centralized easings, durations, and variants so every animation on the site
 * shares the same rhythm. All values respect `prefers-reduced-motion` when
 * consumed through the `useReducedMotionSafe` hook.
 */

export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  spring: [0.16, 1, 0.3, 1] as const,
};

export const duration = {
  fast: 0.28,
  base: 0.55,
  slow: 0.85,
};

export const transition = {
  base: { duration: duration.base, ease: ease.out } satisfies Transition,
  fast: { duration: duration.fast, ease: ease.out } satisfies Transition,
  slow: { duration: duration.slow, ease: ease.out } satisfies Transition,
};

/* ---------- Variant primitives ---------- */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: transition.base },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: transition.base },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  show: { opacity: 1, scale: 1, transition: transition.base },
};

export const stagger = (delayChildren = 0, staggerChildren = 0.08): Variants => ({
  hidden: {},
  show: { transition: { delayChildren, staggerChildren } },
});

/* ---------- Interaction presets ---------- */

export const hoverLift = {
  whileHover: { y: -3, transition: transition.fast },
  whileTap: { y: 0, scale: 0.99 },
};

export const hoverGlow = {
  whileHover: { boxShadow: "0 20px 50px -20px color-mix(in oklab, var(--gold) 55%, transparent)" },
  transition: transition.fast,
};

/* ---------- Reduced-motion helpers ---------- */

/** Return a variants object that becomes an instant opacity-only fade when the
 * user prefers reduced motion. Safe to call from client components. */
export function reduceIfNeeded(variants: Variants, reduce: boolean): Variants {
  if (!reduce) return variants;
  return {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 0.01 } },
  };
}
