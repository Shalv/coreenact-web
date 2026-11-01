import { useReducedMotion } from "motion/react";

/**
 * Shared motion vocabulary.
 * ---------------------------------------------------------------------------
 * Every animated element in the site reads its curves from here, so a change
 * to the feel of the interface is one edit rather than a hunt through
 * components. The curves mirror the CSS custom properties declared in
 * src/index.css (@theme), which keeps CSS transitions and motion-driven
 * animations on the same timing language.
 */

export const EASE = {
  premium: [0.22, 1, 0.36, 1] as const,
  glide: [0.16, 0.84, 0.24, 1] as const,
  spring: [0.34, 1.56, 0.64, 1] as const,
  exit: [0.4, 0, 0.2, 1] as const,
};

export const SPRING = {
  soft: { type: "spring", stiffness: 140, damping: 22, mass: 0.9 },
  snappy: { type: "spring", stiffness: 320, damping: 26, mass: 0.7 },
  gentle: { type: "spring", stiffness: 90, damping: 20, mass: 1 },
} as const;

/** Direction-aware entrance presets used by <Reveal />. */
export const VARIANTS = {
  up: {
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
  },
  blur: {
    initial: { opacity: 0, y: 18, filter: "blur(12px)" },
    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  },
  scale: {
    initial: { opacity: 0, scale: 0.94 },
    animate: { opacity: 1, scale: 1 },
  },
  left: {
    initial: { opacity: 0, x: -32 },
    animate: { opacity: 1, x: 0 },
  },
  right: {
    initial: { opacity: 0, x: 32 },
    animate: { opacity: 1, x: 0 },
  },
  curtain: {
    initial: { opacity: 0, y: 24, scale: 0.995 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -16, scale: 0.995 },
  },
} as const;

export type RevealPreset = keyof typeof VARIANTS;

/** Children arrive as a wave rather than a block. */
export const staggerParent = (stagger = 0.07, delay = 0): Record<string, unknown> => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

export const staggerChild = (preset: RevealPreset = "up"): Record<string, unknown> => ({
  hidden: VARIANTS[preset].initial,
  visible: {
    ...VARIANTS[preset].animate,
    transition: { duration: 0.7, ease: EASE.premium },
  },
});

/** True when the visitor has asked the operating system for less motion. */
export const useMotionReduced = (): boolean => Boolean(useReducedMotion());
