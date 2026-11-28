import type { Transition } from "framer-motion";

/**
 * F06 — Sistema Global de Morphismo (SharedElementMorphism)
 * Física calibrada (AGENTS.md Skill 02): molas precisas sem efeito gelatina.
 */
export const MORPH_SPRING: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 30,
  mass: 0.8,
};

export const REDUCED_TRANSITION: Transition = {
  duration: 0.15,
  ease: "easeOut",
};

export function getMorphTransition(prefersReducedMotion: boolean | null): Transition {
  return prefersReducedMotion ? REDUCED_TRANSITION : MORPH_SPRING;
}
