"use client";

import Image from "next/image";
import { Quote } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

/**
 * Tela 05 — Interstício de Frase Estática [Ponto Médio] (F15)
 * - Folha pura de exatamente 100vw (zero espaço bege extra antes ou depois).
 * - Pausa contemplativa na timeline GSAP do HorizontalMagazineEngine.
 * - Mini Baobá centralizado no topo (livre da área do botão Menu) + respiro lateral
 *   idêntico em pixels à esquerda (Página 4) e à direita (Página 6).
 */
export function PinnedInterludeSection() {
  return (
    <div className="relative z-20 flex min-h-screen w-full flex-col items-center justify-between px-8 pt-20 pb-8 md:h-dvh md:min-h-0 md:px-[3cm] md:pt-6 md:pb-6">
      {/* Cabeçalho editorial com mini Baobá no canto superior esquerdo */}
      <header className="mx-auto flex w-full max-w-5xl shrink-0 items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
        <div
          className="relative h-10 w-10 shrink-0"
          aria-label="Símbolo Baobá"
        >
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

      {/* Bloco central da citação: respiro exatamente simétrico (esquerda === direita) e centro vertical elevado */}
      <div
        data-testid="interlude-quote-box"
        className="mx-auto flex w-full max-w-[780px] flex-1 flex-col items-center justify-center py-6 text-center md:py-0 md:pb-6"
      >
        <Quote
          className="mb-3.5 h-6 w-6 text-[var(--ink-primary)] opacity-80"
          strokeWidth={1.5}
          aria-hidden="true"
        />

        <blockquote className="text-xl leading-[1.45] font-bold tracking-[-0.025em] text-[var(--ink-primary)] sm:text-2xl md:text-[1.85rem] lg:text-[2rem]">
          &ldquo;{portfolioData.interludeQuote.text}&rdquo;
        </blockquote>

        <p className="mt-4 text-xs font-medium tracking-[0.16em] text-[var(--ink-secondary)] uppercase sm:text-sm">
          — {portfolioData.interludeQuote.author}
        </p>
      </div>

      {/* Linha fina de progresso controlada via --interlude-progress pela timeline GSAP */}
      <footer className="mx-auto flex w-full max-w-5xl shrink-0 flex-col items-center gap-2 pt-2">
        <div className="h-[2px] w-40 overflow-hidden rounded-full bg-[var(--border-subtle)]">
          <div
            className="h-full w-full origin-left bg-[var(--ink-primary)] will-change-transform"
            style={{ transform: "scaleX(var(--interlude-progress, 0.08))" }}
          />
        </div>
        <span className="text-[11px] font-medium tracking-[0.14em] text-[var(--ink-secondary)] uppercase">
          Do técnico ao humano
        </span>
      </footer>
    </div>
  );
}
