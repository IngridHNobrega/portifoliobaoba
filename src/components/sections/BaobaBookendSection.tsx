"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useScrollEngine } from "@/components/engine/ScrollEngineContext";

interface BaobaBookendSectionProps {
  variant: "opening" | "closing";
}

/**
 * F02 — Narrativa Circular Baobá (BaobaBookendSection)
 * - Utiliza PNG 100% transparente em traço preto puro (#141413), sem fundo branco.
 * - Ocupa toda a folha editorial e expande os galhos suavemente conforme o usuário
 *   faz scroll lateral (sincronizado a 60fps via gsap.ticker).
 */
export function BaobaBookendSection({ variant }: BaobaBookendSectionProps) {
  const { isDesktopHorizontal, scrollToSection } = useScrollEngine();
  const prefersReducedMotion = useReducedMotion();
  const isOpening = variant === "opening";

  const containerRef = useRef<HTMLDivElement | null>(null);
  const treeLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const treeLayer = treeLayerRef.current;
    if (!container || !treeLayer) return;

    if (!isDesktopHorizontal || prefersReducedMotion) {
      treeLayer.style.transform = "";
      return;
    }

    const syncTreeGrowth = () => {
      const rect = container.getBoundingClientRect();
      const vw = window.innerWidth || 1;

      if (isOpening) {
        // Enquanto a Tela 01 desliza para a esquerda no scroll lateral,
        // o Baobá cresce a partir das raízes e os galhos se expandem lateralmente
        const leaveProgress = Math.min(Math.max(-rect.left / vw, 0), 1);
        const scale = 1 + leaveProgress * 0.48;
        const shiftX = leaveProgress * 10;
        treeLayer.style.transform = `translate3d(${shiftX}%, 0, 0) scale(${scale})`;
      } else {
        // Na Tela 08 (Fechamento), o Baobá desabrocha suavemente ao entrar pela direita
        const enterProgress = Math.min(Math.max(1 - rect.left / vw, 0), 1);
        const scale = 0.86 + enterProgress * 0.18;
        treeLayer.style.transform = `translate3d(0, 0, 0) scale(${scale})`;
      }
    };

    syncTreeGrowth();
    gsap.ticker.add(syncTreeGrowth);

    return () => {
      gsap.ticker.remove(syncTreeGrowth);
      treeLayer.style.transform = "";
    };
  }, [isDesktopHorizontal, isOpening, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden px-6 pt-20 pb-10 md:h-screen md:min-h-0 md:px-14 md:py-12"
    >
      {/* Camada do Baobá em folha cheia, 100% transparente e preto puro (#141413) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-end justify-center select-none"
      >
        <div
          ref={treeLayerRef}
          style={{ transformOrigin: "50% 82%" }}
          className="relative h-[94vh] w-[108vw] will-change-transform md:h-[98vh] md:w-[96vw]"
        >
          <Image
            src={portfolioData.assets.baoba}
            alt="Ilustração em traço preto puro do Baobá ocupando a folha editorial"
            fill
            priority={isOpening}
            sizes="100vw"
            className="object-contain object-bottom select-none"
          />
        </div>
      </div>

      {/* Cabeçalho editorial discreto acima da camada do Baobá */}
      <header className="relative z-10 flex w-full max-w-6xl items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
        <span>{portfolioData.identity.shortName}</span>
        <span>{isOpening ? "01 / 08" : "08 / 08"}</span>
      </header>

      {/* Espaçador central preservando o Baobá limpo em destaque */}
      <div className="flex-1" aria-hidden="true" />

      {/* Rodapé interativo com iconografia Apple P&B (strokeWidth 1.5) */}
      <footer className="relative z-10 flex w-full max-w-6xl items-center justify-center">
        {isOpening ? (
          <button
            type="button"
            onClick={() => scrollToSection("02-home")}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)]/92 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[var(--ink-primary)] uppercase shadow-[0_6px_20px_rgba(20,20,19,0.06)] backdrop-blur-sm transition-colors hover:border-[var(--ink-primary)]/45"
          >
            <span>Explorar portfólio</span>
            <ArrowRight
              className="h-4 w-4 text-[var(--ink-primary)] transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => scrollToSection("01-abertura-baoba")}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)]/92 px-6 py-3 text-xs font-medium tracking-[0.16em] text-[var(--ink-primary)] uppercase shadow-[0_6px_20px_rgba(20,20,19,0.06)] backdrop-blur-sm transition-colors hover:border-[var(--ink-primary)]/50"
          >
            <RotateCcw
              className="h-4 w-4 text-[var(--ink-primary)] transition-transform duration-300 group-hover:-rotate-45"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Voltar ao Início</span>
          </button>
        )}
      </footer>
    </div>
  );
}
