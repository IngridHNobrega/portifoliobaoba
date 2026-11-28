"use client";

import { useCallback, useState, type PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Globe, Layers } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { getMorphTransition } from "@/lib/motion";

/**
 * Tela 02 — Home Interativa
 * - F07 (InteractiveColorTypography): Nome Completo e Função iniciam em #141413
 *   e alternam suavemente pelas cores oficiais ao passar o mouse por cima (hover),
 *   com suporte acessível a toque/clique em mobile e teclado.
 * - Idiomas exibidos abaixo da função.
 * - F08 (PortfolioStackColophon): Colofão discreto com as tecnologias do portfólio.
 */
export function HomeSection() {
  const palette = portfolioData.home.clickPalette;
  const prefersReducedMotion = useReducedMotion();
  const transition = getMorphTransition(prefersReducedMotion);

  const [nameColorIndex, setNameColorIndex] = useState(0);
  const [roleColorIndex, setRoleColorIndex] = useState(0);

  const cycleNameColor = useCallback(() => {
    setNameColorIndex((prev) => (prev + 1) % palette.length);
  }, [palette.length]);

  const cycleRoleColor = useCallback(() => {
    setRoleColorIndex((prev) => (prev + 1) % palette.length);
  }, [palette.length]);

  const handleNamePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse") {
      cycleNameColor();
    }
  };

  const handleRolePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse") {
      cycleRoleColor();
    }
  };

  const nameColor = palette[nameColorIndex] ?? "#141413";
  const roleColor = palette[roleColorIndex] ?? "#141413";

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-between px-6 pt-20 pb-10 md:h-screen md:min-h-0 md:px-14 md:py-12">
      {/* Cabeçalho editorial discreto */}
      <header className="flex w-full max-w-6xl items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
        <span>{portfolioData.identity.shortName}</span>
        <span>02 / 08</span>
      </header>

      {/* Bloco central — Tipografia interativa (F07) + Idiomas */}
      <div className="my-8 flex w-full max-w-5xl flex-1 flex-col items-center justify-center text-center">
        <motion.button
          type="button"
          onPointerEnter={handleNamePointerEnter}
          onClick={cycleNameColor}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
          transition={transition}
          aria-label="Alternar cor do nome completo"
          className="cursor-pointer rounded-2xl px-3 py-2 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink-primary)]"
        >
          <h1
            style={{ color: nameColor }}
            className="text-4xl leading-[1.06] font-extrabold tracking-[-0.03em] transition-colors duration-300 sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            {portfolioData.identity.fullName}
          </h1>
        </motion.button>

        <motion.button
          type="button"
          onPointerEnter={handleRolePointerEnter}
          onClick={cycleRoleColor}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
          transition={transition}
          aria-label="Alternar cor do título profissional"
          className="mt-5 cursor-pointer rounded-xl px-3 py-1.5 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink-primary)]"
        >
          <p
            style={{ color: roleColor }}
            className="text-sm font-bold tracking-[0.14em] uppercase transition-colors duration-300 sm:text-base md:text-lg"
          >
            {portfolioData.identity.role}
          </p>
        </motion.button>

        {/* Idiomas abaixo da função */}
        <div
          aria-label="Idiomas"
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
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
