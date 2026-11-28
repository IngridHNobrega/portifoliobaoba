"use client";

import { DualPersonaPortrait } from "@/components/sections/DualPersonaPortrait";
import { portfolioData } from "@/data/portfolio";

/**
 * Tela 04 — Quem Sou Eu (Técnico) — F14 (EditorialBioColumns & DualPersonaPortrait)
 * Skill 05: Distribui os 8 parágrafos integrais em 3 colunas editoriais horizontais
 * centralizadas verticalmente no enquadramento, sem NENHUM container com overflow-y: auto.
 */
export function AboutSection() {
  const paragraphs = portfolioData.about.paragraphs;
  const col1 = paragraphs.slice(0, 3);
  const col2 = paragraphs.slice(3, 5);
  const col3 = paragraphs.slice(5, 8);

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between px-6 pt-20 pb-10 md:h-screen md:min-h-0 md:w-max md:px-16 md:py-8">
      {/* Cabeçalho editorial */}
      <header className="flex w-full items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
        <span>Quem Sou Eu</span>
        <span>04 / 08</span>
      </header>

      {/* Corpo editorial centralizado verticalmente no enquadramento */}
      <div className="my-auto flex flex-col items-center gap-8 py-6 md:flex-row md:items-center md:gap-14 md:py-0">
        {/* Coluna de abertura: Título + Foto Porta Giratória */}
        <div className="flex flex-col items-center gap-5 md:w-[320px] md:shrink-0 md:items-start">
          <h2 className="text-center text-2xl leading-[1.15] font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[1.75rem] md:text-left">
            {portfolioData.about.sectionTitle}
          </h2>
          <DualPersonaPortrait />
        </div>

        {/* 3 colunas editoriais lado a lado centralizadas verticalmente (zero overflow-y: auto) */}
        <div className="grid grid-cols-1 items-start gap-6 md:w-[1080px] md:shrink-0 md:grid-cols-3 md:gap-9 lg:w-[1200px] lg:gap-10">
          <div className="space-y-3.5">
            {col1.map((text, idx) => (
              <p
                key={`bio-col1-${idx}`}
                className="text-[13.5px] leading-[1.62] text-[var(--ink-primary)] md:text-[13px] lg:text-[13.5px]"
              >
                {text}
              </p>
            ))}
          </div>

          <div className="space-y-3.5">
            {col2.map((text, idx) => (
              <p
                key={`bio-col2-${idx}`}
                className="text-[13.5px] leading-[1.62] text-[var(--ink-primary)] md:text-[13px] lg:text-[13.5px]"
              >
                {text}
              </p>
            ))}
          </div>

          <div className="space-y-3.5">
            {col3.map((text, idx) => (
              <p
                key={`bio-col3-${idx}`}
                className="text-[13.5px] leading-[1.62] text-[var(--ink-primary)] md:text-[13px] lg:text-[13.5px]"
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
