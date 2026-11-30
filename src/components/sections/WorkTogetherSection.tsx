"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { getMorphTransition, useSafeReducedMotion } from "@/lib/motion";

/**
 * Tela 07 — Hub de Contato Clicável (WorkTogetherSection — F17)
 * Exibe a chamada oficial "WORK" com links clicáveis estilizados com morphismo
 * Framer Motion e iconografia Apple P&B (strokeWidth 1.5).
 */
export function WorkTogetherSection() {
  const prefersReducedMotion = useSafeReducedMotion();
  const transition = getMorphTransition(prefersReducedMotion);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email);
      setCopiedEmail(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopiedEmail(false);
      }, 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const phoneHref = `tel:${portfolioData.contact.phone.replace(/\s+/g, "")}`;

  const directChannels = [
    {
      label: "LinkedIn",
      value: "linkedin.com/in/ingrid-nóbrega",
      href: portfolioData.contact.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    {
      label: "GitHub",
      value: "github.com/IngridHNobrega",
      href: portfolioData.contact.githubUrl,
      icon: Github,
      external: true,
    },
    {
      label: "Instagram",
      value: "@hannanobregga",
      href: portfolioData.contact.instagramUrl,
      icon: Instagram,
      external: true,
    },
  ];

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-between px-6 pt-20 pb-8 md:h-dvh md:min-h-0 md:px-14 md:pt-6 md:pb-5">
      {/* Cabeçalho editorial */}
      <header className="flex w-full max-w-5xl shrink-0 items-center justify-between text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
        <span>{portfolioData.identity.shortName}</span>
        <span>07 / 08</span>
      </header>

      {/* Bloco central — WORK + canais de contato clicáveis com morphismo */}
      <div className="my-4 flex w-full max-w-4xl flex-1 flex-col items-center justify-center md:my-2 md:pb-4">
        <h2 className="text-center text-5xl font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-6xl md:text-7xl">
          {portfolioData.contact.heading}
        </h2>

        <div className="mt-6 grid w-full grid-cols-1 gap-3.5 sm:grid-cols-2">
          {/* Card E-mail (mailto + ação rápida de copiar) */}
          <motion.div
            whileHover={prefersReducedMotion ? undefined : { y: -2.5 }}
            transition={transition}
            className="flex items-center justify-between gap-3 rounded-[22px] border border-[var(--border-subtle)] bg-[var(--surface-card)]/92 p-4 shadow-[0_8px_26px_rgba(20,20,19,0.05)] transition-colors hover:border-[var(--ink-primary)]/40 sm:col-span-2 md:px-5 md:py-3.5"
          >
            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="flex min-w-0 flex-1 items-center gap-4"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-cream)]">
                <Mail
                  className="h-5 w-5 text-[var(--ink-primary)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] font-medium tracking-[0.16em] text-[var(--ink-secondary)] uppercase">
                  E-mail
                </span>
                <span className="block truncate text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                  {portfolioData.contact.email}
                </span>
              </div>
            </a>

            <motion.button
              type="button"
              onClick={handleCopyEmail}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
              transition={transition}
              aria-label={
                copiedEmail ? "E-mail copiado" : "Copiar endereço de e-mail"
              }
              className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-cream)] px-3.5 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]/40"
            >
              {copiedEmail ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[var(--ink-primary)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy
                    className="h-3.5 w-3.5 text-[var(--ink-primary)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span>Copiar</span>
                </>
              )}
            </motion.button>
          </motion.div>

          {/* Card Telefone */}
          <motion.a
            href={phoneHref}
            whileHover={prefersReducedMotion ? undefined : { y: -2.5 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
            transition={transition}
            className="group flex items-center justify-between gap-3 rounded-[22px] border border-[var(--border-subtle)] bg-[var(--surface-card)]/92 p-4 shadow-[0_8px_26px_rgba(20,20,19,0.05)] transition-colors hover:border-[var(--ink-primary)]/40 md:px-5 md:py-3.5"
          >
            <div className="flex min-w-0 items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-cream)]">
                <Phone
                  className="h-5 w-5 text-[var(--ink-primary)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </span>
              <div className="min-w-0">
                <span className="block text-[11px] font-medium tracking-[0.16em] text-[var(--ink-secondary)] uppercase">
                  Telefone
                </span>
                <span className="block truncate text-sm font-bold text-[var(--ink-primary)]">
                  {portfolioData.contact.phone}
                </span>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-[var(--ink-primary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.5}
              aria-hidden="true"
            />
          </motion.a>

          {/* Cards LinkedIn, GitHub e Instagram */}
          {directChannels.map(({ label, value, href, icon: Icon, external }) => (
            <motion.a
              key={label}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              whileHover={prefersReducedMotion ? undefined : { y: -2.5 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
              transition={transition}
              className="group flex items-center justify-between gap-3 rounded-[22px] border border-[var(--border-subtle)] bg-[var(--surface-card)]/92 p-4 shadow-[0_8px_26px_rgba(20,20,19,0.05)] transition-colors hover:border-[var(--ink-primary)]/40 md:px-5 md:py-3.5"
            >
              <div className="flex min-w-0 items-center gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-cream)]">
                  <Icon
                    className="h-5 w-5 text-[var(--ink-primary)]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-medium tracking-[0.16em] text-[var(--ink-secondary)] uppercase">
                    {label}
                  </span>
                  <span className="block truncate text-sm font-bold text-[var(--ink-primary)]">
                    {value}
                  </span>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[var(--ink-primary)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </motion.a>
          ))}
        </div>
      </div>

      {/* Rodapé discreto */}
      <footer className="flex w-full max-w-5xl shrink-0 items-center justify-between text-[11px] font-medium text-[var(--ink-secondary)]">
        <span>Brasília, DF</span>
        <span>{portfolioData.identity.shortName}</span>
      </footer>
    </div>
  );
}
