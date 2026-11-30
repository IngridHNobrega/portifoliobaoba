"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useScrollEngine } from "@/components/engine/ScrollEngineContext";
import { ProjectSquircleCard } from "@/components/sections/projects/ProjectSquircleCard";
import { ProjectTriPopupLayer } from "@/components/sections/projects/ProjectTriPopupLayer";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

const FULL_VISIBILITY_THRESHOLD = 0.95;
const SCROLL_DISMISS_DELTA_PX = 10;

/**
 * Tela 03 — Projetos de TI (Loop N Folhas de Revista)
 * - F10: Cada projeto ocupa 1 folha de 100vw com sombra de dobra para tela dividida.
 * - F11: ProjectSquircleCard (aspect-square rounded-[24px]) + 4 blocos editoriais.
 * - F12: Gate de visibilidade >= 95% (activeFullProjectId) + 3 pop-ups padronizados.
 * - F13: Qualquer deslocamento > 10px recolhe imediatamente os pop-ups abertos.
 */
export function ProjectsMagazineSection() {
  const { isDesktopHorizontal, scrollY, subscribeScroll } = useScrollEngine();

  const slideRefs = useRef<Map<string, HTMLElement>>(new Map());
  const activeFullProjectRef = useRef<string | null>(null);
  const openedAtScrollYRef = useRef(0);

  const [activeFullProjectId, setActiveFullProjectId] = useState<string | null>(
    null
  );
  const [openProjectId, setOpenProjectId] = useState<string | null>(null);

  const setSlideRef = useCallback((id: string, node: HTMLElement | null) => {
    if (node) {
      slideRefs.current.set(id, node);
    } else {
      slideRefs.current.delete(id);
    }
  }, []);

  // Recalcula visibilityRatio de cada folha de projeto em relação à viewport
  const evaluateFullVisibility = useCallback(() => {
    if (typeof window === "undefined") return;
    const viewportWidth = window.innerWidth;
    if (viewportWidth <= 0) return;

    let fullId: string | null = null;

    for (const project of portfolioData.projects) {
      const el = slideRefs.current.get(project.id);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0) continue;

      const visibleLeft = Math.max(0, rect.left);
      const visibleRight = Math.min(viewportWidth, rect.right);
      const visibleWidth = Math.max(0, visibleRight - visibleLeft);
      const ratio = visibleWidth / rect.width;

      if (ratio >= FULL_VISIBILITY_THRESHOLD) {
        fullId = project.id;
        break;
      }
    }

    if (fullId !== activeFullProjectRef.current) {
      activeFullProjectRef.current = fullId;
      setActiveFullProjectId(fullId);
    }
  }, []);

  // Avalia visibilidade continuamente no scroll e no resize
  useEffect(() => {
    const rafId = requestAnimationFrame(evaluateFullVisibility);
    const unsubscribe = subscribeScroll(() => {
      evaluateFullVisibility();
    });
    window.addEventListener("resize", evaluateFullVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      unsubscribe();
      window.removeEventListener("resize", evaluateFullVisibility);
    };
  }, [evaluateFullVisibility, subscribeScroll]);

  // F13 — Scroll-to-Dismiss: deslocamento > 10px fecha os 3 pop-ups imediatamente
  useEffect(() => {
    if (!openProjectId) return;

    const unsubscribe = subscribeScroll((currentScrollY) => {
      if (
        Math.abs(currentScrollY - openedAtScrollYRef.current) >
        SCROLL_DISMISS_DELTA_PX
      ) {
        setOpenProjectId(null);
      }
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenProjectId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      unsubscribe();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [openProjectId, subscribeScroll]);

  const handleToggleProject = useCallback(
    (project: ProjectItem) => {
      if (openProjectId === project.id) {
        setOpenProjectId(null);
        return;
      }

      // Skill 03: no modo horizontal, bloqueia clique se não estiver 100% visível (>= 95%)
      if (isDesktopHorizontal && activeFullProjectId !== project.id) {
        return;
      }

      openedAtScrollYRef.current = scrollY;
      setOpenProjectId(project.id);
    },
    [activeFullProjectId, isDesktopHorizontal, openProjectId, scrollY]
  );

  const openProject =
    portfolioData.projects.find((item) => item.id === openProjectId) ?? null;

  const totalProjects = portfolioData.projects.length;

  return (
    <div className="flex w-full flex-col md:h-dvh md:w-max md:flex-row md:flex-nowrap">
      {portfolioData.projects.map((project, index) => {
        const canOpen = !isDesktopHorizontal || activeFullProjectId === project.id;
        const isOpen = openProjectId === project.id;

        return (
          <article
            key={project.id}
            ref={(node) => setSlideRef(project.id, node)}
            data-project-id={project.id}
            style={{ zIndex: 10 + index }}
            className={`relative flex min-h-screen w-full shrink-0 flex-col justify-between bg-[var(--bg-cream)]/80 px-6 pt-20 pb-8 md:h-dvh md:min-h-0 md:w-screen md:px-14 md:pt-6 md:pb-5 ${
              index > 0
                ? "border-t border-[var(--border-subtle)]/80 md:border-t-0 md:border-l md:border-[var(--border-subtle)]/85 md:shadow-[-18px_0_44px_rgba(20,20,19,0.055)]"
                : ""
            }`}
          >
            {/* Cabeçalho editorial da folha de projeto */}
            <header className="mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
              <span>Projetos de TI</span>
              <span className="tabular-nums">
                03 · {String(index + 1).padStart(2, "0")} /{" "}
                {String(totalProjects).padStart(2, "0")}
              </span>
            </header>

            {/* Corpo editorial: Card quadrado curvilíneo (esquerda) + 4 blocos (direita) */}
            <div className="mx-auto my-5 grid w-full max-w-6xl flex-1 grid-cols-1 items-center gap-7 md:my-2 md:min-h-0 md:grid-cols-[minmax(240px,285px)_1fr] md:gap-8 md:pb-2 lg:grid-cols-[minmax(260px,305px)_1fr] xl:grid-cols-[minmax(280px,325px)_1fr] xl:gap-10">
              <div className="flex justify-center md:justify-start">
                <ProjectSquircleCard
                  project={project}
                  index={index}
                  total={totalProjects}
                  canOpen={canOpen}
                  isOpen={isOpen}
                  onToggle={() => handleToggleProject(project)}
                />
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:gap-3.5 lg:gap-4">
                <div className="rounded-2xl border border-[var(--border-subtle)]/90 bg-[var(--surface-card)]/85 p-3.5 md:px-4 md:py-3.5 lg:p-4">
                  <h3 className="text-[11px] font-bold tracking-[0.18em] text-[var(--ink-secondary)] uppercase">
                    Problema
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-[13px]">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--border-subtle)]/90 bg-[var(--surface-card)]/85 p-3.5 md:px-4 md:py-3.5 lg:p-4">
                  <h3 className="text-[11px] font-bold tracking-[0.18em] text-[var(--ink-secondary)] uppercase">
                    Onde atuei
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-[13px]">
                    {project.myRole}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--border-subtle)]/90 bg-[var(--surface-card)]/85 p-3.5 md:px-4 md:py-3.5 lg:p-4">
                  <h3 className="text-[11px] font-bold tracking-[0.18em] text-[var(--ink-secondary)] uppercase">
                    Dificuldades
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-[13px]">
                    {project.difficulties}
                  </p>
                </div>

                <div className="rounded-2xl border border-[var(--border-subtle)]/90 bg-[var(--surface-card)]/85 p-3.5 md:px-4 md:py-3.5 lg:p-4">
                  <h3 className="text-[11px] font-bold tracking-[0.18em] text-[var(--ink-secondary)] uppercase">
                    Como foi resolvido
                  </h3>
                  {project.comparison ? (
                    <div className="mt-1.5 space-y-2 text-xs leading-relaxed">
                      <p className="font-semibold text-[var(--ink-primary)]">
                        Pergunta: &ldquo;{project.comparison.question}&rdquo;
                      </p>
                      <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-cream)]/85 p-2.5">
                          <span className="block text-[10px] font-bold tracking-[0.12em] text-[var(--click-sage)] uppercase">
                            {project.comparison.withRagLabel}
                          </span>
                          <p className="mt-1 text-[11.5px] text-[var(--ink-primary)]">
                            &ldquo;{project.comparison.withRagAnswer}&rdquo;
                          </p>
                        </div>
                        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-cream)]/55 p-2.5">
                          <span className="block text-[10px] font-bold tracking-[0.12em] text-[var(--click-peach)] uppercase">
                            {project.comparison.withoutRagLabel}
                          </span>
                          <p className="mt-1 text-[11.5px] text-[var(--ink-secondary)]">
                            &ldquo;{project.comparison.withoutRagAnswer}&rdquo;
                          </p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-primary)] sm:text-[13px]">
                      {project.solution}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Rodapé editorial com progresso discreto entre projetos */}
            <footer className="mx-auto flex w-full max-w-6xl shrink-0 items-center justify-between text-[11px] font-medium text-[var(--ink-secondary)]">
              <span className="uppercase">{project.name}</span>
              <span>
                {canOpen
                  ? "Clique no card quadrado para ver os 3 destaques"
                  : "Continue rolando para enquadrar o projeto"}
              </span>
            </footer>
          </article>
        );
      })}

      {/* Camada de Pop-up Triplo em z-30 via Portal (F12 + F13) */}
      <ProjectTriPopupLayer
        project={openProject}
        onClose={() => setOpenProjectId(null)}
      />
    </div>
  );
}
