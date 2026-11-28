"use client";

import Image from "next/image";
import { ArrowRight, RotateCcw } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { useScrollEngine } from "@/components/engine/ScrollEngineContext";

interface BaobaBookendSectionProps {
  variant: "opening" | "closing";
}

/**
 * F02 — Narrativa Circular Baobá (BaobaBookendSection)
 * - opening (Tela 01 — 0%): Abertura orgânica com o Baobá em mix-blend-multiply
 *   e indicação minimalista de início da leitura horizontal.
 * - closing (Tela 08 — 100%): Retorno circular da árvore + botão "Voltar ao Início".
 */
export function BaobaBookendSection({ variant }: BaobaBookendSectionProps) {
  const { scrollToSection } = useScrollEngine();
  const isOpening = variant === "opening";

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-between px-6 pt-20 pb-10 md:h-screen md:min-h-0 md:px-14 md:py-12">
      {/* Cabeçalho editorial discreto */}
      <header className="flex w-full max-w-6xl items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
        <span>{portfolioData.identity.shortName}</span>
        <span>{isOpening ? "01 / 08" : "08 / 08"}</span>
      </header>

      {/* Ilustração central do Baobá fundida sobre o creme via mix-blend-multiply */}
      <div className="relative my-4 flex flex-1 items-center justify-center">
        <div className="relative h-[58vh] w-[82vw] max-w-[540px] md:h-[68vh] md:w-[46vw] md:max-w-[600px]">
          <Image
            src={portfolioData.assets.baoba}
            alt="Ilustração orgânica do Baobá — símbolo de raízes técnicas sólidas e repertório humano"
            fill
            priority={isOpening}
            sizes="(max-width: 768px) 82vw, 46vw"
            className="object-contain mix-blend-multiply select-none"
          />
        </div>
      </div>

      {/* Rodapé interativo com iconografia Apple P&B (strokeWidth 1.5) */}
      <footer className="flex w-full max-w-6xl items-center justify-center">
        {isOpening ? (
          <button
            type="button"
            onClick={() => scrollToSection("02-home")}
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)]/90 px-5 py-2.5 text-xs font-medium tracking-[0.16em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--ink-primary)]/40"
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
            className="group inline-flex cursor-pointer items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)]/90 px-6 py-3 text-xs font-medium tracking-[0.16em] text-[var(--ink-primary)] uppercase transition-colors hover:border-[var(--ink-primary)]/50"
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
