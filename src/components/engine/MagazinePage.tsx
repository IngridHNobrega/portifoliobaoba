"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useScrollEngine } from "@/components/engine/ScrollEngineContext";
import type { SectionId } from "@/types/sections";

interface MagazinePageProps {
  sectionId: SectionId;
  /** Ordem de empilhamento para efeito revista sobreposta */
  leafIndex: number;
  /** Permite seções mais largas que 100vw (ex.: loop de projetos ou colunas) */
  widthMode?: "screen" | "auto";
  className?: string;
  children: ReactNode;
}

/**
 * Folha individual da revista editorial horizontal.
 * Aplica profundidade (z-index progressivo), divisória sutil e sombra de dobra
 * na borda esquerda de entrada no modo horizontal (>= 768px).
 */
export function MagazinePage({
  sectionId,
  leafIndex,
  widthMode = "screen",
  className = "",
  children,
}: MagazinePageProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { registerSection } = useScrollEngine();

  useEffect(() => {
    const node = sectionRef.current;
    registerSection(sectionId, node);
    return () => {
      registerSection(sectionId, null);
    };
  }, [registerSection, sectionId]);

  const widthClass = widthMode === "screen" ? "w-full md:w-screen" : "w-full md:w-auto";
  const overlapLeafClass =
    leafIndex > 0
      ? "border-t border-[var(--border-subtle)]/70 md:border-t-0 md:border-l md:border-[var(--border-subtle)]/80 md:shadow-[-18px_0_44px_rgba(20,20,19,0.055)]"
      : "";

  return (
    <section
      ref={sectionRef}
      id={sectionId}
      data-section-id={sectionId}
      style={{ zIndex: 10 + leafIndex }}
      className={`relative min-h-screen shrink-0 bg-[var(--bg-cream)]/75 md:h-screen md:min-h-0 ${widthClass} ${overlapLeafClass} ${className}`}
    >
      {children}
    </section>
  );
}
