"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import gsap from "gsap";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, RotateCcw } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useScrollEngine } from "@/components/engine/ScrollEngineContext";
import { useSafeReducedMotion } from "@/lib/motion";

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
 * - Fusão editorial: mix-blend-mode: multiply com contraste/opacidade sutis.
 * - Máscara dupla (base do tronco + galhos laterais) na proporção 1270:1600.
 * - Interação poética: clicar no Baobá revela discretamente na lateral direita
 *   a frase de abertura (Tela 01) ou de fechamento (Tela 08) em tipografia fina.
 */
export function BaobaBookendSection({ variant }: BaobaBookendSectionProps) {
  const { isDesktopHorizontal, scrollToSection } = useScrollEngine();
  const prefersReducedMotion = useSafeReducedMotion();
  const isOpening = variant === "opening";

  const [showWhisper, setShowWhisper] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const treeLayerRef = useRef<HTMLDivElement | null>(null);

  const whisperText = isOpening
    ? portfolioData.baobaWhispers.opening
    : portfolioData.baobaWhispers.closing;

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
      className="relative flex min-h-screen w-full flex-col items-center justify-between overflow-hidden px-6 pt-20 pb-8 md:h-dvh md:min-h-0 md:px-14 md:pt-6 md:pb-6"
    >
      {/* Camada orgânica interativa do Baobá */}
      <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center pt-10 pb-10 select-none md:pt-8 md:pb-12">
        <div
          ref={treeLayerRef}
          style={{ transformOrigin: "50% 74%" }}
          className="relative aspect-[1270/1600] h-[74vh] max-w-[94vw] will-change-transform md:h-[82vh]"
        >
          <button
            type="button"
            onClick={() => setShowWhisper((prev) => !prev)}
            aria-expanded={showWhisper}
            aria-label={
              isOpening
                ? "Revelar frase do Baobá de abertura"
                : "Revelar frase do Baobá de fechamento"
            }
            className="pointer-events-auto relative h-full w-full cursor-pointer border-0 bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink-primary)]"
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
          </button>
        </div>
      </div>

      {/* Frase delicada + crédito da obra revelados na lateral direita ao clicar no Baobá */}
      <AnimatePresence>
        {showWhisper && (
          <motion.div
            key={`baoba-whisper-${variant}`}
            initial={{
              opacity: 0,
              x: prefersReducedMotion ? 0 : 10,
            }}
            animate={{ opacity: 1, x: 0 }}
            exit={{
              opacity: 0,
              x: prefersReducedMotion ? 0 : 6,
            }}
            transition={{
              duration: prefersReducedMotion ? 0.15 : 0.45,
              ease: "easeOut",
            }}
            className="pointer-events-none relative z-10 mt-auto mb-4 max-w-[260px] text-center text-xs leading-relaxed font-light tracking-[0.02em] text-[var(--ink-secondary)] md:absolute md:top-1/2 md:right-14 md:my-0 md:max-w-[225px] md:-translate-y-1/2 md:text-right lg:right-20 lg:max-w-[250px]"
          >
            <p>{whisperText}</p>
            <p className="mt-3 text-[11px] font-light text-[var(--ink-secondary)]/80">
              {portfolioData.baobaWhispers.artworkCredit}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cabeçalho editorial discreto */}
      <header className="pointer-events-none relative z-10 flex w-full max-w-6xl items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
        <span className={isOpening ? "md:invisible" : ""}>
          {portfolioData.identity.shortName}
        </span>
        <span>{isOpening ? "01 / 08" : "08 / 08"}</span>
      </header>

      {/* Espaçador central preservando o Baobá em destaque */}
      <div className="pointer-events-none flex-1" aria-hidden="true" />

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
