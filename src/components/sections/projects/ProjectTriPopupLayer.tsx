"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Image as ImageIcon, X } from "lucide-react";
import type { PopupItem, ProjectItem } from "@/data/portfolio";
import { getMorphTransition, useSafeReducedMotion } from "@/lib/motion";

interface ProjectTriPopupLayerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

const subscribeNoop = () => () => {};
const getIsClient = () => true;
const getIsServer = () => false;

const CARD_TILTS = [-1.4, 0.7, 1.3] as const;

function getDomainLabel(url: string): string {
  try {
    const parsed = new URL(url);
    return parsed.hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function PopupCardContent({
  item,
  projectName,
}: {
  item: PopupItem;
  projectName: string;
}) {
  if (item.kind === "image") {
    return (
      <div className="flex h-full flex-col">
        <div
          className={`relative h-44 w-full overflow-hidden rounded-2xl border border-[var(--border-subtle)]/80 sm:h-48 ${
            item.isIllustration
              ? "bg-[var(--bg-cream)]/60"
              : "bg-[var(--bg-cream)]"
          }`}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(max-width: 768px) 86vw, 320px"
            className={
              item.isIllustration
                ? "object-contain p-10 select-none"
                : "object-contain p-2 select-none"
            }
          />
        </div>
        <p className="mt-3 text-xs leading-snug font-medium text-[var(--ink-primary)]">
          {item.caption}
        </p>
      </div>
    );
  }

  if (item.kind === "backlog") {
    return (
      <div className="flex h-full flex-col justify-between">
        <div className="flex h-44 w-full flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-cream)]/60 px-4 text-center sm:h-48">
          <ImageIcon
            className="h-6 w-6 text-[var(--ink-primary)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <span className="text-[11px] font-medium tracking-[0.14em] text-[var(--ink-secondary)] uppercase">
            Backlog visual
          </span>
        </div>
        <p className="mt-3 text-xs leading-snug font-medium text-[var(--ink-secondary)]">
          {item.caption}
        </p>
      </div>
    );
  }

  // kind === "link"
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full min-h-[212px] flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-cream)]/75 p-5 transition-colors hover:border-[var(--ink-primary)]/45 hover:bg-[var(--bg-cream)]"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="text-[11px] font-medium tracking-[0.16em] text-[var(--ink-secondary)] uppercase">
          Link do projeto
        </span>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight
            className="h-4 w-4 text-[var(--ink-primary)]"
            strokeWidth={1.5}
            aria-hidden="true"
          />
        </span>
      </div>

      <div className="my-4">
        <p className="text-base leading-snug font-extrabold tracking-[-0.02em] text-[var(--ink-primary)]">
          {item.label}
        </p>
        <p className="mt-1.5 text-xs text-[var(--ink-secondary)]">
          {projectName}
        </p>
      </div>

      <span className="truncate text-[11px] font-medium text-[var(--ink-secondary)]">
        {getDomainLabel(item.url)}
      </span>
    </a>
  );
}

/**
 * F12 — Pop-up Triplo Condicional (ClickGatedTriPopup) em z-30
 * F13 — Container pointer-events-none para nunca travar o scroll-to-dismiss
 * Renderiza exatamente 3 pop-ups padronizados com stagger de 45ms.
 */
export function ProjectTriPopupLayer({
  project,
  onClose,
}: ProjectTriPopupLayerProps) {
  const isClient = useSyncExternalStore(subscribeNoop, getIsClient, getIsServer);
  const prefersReducedMotion = useSafeReducedMotion();
  const baseTransition = getMorphTransition(prefersReducedMotion);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <div
          key={project.id}
          role="dialog"
          aria-modal="false"
          aria-label={`Destaques do projeto ${project.name}`}
          className="pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-end p-4 pb-6 sm:p-8 md:justify-center"
        >
          {/* Botão flutuante discreto de fechar */}
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
            transition={baseTransition}
            className="pointer-events-auto mb-3 flex items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)]/95 px-4 py-2 shadow-[0_10px_28px_rgba(20,20,19,0.1)] backdrop-blur-md"
          >
            <span className="text-xs font-bold tracking-[0.12em] text-[var(--ink-primary)] uppercase">
              {project.name}
            </span>
            <span
              className="h-3 w-px bg-[var(--border-subtle)]"
              aria-hidden="true"
            />
            <span className="hidden text-[11px] text-[var(--ink-secondary)] sm:inline">
              Role para recolher
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label={`Fechar pop-ups de ${project.name}`}
              className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-cream)]"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </motion.div>

          {/* Exatamente 3 pop-ups simultâneos com stagger de 45ms */}
          <div className="grid w-full max-w-5xl grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
            {project.popups.map((popupItem, idx) => {
              const tilt = prefersReducedMotion ? 0 : CARD_TILTS[idx] ?? 0;
              return (
                <motion.div
                  key={`${project.id}-popup-${idx}`}
                  initial={{
                    opacity: 0,
                    scale: prefersReducedMotion ? 1 : 0.9,
                    y: prefersReducedMotion ? 0 : 28,
                    rotate: prefersReducedMotion ? 0 : tilt * 1.4,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    rotate: tilt,
                  }}
                  exit={{
                    opacity: 0,
                    scale: prefersReducedMotion ? 1 : 0.92,
                    y: prefersReducedMotion ? 0 : 18,
                  }}
                  transition={{
                    ...baseTransition,
                    delay: prefersReducedMotion ? 0 : idx * 0.045,
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : { rotate: 0, y: -4, scale: 1.01 }
                  }
                  className="pointer-events-auto rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)]/96 p-4 shadow-[0_20px_50px_rgba(20,20,19,0.14)] backdrop-blur-md"
                >
                  <PopupCardContent
                    item={popupItem}
                    projectName={project.name}
                  />
                </motion.div>
              );
            })}
          </div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
