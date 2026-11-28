import { HorizontalMagazineEngine } from "@/components/engine/HorizontalMagazineEngine";
import { MagazinePage } from "@/components/engine/MagazinePage";
import { AutoHideSidebar } from "@/components/navigation/AutoHideSidebar";
import { BaobaBookendSection } from "@/components/sections/BaobaBookendSection";
import { portfolioData } from "@/data/portfolio";

export default function PortfolioPage() {
  return (
    <main className="relative w-full">
      <HorizontalMagazineEngine overlay={<AutoHideSidebar />}>
        {/* (01) ABERTURA BAOBÁ [0%] — F02 */}
        <MagazinePage sectionId="01-abertura-baoba" leafIndex={0}>
          <BaobaBookendSection variant="opening" />
        </MagazinePage>

        {/* (02) HOME — Slot estrutural (implementado na Spec 04) */}
        <MagazinePage sectionId="02-home" leafIndex={1}>
          <div className="flex min-h-screen flex-col items-center justify-center px-8 text-center md:h-screen md:min-h-0">
            <span className="text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
              02 / 08 — Home
            </span>
            <h1 className="mt-4 max-w-3xl text-3xl font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-5xl">
              {portfolioData.identity.fullName}
            </h1>
            <p className="mt-3 text-sm font-medium text-[var(--ink-secondary)]">
              {portfolioData.identity.role}
            </p>
          </div>
        </MagazinePage>

        {/* (03) PROJETOS DE TI — Slot estrutural (implementado na Spec 05) */}
        <MagazinePage sectionId="03-projetos" leafIndex={2}>
          <div className="flex min-h-screen flex-col items-center justify-center px-8 text-center md:h-screen md:min-h-0">
            <span className="text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
              03 / 08 — Projetos de TI
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[var(--ink-primary)]">
              Projetos de TI ({portfolioData.projects.length})
            </h2>
          </div>
        </MagazinePage>

        {/* (04) QUEM SOU EU (TÉCNICO) — Slot estrutural (implementado na Spec 06) */}
        <MagazinePage sectionId="04-quem-sou-eu" leafIndex={3}>
          <div className="flex min-h-screen flex-col items-center justify-center px-8 text-center md:h-screen md:min-h-0">
            <span className="text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
              04 / 08 — Quem Sou Eu
            </span>
            <h2 className="mt-4 max-w-2xl text-2xl font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-3xl">
              {portfolioData.about.sectionTitle}
            </h2>
          </div>
        </MagazinePage>

        {/* (05) FRASE ESTÁTICA [Ponto Médio] — Slot estrutural (implementado na Spec 06) */}
        <MagazinePage sectionId="05-frase-estatica" leafIndex={4}>
          <div className="flex min-h-screen flex-col items-center justify-center px-8 text-center md:h-screen md:min-h-0">
            <span className="text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
              05 / 08 — Pausa Contemplativa
            </span>
            <blockquote className="mt-6 max-w-2xl text-lg leading-relaxed font-medium text-[var(--ink-primary)] sm:text-xl">
              &ldquo;{portfolioData.interludeQuote.text}&rdquo;
            </blockquote>
          </div>
        </MagazinePage>

        {/* (06) INTERESSES PESSOAIS — Slot estrutural (implementado na Spec 07) */}
        <MagazinePage sectionId="06-interesses" leafIndex={5}>
          <div className="flex min-h-screen flex-col items-center justify-center px-8 text-center md:h-screen md:min-h-0">
            <span className="text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
              06 / 08 — Interesses Pessoais
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] text-[var(--ink-primary)]">
              Interesses Pessoais ({portfolioData.interests.length})
            </h2>
          </div>
        </MagazinePage>

        {/* (07) VAMOS TRABALHAR JUNTOS — Slot estrutural (implementado na Spec 07) */}
        <MagazinePage sectionId="07-contato" leafIndex={6}>
          <div className="flex min-h-screen flex-col items-center justify-center px-8 text-center md:h-screen md:min-h-0">
            <span className="text-xs font-medium tracking-[0.22em] text-[var(--ink-secondary)] uppercase">
              07 / 08 — Contato
            </span>
            <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-[var(--ink-primary)]">
              {portfolioData.contact.heading}
            </h2>
          </div>
        </MagazinePage>

        {/* (08) FECHAMENTO BAOBÁ [100%] — F02 */}
        <MagazinePage sectionId="08-fechamento-baoba" leafIndex={7}>
          <BaobaBookendSection variant="closing" />
        </MagazinePage>
      </HorizontalMagazineEngine>
    </main>
  );
}
