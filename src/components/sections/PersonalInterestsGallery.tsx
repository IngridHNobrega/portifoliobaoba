"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  BookOpen,
  CakeSlice,
  Compass,
  Drama,
  Palette,
  type LucideIcon,
} from "lucide-react";
import { portfolioData, type InterestCategory } from "@/data/portfolio";
import { getMorphTransition, useSafeReducedMotion } from "@/lib/motion";

const INTEREST_ICONS: Record<InterestCategory["id"], LucideIcon> = {
  "arte-pintura": Palette,
  "escrita-leitura": BookOpen,
  viagem: Compass,
  teatro: Drama,
  confeitaria: CakeSlice,
};

function PhotoGrid({ category }: { category: InterestCategory }) {
  const prefersReducedMotion = useSafeReducedMotion();
  const transition = getMorphTransition(prefersReducedMotion);
  const count = category.photos.length;

  // 1 foto (Pintura, Teatro): retrato editorial em destaque
  if (count === 1) {
    const photo = category.photos[0];
    return (
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { y: -3 }}
        transition={transition}
        className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-[22px] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[0_12px_32px_rgba(20,20,19,0.07)] md:h-[58vh] md:w-[360px] md:max-w-none"
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 768px) 90vw, 360px"
          className="object-cover select-none"
        />
      </motion.div>
    );
  }

  // 3 fotos (Confeitaria): trio horizontal elegante
  if (count === 3) {
    return (
      <div className="grid w-full grid-cols-1 gap-3.5 sm:grid-cols-3 md:h-[58vh] md:w-[680px]">
        {category.photos.map((photo) => (
          <motion.div
            key={photo.src}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            transition={transition}
            className="relative aspect-[3/4] overflow-hidden rounded-[20px] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[0_10px_28px_rgba(20,20,19,0.06)] md:aspect-auto md:h-full"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 90vw, 220px"
              className="object-cover select-none"
            />
          </motion.div>
        ))}
      </div>
    );
  }

  // 4 fotos (Escrita e Leitura): grade editorial 2x2
  if (count === 4) {
    return (
      <div className="grid w-full grid-cols-2 gap-3.5 md:h-[60vh] md:w-[560px] md:grid-rows-2">
        {category.photos.map((photo) => (
          <motion.div
            key={photo.src}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            transition={transition}
            className="relative aspect-[4/3] overflow-hidden rounded-[20px] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[0_10px_26px_rgba(20,20,19,0.06)] md:aspect-auto md:h-full"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 46vw, 270px"
              className="object-cover select-none"
            />
          </motion.div>
        ))}
      </div>
    );
  }

  // 7 fotos (Viagem): mosaico editorial em 2 fileiras no fluxo horizontal
  return (
    <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 md:h-[62vh] md:w-[860px] md:grid-cols-4 md:grid-rows-2">
      {category.photos.map((photo, idx) => (
        <motion.div
          key={photo.src}
          whileHover={prefersReducedMotion ? undefined : { y: -2 }}
          transition={transition}
          className={`relative aspect-[4/5] overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[0_10px_24px_rgba(20,20,19,0.06)] md:aspect-auto md:h-full ${
            idx === 0 ? "col-span-2 md:col-span-2" : ""
          }`}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 768px) 46vw, 260px"
            className="object-cover select-none"
          />
        </motion.div>
      ))}
    </div>
  );
}

/**
 * Tela 06 — Galeria de Interesses Pessoais (F16)
 * Retomada do scroll lateral após a Frase Estática apresentando:
 * Arte & Pintura, Escrita e Leitura, Viagem, Teatro e Confeitaria
 * com fotos reais e iconografia Apple P&B (strokeWidth 1.5).
 */
export function PersonalInterestsGallery() {
  const total = portfolioData.interests.length;

  return (
    <div className="flex w-full flex-col md:h-dvh md:w-max md:flex-row md:flex-nowrap">
      {portfolioData.interests.map((category, index) => {
        const Icon = INTEREST_ICONS[category.id];
        return (
          <article
            key={category.id}
            className={`relative flex min-h-screen w-full shrink-0 flex-col justify-between bg-[var(--bg-cream)]/80 px-6 pt-20 pb-8 md:h-dvh md:min-h-0 md:w-max md:px-14 md:pt-6 md:pb-5 ${
              index > 0
                ? "border-t border-[var(--border-subtle)]/80 md:border-t-0 md:border-l md:border-[var(--border-subtle)]/80 md:shadow-[-14px_0_36px_rgba(20,20,19,0.045)]"
                : ""
            }`}
          >
            {/* Cabeçalho editorial */}
            <header className="flex w-full items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
              <span>Interesses Pessoais</span>
              <span className="tabular-nums">
                06 · {String(index + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
            </header>

            {/* Spread da categoria: texto editorial + galeria de fotos reais */}
            <div className="my-6 flex flex-1 flex-col items-start gap-7 md:my-2 md:flex-row md:items-center md:gap-10 md:pb-2">
              <div className="flex w-full max-w-md flex-col gap-4 md:w-[300px] md:shrink-0">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-card)]">
                  <Icon
                    className="h-5 w-5 text-[var(--ink-primary)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <h2 className="text-2xl leading-[1.12] font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-3xl">
                  {category.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {category.description}
                </p>
              </div>

              <div className="flex w-full justify-center md:w-auto md:justify-start">
                <PhotoGrid category={category} />
              </div>
            </div>

            {/* Rodapé editorial */}
            <footer className="flex w-full items-center justify-between text-[11px] font-medium text-[var(--ink-secondary)]">
              <span>{category.title}</span>
              <span className="tabular-nums">
                {category.photos.length}{" "}
                {category.photos.length === 1 ? "registro" : "registros"}
              </span>
            </footer>
          </article>
        );
      })}
    </div>
  );
}
