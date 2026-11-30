"use client";

import { motion } from "framer-motion";
import { Lock, Plus, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { getMorphTransition, useSafeReducedMotion } from "@/lib/motion";

interface ProjectSquircleCardProps {
  project: ProjectItem;
  index: number;
  total: number;
  /** Verdadeiro quando o projeto está 100% enquadrado (>= 95% no desktop) ou em mobile */
  canOpen: boolean;
  /** Verdadeiro quando os 3 pop-ups deste projeto estão abertos */
  isOpen: boolean;
  onToggle: () => void;
}

/**
 * F11 — Card Curvilíneo de Projeto (ProjectSquircleCard)
 * Caixa quadrada com bordas arredondadas (24px) inspirada em jackiehu.design.
 * O clique só dispara os 3 pop-ups quando canOpen === true (F12).
 */
export function ProjectSquircleCard({
  project,
  index,
  total,
  canOpen,
  isOpen,
  onToggle,
}: ProjectSquircleCardProps) {
  const prefersReducedMotion = useSafeReducedMotion();
  const transition = getMorphTransition(prefersReducedMotion);

  const folio = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  const isInteractive = canOpen || isOpen;

  const handleClick = () => {
    if (!isInteractive) return;
    onToggle();
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-disabled={!isInteractive}
      aria-expanded={isOpen}
      aria-label={
        isOpen
          ? `Fechar os 3 destaques do projeto ${project.name}`
          : isInteractive
            ? `Abrir os 3 destaques do projeto ${project.name}`
            : `Enquadre o projeto ${project.name} por completo para abrir os 3 destaques`
      }
      whileHover={
        isInteractive && !prefersReducedMotion ? { y: -3, scale: 1.01 } : undefined
      }
      whileTap={
        isInteractive && !prefersReducedMotion ? { scale: 0.98 } : undefined
      }
      transition={transition}
      className={`group relative flex aspect-square w-full max-w-[300px] flex-col justify-between rounded-[24px] border bg-[var(--surface-card)] p-5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink-primary)] sm:max-w-[320px] sm:p-6 md:max-w-[280px] lg:max-w-[300px] xl:max-w-[320px] ${
        isOpen
          ? "cursor-pointer border-[var(--ink-primary)] shadow-[0_18px_46px_rgba(20,20,19,0.12)]"
          : isInteractive
            ? "cursor-pointer border-[var(--border-subtle)] shadow-[0_10px_30px_rgba(20,20,19,0.06)] hover:border-[var(--ink-primary)]/45 hover:shadow-[0_16px_40px_rgba(20,20,19,0.1)]"
            : "cursor-not-allowed border-[var(--border-subtle)]/70 opacity-75"
      }`}
    >
      {/* Topo do card: índice e estado de clique */}
      <div className="flex w-full items-center justify-between gap-2">
        <span className="tabular-nums text-xs font-medium tracking-[0.18em] text-[var(--ink-secondary)] uppercase">
          Projeto {folio}
        </span>
        <span
          className={`inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${
            isOpen
              ? "border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-cream)]"
              : isInteractive
                ? "border-[var(--border-subtle)] bg-[var(--bg-cream)] text-[var(--ink-primary)] group-hover:border-[var(--ink-primary)]/40"
                : "border-[var(--border-subtle)]/70 bg-[var(--bg-cream)]/60 text-[var(--ink-secondary)]"
          }`}
          aria-hidden="true"
        >
          {isOpen ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : isInteractive ? (
            <Plus
              className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90"
              strokeWidth={1.5}
            />
          ) : (
            <Lock className="h-3.5 w-3.5" strokeWidth={1.5} />
          )}
        </span>
      </div>

      {/* Centro do card: título em CAIXA ALTA e resumo curto */}
      <div className="my-auto py-4">
        <h2 className="text-2xl leading-[1.12] font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] uppercase sm:text-3xl">
          {project.name}
        </h2>
        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-[var(--ink-secondary)]">
          {project.shortSummary}
        </p>
      </div>

      {/* Base do card: instrução clara do gate de visibilidade */}
      <div className="flex items-center justify-between border-t border-[var(--border-subtle)]/80 pt-3.5 text-[11px] font-medium tracking-[0.12em] uppercase">
        <span
          className={
            isInteractive
              ? "text-[var(--ink-primary)]"
              : "text-[var(--ink-secondary)]"
          }
        >
          {isOpen
            ? "3 destaques abertos"
            : isInteractive
              ? "Clique para abrir 3 destaques"
              : "Enquadre 100% para abrir"}
        </span>
      </div>
    </motion.button>
  );
}
