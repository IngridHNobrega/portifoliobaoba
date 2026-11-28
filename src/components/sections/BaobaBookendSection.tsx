"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowRight, RotateCcw } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useScrollEngine } from "@/components/engine/ScrollEngineContext";

interface BaobaBookendSectionProps {
  variant: "opening" | "closing";
}

/**
 * Máscara vertical multi-stop: dissolve suavemente a base do tronco
 * em transparência total na altura do botão CTA.
 */
const TRUNK_FADE_MASK =
  "linear-gradient(to bottom, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 1) 66%, rgba(0, 0, 0, 0.72) 78%, rgba(0, 0, 0, 0.24) 89%, rgba(0, 0, 0, 0) 98%)";

/**
 * Máscara horizontal multi-stop: dissolve suavemente os cortes retos
 * das pontas dos galhos laterais (esquerdo e direito) da imagem original.
 */
const BRANCHES_SIDE_FADE_MASK =
  "linear-gradient(to right, rgba(0, 0, 0, 0) 0%, rgba(0, 0, 0, 0.35) 5%, rgba(0, 0, 0, 0.82) 11%, rgba(0, 0, 0, 1) 17%, rgba(0, 0, 0, 1) 83%, rgba(0, 0, 0, 0.82) 89%, rgba(0, 0, 0, 0.35) 95%, rgba(0, 0, 0, 0) 100%)";

const VERTICAL_MASK_STYLE: CSSProperties = {
  maskImage: TRUNK_FADE_MASK,
  WebkitMaskImage: TRUNK_FADE_MASK,
  maskSize: "100% 100%",
  WebkitMaskSize: "100% 100%",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
};

const HORIZONTAL_MASK_STYLE: CSSProperties = {
  maskImage: BRANCHES_SIDE_FADE_MASK,
  WebkitMaskImage: BRANCHES_SIDE_FADE_MASK,
  maskSize: "100% 100%",
  WebkitMaskSize: "100% 100%",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
};

/**
 * F02 — Narrativa Circular Baobá (BaobaBookendSection)
 * - Fusão editorial: mix-blend-mode: multiply com contraste/opacidade sutis
 *   para integrar o desenho à textura creme (#F4EFE6).
 * - Máscara composta (vertical + horizontal) ajustada exatamente à proporção
 *   real da imagem (1270:1600), dissolvendo tanto a base do tronco quanto os
 *   cortes retos dos galhos laterais.
 * - Respiro amplo no topo e expansão suave no scroll lateral.
 */
export function BaobaBookendSection({ variant }: BaobaBookendSectionProps) {
  const { isDesktopHorizontal, scrollToSection } = useScrollEngine();
  const isOpening = variant === "opening";

  const containerRef = useRef<HTMLDivElement | null>(null);
  const treeLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const treeLayer = treeLayerRef.current;
    if (!container || !treeLayer) return;

    if (!isDesktopHorizontal) {
      treeLayer.style.transform = "";
      return;
    }

    const syncTreeGrowth = () => {
      const rect = container.getBoundingClientRect();
      const vw = window.innerWidth || 1;

      if (isOpening) {
        const leaveProgress = Math.min(Math.max(-rect.left / vw, 0), 1);
        const scale = 1 + leaveProgress * 0.44;
        const shiftX = leaveProgress * 9;
        treeLayer.style.transform = `translate3d(${shiftX}%, 0, 0) scale(${scale})`;
      } else {
        const enterProgress = Math.min(Math.max(1 - rect.left / vw, 0), 1);
        const scale = 0.88 + enterProgress * 0.14;
        treeLayer.style.transform = `translate3d(0, 0, 0) scale(${scale})`;
      }
    };

    syncTreeGrowth();
    gsap.ticker.add(syncTreeGrowth);

    return () => {
      gsap.ticker.remove(syncTreeGrowth);
      treeLayer.style.transform = "";
    };
  }, [isDesktopHorizontal, isOpening]);

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden px-6 pt-20 pb-10 md:h-screen md:min-h-0 md:px-14 md:py-12"
    >
      {/* Camada orgânica do Baobá: proporção exata 1270:1600 para máscaras precisas na base e nas laterais */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center pt-14 pb-8 select-none md:pt-16 md:pb-10"
      >
        <div
          ref={treeLayerRef}
          style={{ transformOrigin: "50% 74%" }}
          className="relative aspect-[1270/1600] h-[74vh] max-w-[94vw] will-change-transform md:h-[82vh]"
        >
          {/* Máscara 1: dissolve suavemente a base do tronco */}
          <div style={VERTICAL_MASK_STYLE} className="relative h-full w-full">
            {/* Máscara 2: dissolve suavemente os cortes retos dos galhos laterais */}
            <div
              style={HORIZONTAL_MASK_STYLE}
              className="relative h-full w-full"
            >
              <Image
                src={portfolioData.assets.baoba}
                alt="Ilustração orgânica do Baobá integrada ao papel editorial"
                fill
                loading={isOpening ? "eager" : "lazy"}
                sizes="(max-width: 768px) 94vw, 680px"
                className="object-contain object-center opacity-[0.9] contrast-[1.06] mix-blend-multiply select-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Cabeçalho editorial discreto (em desktop na Tela 01 evita colidir com a sidebar expandida) */}
      <header className="relative z-10 flex w-full max-w-6xl items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
        <span className={isOpening ? "md:invisible" : ""}>
          {portfolioData.identity.shortName}
        </span>
        <span>{isOpening ? "01 / 08" : "08 / 08"}</span>
      </header>

      {/* Espaçador central preservando o Baobá em destaque */}
      <div className="flex-1" aria-hidden="true" />

      {/* Rodapé CTA emergindo suavemente abaixo da base dissolvida do tronco */}
      <footer className="relative z-10 flex w-full max-w-6xl items-center justify-center pb-1">
        {isOpening ? (
          <button
            type="button"
            onClick={() => scrollToSection("02-home")}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)]/90 px-6 py-2.5 text-xs font-medium tracking-[0.16em] text-[var(--ink-primary)] uppercase shadow-[0_8px_24px_rgba(20,20,19,0.06)] backdrop-blur-md transition-all duration-300 hover:border-[var(--ink-primary)]/45 hover:bg-[var(--surface-card)]"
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
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)]/90 px-6 py-3 text-xs font-medium tracking-[0.16em] text-[var(--ink-primary)] uppercase shadow-[0_8px_24px_rgba(20,20,19,0.06)] backdrop-blur-md transition-all duration-300 hover:border-[var(--ink-primary)]/50 hover:bg-[var(--surface-card)]"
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
