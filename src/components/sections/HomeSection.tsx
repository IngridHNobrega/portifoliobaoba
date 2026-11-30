"use client";

import { useState, type PointerEvent } from "react";
import { Globe, Layers } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

const HOVER_ACCENT_COLORS = [
  "#E07A48", // Pêssego (--click-peach)
  "#7C6AE6", // Lavanda (--click-lavender)
  "#3B82F6", // Céu (--click-sky)
  "#2E9B73", // Sálvia (--click-sage)
] as const;

const INK_BLACK = "#141413";

/**
 * Tela 02 — Home Interativa
 * - F07 (InteractiveColorTypography): Cada palavra do Nome Completo e cada segmento
 *   da Função permanece em preto (#141413) por padrão e assume sua cor exclusiva da
 *   paleta oficial somente enquanto o mouse passa sobre aquela palavra/segmento
 *   (com suporte a toque/clique no mobile).
 * - Idiomas exibidos abaixo da função.
 * - F08 (PortfolioStackColophon): Colofão discreto com as tecnologias do portfólio.
 */
export function HomeSection() {
  const nameWords = portfolioData.identity.fullName.split(" ");
  const roleParts = portfolioData.identity.role.split(" / ");

  const [hoveredWordIndex, setHoveredWordIndex] = useState<number | null>(null);
  const [tappedWordIndex, setTappedWordIndex] = useState<number | null>(null);

  const [hoveredRoleIndex, setHoveredRoleIndex] = useState<number | null>(null);
  const [tappedRoleIndex, setTappedRoleIndex] = useState<number | null>(null);

  const handleWordEnter =
    (index: number) => (event: PointerEvent<HTMLSpanElement>) => {
      if (event.pointerType === "mouse") {
        setHoveredWordIndex(index);
      }
    };

  const handleWordLeave = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === "mouse") {
      setHoveredWordIndex(null);
    }
  };

  const handleRoleEnter =
    (index: number) => (event: PointerEvent<HTMLSpanElement>) => {
      if (event.pointerType === "mouse") {
        setHoveredRoleIndex(index);
      }
    };

  const handleRoleLeave = (event: PointerEvent<HTMLSpanElement>) => {
    if (event.pointerType === "mouse") {
      setHoveredRoleIndex(null);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-between px-6 pt-20 pb-8 md:h-dvh md:min-h-0 md:px-14 md:pt-6 md:pb-6">
      {/* Cabeçalho editorial discreto */}
      <header className="flex w-full max-w-6xl items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
        <span>{portfolioData.identity.shortName}</span>
        <span>02 / 08</span>
      </header>

      {/* Bloco central — Tipografia interativa por palavra no hover (F07) + Idiomas */}
      <div className="my-6 flex w-full max-w-5xl flex-1 flex-col items-center justify-center text-center md:my-2 md:pb-4">
        <h1 className="flex flex-wrap items-center justify-center gap-x-[0.32em] gap-y-1 text-4xl leading-[1.08] font-extrabold tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-[4.25rem]">
          {nameWords.map((word, index) => {
            const isHighlighted =
              hoveredWordIndex === index || tappedWordIndex === index;
            const accentColor =
              HOVER_ACCENT_COLORS[index % HOVER_ACCENT_COLORS.length];

            return (
              <span
                key={`${word}-${index}`}
                onPointerEnter={handleWordEnter(index)}
                onPointerLeave={handleWordLeave}
                onClick={() =>
                  setTappedWordIndex((prev) => (prev === index ? null : index))
                }
                style={{ color: isHighlighted ? accentColor : INK_BLACK }}
                className="cursor-pointer transition-colors duration-250 select-none"
              >
                {word}
              </span>
            );
          })}
        </h1>

        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-sm font-bold tracking-[0.14em] uppercase sm:text-base md:text-lg">
          {roleParts.map((part, index) => {
            const isHighlighted =
              hoveredRoleIndex === index || tappedRoleIndex === index;
            const accentColor =
              HOVER_ACCENT_COLORS[(index + 1) % HOVER_ACCENT_COLORS.length];

            return (
              <span key={part} className="inline-flex items-center gap-2.5">
                <span
                  onPointerEnter={handleRoleEnter(index)}
                  onPointerLeave={handleRoleLeave}
                  onClick={() =>
                    setTappedRoleIndex((prev) => (prev === index ? null : index))
                  }
                  style={{ color: isHighlighted ? accentColor : INK_BLACK }}
                  className="cursor-pointer transition-colors duration-250 select-none"
                >
                  {part}
                </span>
                {index < roleParts.length - 1 && (
                  <span
                    className="text-[var(--ink-secondary)]/60"
                    aria-hidden="true"
                  >
                    /
                  </span>
                )}
              </span>
            );
          })}
        </p>

        {/* Idiomas abaixo da função */}
        <div
          aria-label="Idiomas"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          <span
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)]/85"
            aria-hidden="true"
          >
            <Globe
              className="h-4 w-4 text-[var(--ink-primary)]"
              strokeWidth={1.5}
            />
          </span>
          {portfolioData.home.languages.map((language) => (
            <span
              key={language}
              className="rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)]/85 px-4 py-1.5 text-xs font-medium text-[var(--ink-primary)] sm:text-[13px]"
            >
              {language}
            </span>
          ))}
        </div>
      </div>

      {/* Rodapé — F08 (PortfolioStackColophon) */}
      <footer className="flex w-full max-w-6xl items-center justify-center border-t border-[var(--border-subtle)]/70 pt-5">
        <div className="inline-flex flex-wrap items-center justify-center gap-2 text-center text-xs font-medium text-[var(--ink-secondary)]">
          <Layers
            className="h-3.5 w-3.5 shrink-0 text-[var(--ink-primary)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span>{portfolioData.home.stackColophon}</span>
        </div>
      </footer>
    </div>
  );
}
