"use client";

import { useEffect, useState } from "react";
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

export function getMorphTransition(
  prefersReducedMotion: boolean | null
): Transition {
  return prefersReducedMotion ? REDUCED_TRANSITION : MORPH_SPRING;
}

/**
 * Hook hydration-safe para prefers-reduced-motion:
 * Retorna sempre false no SSR e na 1ª hidratação (eliminando hydration mismatch
 * no React 19 / Next.js 16) e sincroniza após montagem no cliente.
 */
export function useSafeReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    const rafId = requestAnimationFrame(sync);
    mq.addEventListener("change", sync);
    return () => {
      cancelAnimationFrame(rafId);
      mq.removeEventListener("change", sync);
    };
  }, []);

  return reduced;
}
