"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  PanelLeftClose,
} from "lucide-react";
import { useScrollEngine } from "@/components/engine/ScrollEngineContext";
import { BrasiliaLiveClock } from "@/components/navigation/BrasiliaLiveClock";
import { portfolioData } from "@/data/portfolio";
import { getMorphTransition } from "@/lib/motion";
import { PORTFOLIO_SECTIONS, type SectionId } from "@/types/sections";

const SIDEBAR_ITEMS = PORTFOLIO_SECTIONS.filter((item) => item.showInSidebar);

/**
 * F03 — Barra Lateral Auto-Ocultável (AutoHideSidebar)
 * F04 — Relógio Vivo de Brasília integrado na Zona 1
 * F05 — Teletransporte por Seção (DirectAnchorJump) na Zona 2
 * F06 — Morphismo contínuo via Framer Motion <LayoutGroup> + layoutId
 */
export function AutoHideSidebar() {
  const {
    activeSectionId,
    isDesktopHorizontal,
    isScrolled,
    scrollY,
    scrollToSection,
    subscribeScroll,
  } = useScrollEngine();

  const prefersReducedMotion = useReducedMotion();
  const transition = getMorphTransition(prefersReducedMotion);

  const [manualOpen, setManualOpen] = useState(false);
  const [manualDismissedAtTop, setManualDismissedAtTop] = useState(false);
  const openedAtScrollYRef = useRef(0);

  const isExpanded = manualOpen
    ? true
    : isDesktopHorizontal && !isScrolled && !manualDismissedAtTop;

  const openSidebar = useCallback(() => {
    openedAtScrollYRef.current = scrollY;
    setManualDismissedAtTop(false);
    setManualOpen(true);
  }, [scrollY]);

  const closeSidebar = useCallback(() => {
    setManualOpen(false);
    if (isDesktopHorizontal && !isScrolled) {
      setManualDismissedAtTop(true);
    }
  }, [isDesktopHorizontal, isScrolled]);

  // Recolhe automaticamente ao retomar scroll após abertura manual (> 36px)
  useEffect(() => {
    if (!manualOpen) return;
    return subscribeScroll((currentY) => {
      if (Math.abs(currentY - openedAtScrollYRef.current) > 36) {
        setManualOpen(false);
      }
    });
  }, [manualOpen, subscribeScroll]);

  // Reabilita exibição automática no topo quando usuário retorna ao 0%
  useEffect(() => {
    if (!isScrolled && manualDismissedAtTop) {
      return subscribeScroll((currentY) => {
        if (currentY <= 4) {
          setManualDismissedAtTop(false);
        }
      });
    }
    return undefined;
  }, [isScrolled, manualDismissedAtTop, subscribeScroll]);

  // Fecha com tecla Escape
  useEffect(() => {
    if (!manualOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setManualOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [manualOpen]);

  const handleJump = (sectionId: SectionId) => {
    scrollToSection(sectionId);
    setManualOpen(false);
    setManualDismissedAtTop(false);
  };

  const socialLinks = [
    {
      label: "GitHub",
      href: portfolioData.contact.githubUrl,
      icon: Github,
      external: true,
    },
    {
      label: "LinkedIn",
      href: portfolioData.contact.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    {
      label: "Instagram",
      href: portfolioData.contact.instagramUrl,
      icon: Instagram,
      external: true,
    },
    {
      label: "E-mail",
      href: `mailto:${portfolioData.contact.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <LayoutGroup id="editorial-sidebar">
      {/* Sensor discreto na borda esquerda (desktop) para reabrir quando oculta */}
      {!isExpanded && (
        <div
          aria-hidden="true"
          onMouseEnter={openSidebar}
          className="fixed top-0 left-0 z-40 hidden h-screen w-4 md:block"
        />
      )}

      {/* Backdrop leve apenas quando aberta manualmente em overlay/mobile */}
      <AnimatePresence>
        {manualOpen && (
          <motion.div
            key="sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeSidebar}
            className="fixed inset-0 z-40 bg-[var(--ink-primary)]/10 backdrop-blur-[2px]"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Camada principal de navegação em z-50 */}
      <div className="pointer-events-none fixed top-5 left-5 z-50 md:top-6 md:left-6">
        {isExpanded ? (
          <motion.aside
            key="sidebar-expanded"
            layoutId={prefersReducedMotion ? undefined : "sidebar-shell"}
            transition={transition}
            aria-label="Navegação principal do portfólio"
            className="pointer-events-auto flex h-[calc(100vh-2.5rem)] w-[240px] flex-col justify-between rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)]/95 p-5 shadow-[0_14px_40px_rgba(20,20,19,0.08)] backdrop-blur-md md:h-[calc(100vh-3rem)]"
          >
            {/* ZONA 1 (TOPO): Monograma + Relógio Vivo de Brasília + Recolher */}
            <div className="space-y-3 border-b border-[var(--border-subtle)]/80 pb-4">
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleJump("01-abertura-baoba")}
                  className="cursor-pointer text-left text-xs font-extrabold tracking-[0.18em] text-[var(--ink-primary)] uppercase"
                >
                  {portfolioData.identity.shortName}
                </button>
                <button
                  type="button"
                  onClick={closeSidebar}
                  aria-label="Recolher barra lateral"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-cream)]"
                >
                  <PanelLeftClose
                    className="h-4 w-4"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
              </div>
              <BrasiliaLiveClock />
            </div>

            {/* ZONA 2 (MEIO): Links de salto direto com indicador morphado */}
            <nav
              aria-label="Seções do portfólio"
              className="my-4 flex flex-1 flex-col justify-center gap-1"
            >
              {SIDEBAR_ITEMS.map((item) => {
                const isActive = activeSectionId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleJump(item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className="relative flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors"
                  >
                    {isActive && (
                      <motion.span
                        layoutId={
                          prefersReducedMotion
                            ? undefined
                            : "sidebar-active-indicator"
                        }
                        transition={transition}
                        className="absolute inset-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-cream)]"
                      />
                    )}
                    <span
                      className={`relative z-10 ${
                        isActive
                          ? "font-bold text-[var(--ink-primary)]"
                          : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                      }`}
                    >
                      {item.label}
                    </span>
                    <span className="relative z-10 tabular-nums text-[11px] text-[var(--ink-secondary)]">
                      {item.folio}
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* ZONA 3 (BASE): Redes sociais em iconografia Apple P&B (strokeWidth 1.5) */}
            <div className="border-t border-[var(--border-subtle)]/80 pt-4">
              <div className="flex items-center justify-between gap-2">
                {socialLinks.map(({ label, href, icon: Icon, external }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    title={label}
                    whileHover={prefersReducedMotion ? undefined : { y: -1.5 }}
                    whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
                    transition={transition}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-transparent text-[var(--ink-primary)] transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-cream)]"
                  >
                    <Icon
                      className="h-4 w-4 text-[var(--ink-primary)]"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.aside>
        ) : (
          <motion.button
            key="sidebar-compact"
            type="button"
            layoutId={prefersReducedMotion ? undefined : "sidebar-shell"}
            transition={transition}
            onClick={openSidebar}
            aria-label="Abrir barra lateral de navegação"
            aria-expanded={false}
            whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
            className="pointer-events-auto inline-flex cursor-pointer items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)]/92 px-4 py-2.5 shadow-[0_8px_24px_rgba(20,20,19,0.08)] backdrop-blur-md transition-colors hover:border-[var(--ink-primary)]/35"
          >
            <Menu
              className="h-4 w-4 text-[var(--ink-primary)]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span className="text-[11px] font-bold tracking-[0.16em] text-[var(--ink-primary)] uppercase">
              Menu
            </span>
            <span
              className="hidden h-3 w-px bg-[var(--border-subtle)] sm:inline-block"
              aria-hidden="true"
            />
            <span className="hidden sm:inline-block">
              <BrasiliaLiveClock compact />
            </span>
          </motion.button>
        )}
      </div>
    </LayoutGroup>
  );
}
