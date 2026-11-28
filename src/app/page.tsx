import { HorizontalMagazineEngine } from "@/components/engine/HorizontalMagazineEngine";
import { MagazinePage } from "@/components/engine/MagazinePage";
import { AutoHideSidebar } from "@/components/navigation/AutoHideSidebar";
import { AboutSection } from "@/components/sections/AboutSection";
import { BaobaBookendSection } from "@/components/sections/BaobaBookendSection";
import { HomeSection } from "@/components/sections/HomeSection";
import { PinnedInterludeSection } from "@/components/sections/PinnedInterludeSection";
import { ProjectsMagazineSection } from "@/components/sections/projects/ProjectsMagazineSection";
import { portfolioData } from "@/data/portfolio";

export default function PortfolioPage() {
  return (
    <main className="relative w-full">
      <HorizontalMagazineEngine overlay={<AutoHideSidebar />}>
        {/* (01) ABERTURA BAOBÁ [0%] — F02 */}
        <MagazinePage sectionId="01-abertura-baoba" leafIndex={0}>
          <BaobaBookendSection variant="opening" />
        </MagazinePage>

        {/* (02) HOME — F07, Idiomas e F08 */}
        <MagazinePage sectionId="02-home" leafIndex={1}>
          <HomeSection />
        </MagazinePage>

        {/* (03) PROJETOS DE TI [5 folhas de revista] — F10, F11, F12, F13 */}
        <MagazinePage
          sectionId="03-projetos"
          leafIndex={2}
          widthMode="auto"
        >
          <ProjectsMagazineSection />
        </MagazinePage>

        {/* (04) QUEM SOU EU (TÉCNICO) — F14 (Colunas + Dual-Foto) */}
        <MagazinePage
          sectionId="04-quem-sou-eu"
          leafIndex={3}
          widthMode="auto"
        >
          <AboutSection />
        </MagazinePage>

        {/* (05) FRASE ESTÁTICA [Ponto Médio] — F15 (Pausa Contemplativa Fixada) */}
        <MagazinePage
          sectionId="05-frase-estatica"
          leafIndex={4}
          widthMode="auto"
        >
          <PinnedInterludeSection />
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
