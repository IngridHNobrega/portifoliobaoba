"use client";

import { useState, type PointerEvent } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, Sparkles } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { getMorphTransition } from "@/lib/motion";

/**
 * F14 — DualPersonaPortrait
 * Alterna suavemente entre a foto séria (fotoperfil1.jpg) e a foto divertida
 * (fotoperfil2.jpg) ao passar o mouse (desktop) ou clicar/tocar (desktop/mobile/teclado).
 */
export function DualPersonaPortrait() {
  const prefersReducedMotion = useReducedMotion();
  const transition = getMorphTransition(prefersReducedMotion);

  const [isHovered, setIsHovered] = useState(false);
  const [isPinnedFun, setIsPinnedFun] = useState(false);

  const showFun = isPinnedFun ? !isHovered : isHovered;

  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse") {
      setIsHovered(true);
    }
  };

  const handlePointerLeave = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse") {
      setIsHovered(false);
    }
  };

  const handleClick = () => {
    setIsPinnedFun((prev) => !prev);
  };

  return (
    <motion.button
      type="button"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      aria-pressed={showFun}
      aria-label={
        showFun
          ? "Mostrando foto divertida — clique ou retire o mouse para ver a foto séria"
          : "Mostrando foto séria — passe o mouse ou clique para ver a foto divertida"
      }
      whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
      transition={transition}
      className="group relative aspect-[3/4] w-full max-w-[290px] cursor-pointer overflow-hidden rounded-[24px] border border-[var(--border-subtle)] bg-[var(--surface-card)] shadow-[0_14px_38px_rgba(20,20,19,0.08)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--ink-primary)] sm:max-w-[310px]"
    >
      {/* Foto séria (camada base) */}
      <Image
        src={portfolioData.assets.seriousPhoto}
        alt="Retrato profissional de Ingrid Hanna Nóbrega"
        fill
        sizes="(max-width: 768px) 290px, 310px"
        className={`object-cover object-top transition-all duration-500 select-none ${
          showFun ? "scale-[1.03] opacity-0" : "scale-100 opacity-100"
        }`}
      />

      {/* Foto divertida (camada sobreposta com crossfade suave) */}
      <Image
        src={portfolioData.assets.funPhoto}
        alt="Foto divertida de Ingrid Hanna Nóbrega comemorando com bolo de formatura"
        fill
        sizes="(max-width: 768px) 290px, 310px"
        className={`object-cover object-center transition-all duration-500 select-none ${
          showFun ? "scale-100 opacity-100" : "scale-[0.98] opacity-0"
        }`}
      />

      {/* Selo discreto Apple P&B no canto inferior */}
      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-card)]/92 px-3 py-1.5 text-[11px] font-medium text-[var(--ink-primary)] shadow-sm backdrop-blur-md">
        {showFun ? (
          <>
            <Sparkles
              className="h-3.5 w-3.5 text-[var(--ink-primary)]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Lado B</span>
          </>
        ) : (
          <>
            <Camera
              className="h-3.5 w-3.5 text-[var(--ink-primary)]"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <span>Alternar foto</span>
          </>
        )}
      </span>
    </motion.button>
  );
}
