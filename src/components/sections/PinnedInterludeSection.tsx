"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { useScrollEngine } from "@/components/engine/ScrollEngineContext";
import { portfolioData } from "@/data/portfolio";

/**
 * Tela 05 — Interstício de Frase Estática [Ponto Médio — "Metro 2,5 de 5m"] (F15)
 * No modo horizontal (>= 768px), ocupa 210vw de trilho para criar uma pausa
 * contemplativa fixada de 110vw em z-20 antes de retomar o scroll lateral
 * para os Interesses Pessoais.
 */
export function PinnedInterludeSection() {
  const { isDesktopHorizontal, subscribeScroll } = useScrollEngine();
  const prefersReducedMotion = useReducedMotion();

  const outerRef = useRef<HTMLDivElement | null>(null);
  const pinnedStageRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);

  const enablePinnedPause = isDesktopHorizontal && !prefersReducedMotion;

  useEffect(() => {
    const outer = outerRef.current;
    const stage = pinnedStageRef.current;
    const line = progressLineRef.current;
    if (!outer || !stage) return;

    if (!enablePinnedPause) {
      stage.style.transform = "";
      if (line) {
        line.style.transform = "scaleX(1)";
      }
      return;
    }

    const syncPinPosition = () => {
      const outerRect = outer.getBoundingClientRect();
      const maxPausePx = Math.max(0, outer.offsetWidth - window.innerWidth);
      const pinOffset = Math.min(Math.max(-outerRect.left, 0), maxPausePx);
      const pauseProgress = maxPausePx > 0 ? pinOffset / maxPausePx : 0;

      stage.style.transform = `translate3d(${pinOffset}px, 0, 0)`;
      if (line) {
        line.style.transform = `scaleX(${Math.max(0.06, pauseProgress)})`;
      }
    };

    const rafId = requestAnimationFrame(syncPinPosition);
    const unsubscribe = subscribeScroll(syncPinPosition);
    window.addEventListener("resize", syncPinPosition);

    return () => {
      cancelAnimationFrame(rafId);
      unsubscribe();
      window.removeEventListener("resize", syncPinPosition);
      stage.style.transform = "";
    };
  }, [enablePinnedPause, subscribeScroll]);

  return (
    <div
      ref={outerRef}
      className={`relative w-full md:h-screen ${
        enablePinnedPause ? "md:w-[210vw]" : "md:w-screen"
      }`}
    >
      <div
        ref={pinnedStageRef}
        className="relative z-20 flex min-h-screen w-full flex-col items-center justify-between px-6 pt-20 pb-10 md:h-screen md:min-h-0 md:w-screen md:px-16 md:py-12 md:will-change-transform"
      >
        {/* Cabeçalho editorial */}
        <header className="flex w-full max-w-5xl items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
          <span>Pausa Contemplativa</span>
          <span>05 / 08</span>
        </header>

        {/* Bloco central da citação */}
        <div className="my-10 flex max-w-4xl flex-1 flex-col items-center justify-center text-center">
          <Quote
            className="mb-6 h-7 w-7 text-[var(--ink-primary)] opacity-80"
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <blockquote className="text-xl leading-[1.48] font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-2xl md:text-3xl lg:text-[2.1rem]">
            &ldquo;{portfolioData.interludeQuote.text}&rdquo;
          </blockquote>

          <p className="mt-8 text-xs font-medium tracking-[0.16em] text-[var(--ink-secondary)] uppercase sm:text-sm">
            — {portfolioData.interludeQuote.author}
          </p>
        </div>

        {/* Linha fina de progresso da pausa contemplativa */}
        <footer className="flex w-full max-w-5xl flex-col items-center gap-2.5">
          <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[var(--border-subtle)]">
            <div
              ref={progressLineRef}
              className="h-full w-full origin-left bg-[var(--ink-primary)] will-change-transform"
              style={{ transform: "scaleX(0.06)" }}
            />
          </div>
          <span className="text-[11px] font-medium tracking-[0.14em] text-[var(--ink-secondary)] uppercase">
            Do técnico ao humano
          </span>
        </footer>
      </div>
    </div>
  );
}
