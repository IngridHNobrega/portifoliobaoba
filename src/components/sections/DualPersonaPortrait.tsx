"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { useScrollEngine } from "@/components/engine/ScrollEngineContext";
import { portfolioData } from "@/data/portfolio";

/**
 * F14 — DualPersonaPortrait (Efeito Porta Giratória no Scroll)
 * Gira suavemente em 3D (rotateY 0deg -> 180deg) conforme o usuário faz scroll,
 * revelando a foto divertida no verso como uma porta giratória e retornando à foto
 * séria ao rolar para trás. Com prefers-reduced-motion, permite alternar por clique.
 */
export function DualPersonaPortrait() {
  const { isDesktopHorizontal } = useScrollEngine();
  const prefersReducedMotion = useReducedMotion();

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const doorRef = useRef<HTMLDivElement | null>(null);
  const [manualFlipped, setManualFlipped] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const door = doorRef.current;
    if (!wrapper || !door) return;

    if (prefersReducedMotion) {
      door.style.transform = manualFlipped ? "rotateY(180deg)" : "rotateY(0deg)";
      return;
    }

    const syncRevolvingDoor = () => {
      const rect = wrapper.getBoundingClientRect();

      let rawProgress = 0;
      if (isDesktopHorizontal) {
        const vw = window.innerWidth || 1;
        const centerX = rect.left + rect.width * 0.5;
        // Inicia o giro quando a foto passa por 66% da tela e completa em 24%
        const startX = vw * 0.66;
        const endX = vw * 0.24;
        rawProgress = (startX - centerX) / Math.max(1, startX - endX);
      } else {
        const vh = window.innerHeight || 1;
        const centerY = rect.top + rect.height * 0.5;
        const startY = vh * 0.72;
        const endY = vh * 0.28;
        rawProgress = (startY - centerY) / Math.max(1, startY - endY);
      }

      const clamped = Math.min(Math.max(rawProgress, 0), 1);
      // Curva suave (smoothstep) para sensação física de porta giratória
      const eased = clamped * clamped * (3 - 2 * clamped);
      const angleDeg = eased * 180;

      door.style.transform = `rotateY(${angleDeg.toFixed(2)}deg)`;
    };

    syncRevolvingDoor();
    gsap.ticker.add(syncRevolvingDoor);

    return () => {
      gsap.ticker.remove(syncRevolvingDoor);
    };
  }, [isDesktopHorizontal, manualFlipped, prefersReducedMotion]);

  return (
    <div
      ref={wrapperRef}
      style={{ perspective: "1200px" }}
      onClick={
        prefersReducedMotion
          ? () => setManualFlipped((prev) => !prev)
          : undefined
      }
      role={prefersReducedMotion ? "button" : undefined}
      tabIndex={prefersReducedMotion ? 0 : undefined}
      aria-label="Retrato de Ingrid Hanna Nóbrega que gira no scroll alternando entre foto séria e foto divertida"
      className="relative aspect-[3/4] w-full max-w-[270px] sm:max-w-[290px]"
    >
      <div
        ref={doorRef}
        style={{
          transformStyle: "preserve-3d",
          transition: prefersReducedMotion ? "transform 250ms ease" : undefined,
        }}
        className="relative h-full w-full will-change-transform"
      >
        {/* Face Frontal (0deg): Foto Séria */}
        <div
          style={{ backfaceVisibility: "hidden" }}
          className="absolute inset-0 overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[0_14px_38px_rgba(20,20,19,0.08)]"
        >
          <Image
            src={portfolioData.assets.seriousPhoto}
            alt="Retrato profissional de Ingrid Hanna Nóbrega"
            fill
            sizes="(max-width: 768px) 270px, 290px"
            className="object-cover object-top select-none"
          />
        </div>

        {/* Face Traseira (180deg): Foto Divertida */}
        <div
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
          className="absolute inset-0 overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[0_14px_38px_rgba(20,20,19,0.08)]"
        >
          <Image
            src={portfolioData.assets.funPhoto}
            alt="Foto divertida de Ingrid Hanna Nóbrega comemorando com bolo de formatura"
            fill
            sizes="(max-width: 768px) 270px, 290px"
            className="object-cover object-center select-none"
          />
        </div>
      </div>
    </div>
  );
}
