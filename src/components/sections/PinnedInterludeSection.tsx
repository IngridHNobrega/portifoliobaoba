"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { Quote } from "lucide-react";
import { useScrollEngine } from "@/components/engine/ScrollEngineContext";
import { portfolioData } from "@/data/portfolio";

/**
 * Tela 05 — Interstício de Frase Estática [Ponto Médio] (F15)
 * - Mini Baobá como símbolo no cabeçalho (substituindo o texto anterior).
 * - Respiro de 3cm em cada lado (esquerda e direita) para não colar nas páginas adjacentes.
 * - Pausa contemplativa sincronizada frame a frame no gsap.ticker sem gap excessivo.
 */
export function PinnedInterludeSection() {
  const { isDesktopHorizontal } = useScrollEngine();
  const prefersReducedMotion = useReducedMotion();

  const outerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pinnedStageRef = useRef<HTMLDivElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);

  const enablePinnedPause = isDesktopHorizontal && !prefersReducedMotion;

  useEffect(() => {
    const track = trackRef.current;
    const stage = pinnedStageRef.current;
    const line = progressLineRef.current;
    if (!track || !stage) return;

    if (!enablePinnedPause) {
      stage.style.transform = "";
      if (line) {
        line.style.transform = "scaleX(1)";
      }
      return;
    }

    const syncPinPosition = () => {
      const trackRect = track.getBoundingClientRect();
      const maxPausePx = Math.max(0, track.offsetWidth - stage.offsetWidth);
      const pinOffset = Math.min(Math.max(-trackRect.left, 0), maxPausePx);
      const pauseProgress = maxPausePx > 0 ? pinOffset / maxPausePx : 0;

      stage.style.transform = `translate3d(${pinOffset}px, 0, 0)`;
      if (line) {
        line.style.transform = `scaleX(${Math.max(0.08, pauseProgress)})`;
      }
    };

    syncPinPosition();
    gsap.ticker.add(syncPinPosition);
    window.addEventListener("resize", syncPinPosition);

    return () => {
      gsap.ticker.remove(syncPinPosition);
      window.removeEventListener("resize", syncPinPosition);
      stage.style.transform = "";
    };
  }, [enablePinnedPause]);

  return (
    <div
      ref={outerRef}
      className="relative w-full md:h-screen md:w-auto md:px-[3cm]"
    >
      <div
        ref={trackRef}
        className={`relative w-full md:h-screen ${
          enablePinnedPause ? "md:w-[128vw]" : "md:w-screen"
        }`}
      >
        <div
          ref={pinnedStageRef}
          className="relative z-20 flex min-h-screen w-full flex-col items-center justify-center px-6 pt-20 pb-14 md:h-screen md:min-h-0 md:w-screen md:px-20 md:py-0 md:will-change-transform"
        >
          {/* Cabeçalho editorial com mini Baobá como símbolo */}
          <header className="absolute top-6 right-6 left-6 mx-auto flex max-w-5xl items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase md:top-10 md:right-20 md:left-20">
            <div className="relative h-10 w-10 shrink-0" aria-label="Símbolo Baobá">
              <Image
                src={portfolioData.assets.baoba}
                alt="Mini Baobá"
                fill
                sizes="40px"
                className="object-contain select-none"
              />
            </div>
            <span>05 / 08</span>
          </header>

          {/* Bloco central da citação exatamente no centro vertical da viewport */}
          <div className="flex max-w-4xl flex-col items-center justify-center text-center md:-mt-2">
            <Quote
              className="mb-5 h-6 w-6 text-[var(--ink-primary)] opacity-80"
              strokeWidth={1.5}
              aria-hidden="true"
            />

            <blockquote className="text-xl leading-[1.45] font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-2xl md:text-3xl lg:text-[2rem]">
              &ldquo;{portfolioData.interludeQuote.text}&rdquo;
            </blockquote>

            <p className="mt-6 text-xs font-medium tracking-[0.16em] text-[var(--ink-secondary)] uppercase sm:text-sm">
              — {portfolioData.interludeQuote.author}
            </p>
          </div>

          {/* Linha fina de progresso da pausa contemplativa */}
          <footer className="absolute right-6 bottom-6 left-6 mx-auto flex max-w-5xl flex-col items-center gap-2 md:right-20 md:bottom-10 md:left-20">
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[var(--border-subtle)]">
              <div
                ref={progressLineRef}
                className="h-full w-full origin-left bg-[var(--ink-primary)] will-change-transform"
                style={{ transform: "scaleX(0.08)" }}
              />
            </div>
            <span className="text-[11px] font-medium tracking-[0.14em] text-[var(--ink-secondary)] uppercase">
              Do técnico ao humano
            </span>
          </footer>
        </div>
      </div>
    </div>
  );
}
