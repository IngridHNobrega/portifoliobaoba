"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import Lenis from "lenis";
import {
  ScrollEngineContext,
  type ScrollEngineContextValue,
  type ScrollListener,
} from "@/components/engine/ScrollEngineContext";
import { PORTFOLIO_SECTIONS, type SectionId } from "@/types/sections";

interface HorizontalMagazineEngineProps {
  /** Elementos fixos (ex.: AutoHideSidebar em z-50) fora do container pinado do GSAP */
  overlay?: ReactNode;
  children: ReactNode;
}

const INTERLUDE_PAUSE_VIEWPORT_RATIO = 0.42;

/**
 * F09 — Motor de Scroll Horizontal Revista (HorizontalMagazineEngine)
 * F10 — Visualização em Tela Dividida Contínua (scrub: 0.9, sem snap forçado)
 * F15 — Pausa contemplativa executada na timeline GSAP (sem espaço bege vazio no DOM)
 * F18 (base) — Fallback vertical automático em < 768px via gsap.matchMedia()
 */
export function HorizontalMagazineEngine({
  overlay,
  children,
}: HorizontalMagazineEngineProps) {
  const pinContainerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const horizontalTriggerRef = useRef<ScrollTrigger | null>(null);
  const sectionsMapRef = useRef<Map<SectionId, HTMLElement>>(new Map());
  const listenersRef = useRef<Set<ScrollListener>>(new Set());

  // Métricas da timeline com pausa contemplativa (atualizadas no setup/refresh)
  const timelineMetricsRef = useRef({
    maxX: 1,
    interludeX: 0,
    pausePx: 0,
    totalScroll: 1,
  });

  const [progress, setProgress] = useState(0);
  const [scrollY, setScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isDesktopHorizontal, setIsDesktopHorizontal] = useState(true);
  const [activeSectionId, setActiveSectionId] =
    useState<SectionId>("01-abertura-baoba");

  const progressRef = useRef(0);
  const activeSectionRef = useRef<SectionId>("01-abertura-baoba");
  const isScrolledRef = useRef(false);

  const registerSection = useCallback(
    (id: SectionId, element: HTMLElement | null) => {
      if (element) {
        sectionsMapRef.current.set(id, element);
      } else {
        sectionsMapRef.current.delete(id);
      }
    },
    []
  );

  const subscribeScroll = useCallback((listener: ScrollListener) => {
    listenersRef.current.add(listener);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  const updateActiveSectionHorizontal = useCallback(
    (currentOffsetX: number) => {
      const viewportCenter = currentOffsetX + window.innerWidth * 0.5;
      let matched: SectionId = "01-abertura-baoba";

      for (const meta of PORTFOLIO_SECTIONS) {
        const el = sectionsMapRef.current.get(meta.id);
        if (!el) continue;
        const left = el.offsetLeft;
        const right = left + el.offsetWidth;
        if (viewportCenter >= left && viewportCenter < right) {
          matched = meta.id;
          break;
        }
        if (viewportCenter >= left) {
          matched = meta.id;
        }
      }

      if (matched !== activeSectionRef.current) {
        activeSectionRef.current = matched;
        setActiveSectionId(matched);
      }
    },
    []
  );

  const updateActiveSectionVertical = useCallback((currentY: number) => {
    const viewportMid = currentY + window.innerHeight * 0.4;
    let matched: SectionId = "01-abertura-baoba";

    for (const meta of PORTFOLIO_SECTIONS) {
      const el = sectionsMapRef.current.get(meta.id);
      if (!el) continue;
      if (viewportMid >= el.offsetTop) {
        matched = meta.id;
      }
    }

    if (matched !== activeSectionRef.current) {
      activeSectionRef.current = matched;
      setActiveSectionId(matched);
    }
  }, []);

  const scrollToSection = useCallback((id: SectionId) => {
    const lenis = lenisRef.current;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (id === "01-abertura-baoba") {
      if (lenis) {
        lenis.scrollTo(0, {
          duration: prefersReduced ? 0.01 : 1.1,
          easing: (t) => 1 - Math.pow(1 - t, 3),
        });
      } else {
        window.scrollTo({
          top: 0,
          behavior: prefersReduced ? "auto" : "smooth",
        });
      }
      return;
    }

    const targetEl = sectionsMapRef.current.get(id);
    if (!targetEl) return;

    const st = horizontalTriggerRef.current;
    const track = trackRef.current;

    if (st && track) {
      const { maxX, interludeX, pausePx, totalScroll } =
        timelineMetricsRef.current;
      const clampedX = Math.min(Math.max(targetEl.offsetLeft, 0), maxX);

      let timelineDist = clampedX;
      if (id === "05-frase-estatica") {
        timelineDist = interludeX + pausePx * 0.25;
      } else if (clampedX > interludeX) {
        timelineDist = clampedX + pausePx;
      }

      const targetProgress =
        totalScroll > 0 ? Math.min(Math.max(timelineDist / totalScroll, 0), 1) : 0;
      const targetY = st.start + targetProgress * (st.end - st.start);

      if (lenis) {
        lenis.scrollTo(targetY, {
          duration: prefersReduced ? 0.01 : 1.15,
          easing: (t) => 1 - Math.pow(1 - t, 3),
        });
      } else {
        window.scrollTo({
          top: targetY,
          behavior: prefersReduced ? "auto" : "smooth",
        });
      }
      return;
    }

    // Fallback vertical mobile (< 768px)
    const targetTop = targetEl.offsetTop;
    if (lenis) {
      lenis.scrollTo(targetTop, {
        duration: prefersReduced ? 0.01 : 0.9,
      });
    } else {
      window.scrollTo({
        top: targetTop,
        behavior: prefersReduced ? "auto" : "smooth",
      });
    }
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    const pinContainer = pinContainerRef.current;
    const track = trackRef.current;
    if (!pinContainer || !track) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = new Lenis({
      lerp: prefersReduced ? 1 : 0.09,
      smoothWheel: !prefersReduced,
      wheelMultiplier: 1,
      touchMultiplier: 1.1,
    });
    lenisRef.current = lenis;

    const handleLenisScroll = ({
      scroll,
      limit,
    }: {
      scroll: number;
      limit: number;
    }) => {
      ScrollTrigger.update();

      const nextIsScrolled = scroll > 24;
      if (nextIsScrolled !== isScrolledRef.current) {
        isScrolledRef.current = nextIsScrolled;
        setIsScrolled(nextIsScrolled);
      }

      const fallbackProgress =
        limit > 0 ? Math.min(Math.max(scroll / limit, 0), 1) : 0;
      const effectiveProgress = horizontalTriggerRef.current
        ? progressRef.current
        : fallbackProgress;

      setScrollY(scroll);

      if (!horizontalTriggerRef.current) {
        progressRef.current = fallbackProgress;
        setProgress(fallbackProgress);
        updateActiveSectionVertical(scroll);
      }

      listenersRef.current.forEach((cb) => cb(scroll, effectiveProgress));
    };

    lenis.on("scroll", handleLenisScroll);

    const onTicker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTicker);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        requestAnimationFrame(() => setIsDesktopHorizontal(true));

        const computeMetrics = () => {
          const maxX = Math.max(1, track.scrollWidth - window.innerWidth);
          const interludeEl = sectionsMapRef.current.get("05-frase-estatica");
          const interludeX = interludeEl
            ? Math.min(Math.max(interludeEl.offsetLeft, 0), maxX)
            : 0;
          const pausePx = interludeEl
            ? Math.round(window.innerWidth * INTERLUDE_PAUSE_VIEWPORT_RATIO)
            : 0;
          const totalScroll = Math.max(1, maxX + pausePx);
          timelineMetricsRef.current = {
            maxX,
            interludeX,
            pausePx,
            totalScroll,
          };
          return timelineMetricsRef.current;
        };

        const initial = computeMetrics();
        const afterInterlude = Math.max(0, initial.maxX - initial.interludeX);

        // Timeline de 3 trechos:
        // 1) 01..04 -> entra 05-frase-estatica perfeitamente enquadrada em 100vw
        // 2) Pausa contemplativa real mantendo 05-frase-estatica fixa (zero espaço bege extra!)
        // 3) Retoma 05 -> 06..08
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: pinContainer,
            pin: true,
            scrub: prefersReduced ? 0.1 : 0.9,
            start: "top top",
            end: () => `+=${computeMetrics().totalScroll}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              progressRef.current = self.progress;
              setProgress(self.progress);

              const { interludeX, pausePx, totalScroll } =
                timelineMetricsRef.current;
              const currentScrollPos = self.progress * totalScroll;

              // Atualiza variável CSS de progresso da pausa contemplativa (0..1)
              const interludeEl =
                sectionsMapRef.current.get("05-frase-estatica");
              if (interludeEl) {
                const interludeProgress =
                  pausePx > 0
                    ? Math.min(
                        Math.max((currentScrollPos - interludeX) / pausePx, 0),
                        1
                      )
                    : 1;
                interludeEl.style.setProperty(
                  "--interlude-progress",
                  String(Math.max(0.08, interludeProgress))
                );
              }

              const currentX = Math.abs(
                Number(gsap.getProperty(track, "x")) || 0
              );
              updateActiveSectionHorizontal(currentX);
            },
          },
        });

        if (initial.interludeX > 0 && initial.pausePx > 0) {
          tl.to(track, {
            x: () => -computeMetrics().interludeX,
            duration: initial.interludeX,
          })
            .to(track, {
              x: () => -computeMetrics().interludeX,
              duration: initial.pausePx,
            })
            .to(track, {
              x: () => -computeMetrics().maxX,
              duration: Math.max(1, afterInterlude),
            });
        } else {
          tl.to(track, {
            x: () => -computeMetrics().maxX,
            duration: initial.maxX,
          });
        }

        horizontalTriggerRef.current = tl.scrollTrigger ?? null;

        return () => {
          horizontalTriggerRef.current = null;
          gsap.set(track, { clearProps: "transform" });
        };
      });

      mm.add("(max-width: 767px)", () => {
        horizontalTriggerRef.current = null;
        requestAnimationFrame(() => setIsDesktopHorizontal(false));
        gsap.set(track, { clearProps: "transform" });
      });
    }, pinContainer);

    let rafRefreshId: number | null = null;
    const resizeObserver = new ResizeObserver(() => {
      if (rafRefreshId !== null) cancelAnimationFrame(rafRefreshId);
      rafRefreshId = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });
    resizeObserver.observe(track);

    return () => {
      if (rafRefreshId !== null) cancelAnimationFrame(rafRefreshId);
      resizeObserver.disconnect();
      gsap.ticker.remove(onTicker);
      ctx.revert();
      horizontalTriggerRef.current = null;
      lenis.off("scroll", handleLenisScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [updateActiveSectionHorizontal, updateActiveSectionVertical]);

  const contextValue = useMemo<ScrollEngineContextValue>(
    () => ({
      progress,
      scrollY,
      isScrolled,
      isDesktopHorizontal,
      activeSectionId,
      scrollToSection,
      registerSection,
      subscribeScroll,
    }),
    [
      progress,
      scrollY,
      isScrolled,
      isDesktopHorizontal,
      activeSectionId,
      scrollToSection,
      registerSection,
      subscribeScroll,
    ]
  );

  return (
    <ScrollEngineContext.Provider value={contextValue}>
      {overlay}
      <div
        ref={pinContainerRef}
        className="relative w-full md:h-screen md:overflow-hidden"
      >
        <div
          ref={trackRef}
          className="flex w-full flex-col md:h-screen md:w-max md:flex-row md:flex-nowrap md:will-change-transform"
        >
          {children}
        </div>
      </div>
    </ScrollEngineContext.Provider>
  );
}
