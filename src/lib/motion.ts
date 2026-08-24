import { type Transition, type Variants } from "framer-motion";

/**
 * High-framerate deceleration cubic-bezier as strictly mandated by the design tokens:
 * transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.6 }}
 */
export const CINEMATIC_BEZIER = [0.16, 1, 0.3, 1] as const;

export const MOTION_TRANSITION: Transition = {
  ease: [0.16, 1, 0.3, 1],
  duration: 0.6,
};

export const FAST_MOTION_TRANSITION: Transition = {
  ease: [0.16, 1, 0.3, 1],
  duration: 0.35,
};

export const SLOW_MOTION_TRANSITION: Transition = {
  ease: [0.16, 1, 0.3, 1],
  duration: 0.9,
};

export const FADE_UP_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      ease: [0.16, 1, 0.3, 1],
      duration: 0.6,
    },
  },
};

export const STAGGER_CONTAINER_VARIANTS: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const POP_IN_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export const POP_IN_STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const HARD_HOVER_STYLE = {
  transition: "transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s cubic-bezier(0.16, 1, 0.3, 1)",
};
