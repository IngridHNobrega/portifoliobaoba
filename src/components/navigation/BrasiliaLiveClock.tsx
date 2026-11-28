"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

const brasiliaFormatter = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  hour: "2-digit",
  minute: "2-digit",
});

interface BrasiliaLiveClockProps {
  compact?: boolean;
}

/**
 * F04 — Relógio Vivo de Brasília (BrasiliaLiveClock)
 * Renderiza no cliente após montagem (evitando hydration mismatch SSR no Next.js)
 * formatado estritamente em America/Sao_Paulo.
 */
export function BrasiliaLiveClock({ compact = false }: BrasiliaLiveClockProps) {
  const [timeText, setTimeText] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      setTimeText(brasiliaFormatter.format(new Date()));
    };

    const rafId = requestAnimationFrame(update);
    const intervalId = window.setInterval(update, 15_000);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearInterval(intervalId);
    };
  }, []);

  const displayTime = timeText ?? "--:--";

  if (compact) {
    return (
      <span
        suppressHydrationWarning
        className="tabular-nums text-[11px] font-medium text-[var(--ink-secondary)]"
        aria-label={`Horário atual em Brasília: ${displayTime}`}
      >
        {displayTime}
      </span>
    );
  }

  return (
    <div
      className="flex items-center gap-2 text-xs font-medium text-[var(--ink-secondary)]"
      aria-label={`Horário atual em Brasília: ${displayTime}`}
    >
      <Clock
        className="h-3.5 w-3.5 shrink-0 text-[var(--ink-primary)]"
        strokeWidth={1.5}
        aria-hidden="true"
      />
      <span>Brasília</span>
      <span className="text-[var(--border-subtle)]" aria-hidden="true">
        ·
      </span>
      <span suppressHydrationWarning className="tabular-nums text-[var(--ink-primary)]">
        {displayTime}
      </span>
    </div>
  );
}
