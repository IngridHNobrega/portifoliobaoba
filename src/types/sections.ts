export type SectionId =
  | "01-abertura-baoba"
  | "02-home"
  | "03-projetos"
  | "04-quem-sou-eu"
  | "05-frase-estatica"
  | "06-interesses"
  | "07-contato"
  | "08-fechamento-baoba";

export interface SectionMeta {
  id: SectionId;
  folio: string;
  label: string;
  showInSidebar: boolean;
}

export const PORTFOLIO_SECTIONS: readonly SectionMeta[] = [
  {
    id: "01-abertura-baoba",
    folio: "01",
    label: "Baobá",
    showInSidebar: true,
  },
  {
    id: "02-home",
    folio: "02",
    label: "Início",
    showInSidebar: true,
  },
  {
    id: "03-projetos",
    folio: "03",
    label: "Projetos",
    showInSidebar: true,
  },
  {
    id: "04-quem-sou-eu",
    folio: "04",
    label: "Quem Sou Eu",
    showInSidebar: true,
  },
  {
    id: "05-frase-estatica",
    folio: "05",
    label: "Reflexão",
    showInSidebar: false,
  },
  {
    id: "06-interesses",
    folio: "06",
    label: "Interesses",
    showInSidebar: true,
  },
  {
    id: "07-contato",
    folio: "07",
    label: "WORK",
    showInSidebar: true,
  },
  {
    id: "08-fechamento-baoba",
    folio: "08",
    label: "Retorno",
    showInSidebar: false,
  },
];
