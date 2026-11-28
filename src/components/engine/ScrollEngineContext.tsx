"use client";

import { createContext, useContext } from "react";
import type { SectionId } from "@/types/sections";

export type ScrollListener = (scrollY: number, progress: number) => void;

export interface ScrollEngineContextValue {
  /** Progresso global do trilho editorial (0 a 1) */
  progress: number;
  /** Deslocamento vertical atual em pixels */
  scrollY: number;
  /** Verdadeiro quando o usuário já iniciou o scroll (> 24px) */
  isScrolled: boolean;
  /** Verdadeiro quando o modo revista horizontal (>= 768px) está ativo */
  isDesktopHorizontal: boolean;
  /** Seção atualmente dominante na viewport */
  activeSectionId: SectionId;
  /** Teletransporte direto para qualquer seção 01..08 (F05 / F02) */
  scrollToSection: (id: SectionId) => void;
  /** Registra o nó DOM de uma seção para cálculo de coordenadas */
  registerSection: (id: SectionId, element: HTMLElement | null) => void;
  /** Inscreve ouvinte contínuo de scroll (preparado para F12/F13) */
  subscribeScroll: (listener: ScrollListener) => () => void;
}

export const ScrollEngineContext =
  createContext<ScrollEngineContextValue | null>(null);

export function useScrollEngine(): ScrollEngineContextValue {
  const ctx = useContext(ScrollEngineContext);
  if (!ctx) {
    throw new Error(
      "useScrollEngine deve ser utilizado dentro de <HorizontalMagazineEngine>."
    );
  }
  return ctx;
}
