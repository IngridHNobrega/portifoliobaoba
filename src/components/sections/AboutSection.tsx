"use client";

import { DualPersonaPortrait } from "@/components/sections/DualPersonaPortrait";
import { portfolioData } from "@/data/portfolio";

/**
 * Tela 04 — Quem Sou Eu (Técnico) — F14 (EditorialBioColumns & DualPersonaPortrait)
 * Skill 05: Distribui os 6 parágrafos integrais em 3 colunas editoriais horizontais (2 por coluna)
 * centralizadas verticalmente no enquadramento, sem NENHUM container com overflow-y: auto.
 * - Primeira letra do 1º parágrafo: capitular grande em fonte cursiva (estilo revista).
 * - Demais parágrafos: recuo editorial padrão na primeira linha (indent-8).
 */
export function AboutSection() {
  const paragraphs = portfolioData.about.paragraphs;
  const firstParagraph = paragraphs[0] ?? "";
  const firstLetter = firstParagraph.charAt(0);
  const firstRest = firstParagraph.slice(1);

  const col1Rest = paragraphs.slice(1, 2);
  const col2 = paragraphs.slice(2, 4);
  const col3 = paragraphs.slice(4, 6);

  return (
    <div className="relative flex min-h-screen w-full flex-col justify-between px-6 pt-20 pb-8 md:h-dvh md:min-h-0 md:w-max md:px-16 md:pt-6 md:pb-5">
      {/* Cabeçalho editorial */}
      <header className="flex w-full shrink-0 items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
        <span>Quem Sou Eu</span>
        <span>04 / 08</span>
      </header>

      {/* Corpo editorial centralizado verticalmente no enquadramento */}
      <div className="my-auto flex flex-1 flex-col items-center justify-center gap-7 py-5 md:flex-row md:items-center md:gap-12 md:pt-0 md:pb-3">
        {/* Coluna de abertura: Título + Foto Porta Giratória */}
        <div className="flex flex-col items-center gap-4 md:w-[320px] md:shrink-0 md:items-start">
          <h2 className="text-center text-2xl leading-[1.15] font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[1.75rem] md:text-left">
            {portfolioData.about.sectionTitle}
          </h2>
          <DualPersonaPortrait />
        </div>

        {/* 3 colunas editoriais lado a lado centralizadas verticalmente (zero overflow-y: auto) */}
        <div className="grid grid-cols-1 items-start gap-6 md:w-[1080px] md:shrink-0 md:grid-cols-3 md:gap-9 lg:w-[1200px] lg:gap-10">
          <div className="space-y-3.5">
            {/* 1º parágrafo com capitular cursiva grande estilo revista */}
            <p className="text-justify text-[13.5px] leading-[1.64] text-[var(--ink-primary)] md:text-[13px] lg:text-[13.5px]">
              <span
                style={{ fontFamily: "var(--font-dropcap), cursive" }}
                className="float-left mr-2.5 -mt-1 text-[3.9rem] leading-[0.76] font-normal text-[var(--ink-primary)] select-none"
              >
                {firstLetter}
              </span>
              {firstRest}
            </p>

            {col1Rest.map((text, idx) => (
              <p
                key={`bio-col1-${idx}`}
                className="indent-8 text-justify text-[13.5px] leading-[1.64] text-[var(--ink-primary)] md:text-[13px] lg:text-[13.5px]"
              >
                {text}
              </p>
            ))}
          </div>

          <div className="space-y-3.5">
            {col2.map((text, idx) => (
              <p
                key={`bio-col2-${idx}`}
                className="indent-8 text-justify text-[13.5px] leading-[1.64] text-[var(--ink-primary)] md:text-[13px] lg:text-[13.5px]"
              >
                {text}
              </p>
            ))}
          </div>

          <div className="space-y-3.5">
            {col3.map((text, idx) => (
              <p
                key={`bio-col3-${idx}`}
                className="indent-8 text-justify text-[13.5px] leading-[1.64] text-[var(--ink-primary)] md:text-[13px] lg:text-[13.5px]"
              >
                {text}
              </p>
            ))}
          </div>
        </div>
      </div>

      {/* Rodapé discreto */}
      <footer className="flex w-full shrink-0 items-center justify-between text-[11px] font-medium text-[var(--ink-secondary)]">
        <span>{portfolioData.identity.shortName}</span>
        <span>A tecnologia como meio</span>
      </footer>
    </div>
  );
}
