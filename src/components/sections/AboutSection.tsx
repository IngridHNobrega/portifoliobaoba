"use client";

import { DualPersonaPortrait } from "@/components/sections/DualPersonaPortrait";
import { portfolioData } from "@/data/portfolio";

/**
 * Tela 04 — Quem Sou Eu (Técnico) — F14 (EditorialBioColumns & DualPersonaPortrait)
 * Skill 05: Distribui os 8 parágrafos integrais em 3 colunas editoriais horizontais
 * no desktop sem NENHUM container com overflow-y: auto, evitando conflito com o
 * motor de scroll horizontal.
 */
export function AboutSection() {
  const paragraphs = portfolioData.about.paragraphs;
  const col1 = paragraphs.slice(0, 3);
  const col2 = paragraphs.slice(3, 5);
  const col3 = paragraphs.slice(5, 8);

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between px-6 pt-20 pb-10 md:h-screen md:min-h-0 md:w-max md:px-16 md:py-10">
      {/* Cabeçalho editorial */}
      <header className="flex w-full items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
        <span>Quem Sou Eu</span>
        <span>04 / 08</span>
      </header>

      {/* Corpo editorial: Retrato + Título à esquerda e 3 colunas editoriais à direita */}
      <div className="my-8 flex flex-1 flex-col gap-10 md:my-4 md:flex-row md:items-center md:gap-14">
        {/* Coluna de abertura: Título + Dual-Foto */}
        <div className="flex flex-col items-center gap-6 md:w-[340px] md:shrink-0 md:items-start">
          <h2 className="text-center text-2xl leading-[1.15] font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-3xl md:text-left">
            {portfolioData.about.sectionTitle}
          </h2>
          <DualPersonaPortrait />
        </div>

        {/* 3 colunas editoriais lado a lado no fluxo horizontal (zero overflow-y: auto) */}
        <div className="grid grid-cols-1 gap-6 md:w-[1080px] md:shrink-0 md:grid-cols-3 md:gap-9 lg:w-[1200px] lg:gap-10">
          <div className="space-y-4">
            {col1.map((text, idx) => (
              <p
                key={`bio-col1-${idx}`}
                className="text-[13.5px] leading-[1.68] text-[var(--ink-primary)] md:text-[13px] lg:text-[13.5px]"
              >
                {text}
              </p>
            ))}
          </div>

          <div className="space-y-4">
            {col2.map((text, idx) => (
              <p
                key={`bio-col2-${idx}`}
                className="text-[13.5px] leading-[1.68] text-[var(--ink-primary)] md:text-[13px] lg:text-[13.5px]"
              >
                {text}
              </p>
            ))}
          </div>

          <div className="space-y-4">
            {col3.map((text, idx) => (
              <p
                key={`bio-col3-${idx}`}
                className="text-[13.5px] leading-[1.68] text-[var(--ink-primary)] md:text-[13px] lg:text-[13.5px]"
              >
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Rodapé discreto */}
      <footer className="flex w-full items-center justify-between text-[11px] font-medium text-[var(--ink-secondary)]">
        <span>{portfolioData.identity.shortName}</span>
        <span>A tecnologia como meio</span>
      </footer>
    </div>
  );
}
