import type { Metadata } from "next";
import { Great_Vibes, Plus_Jakarta_Sans } from "next/font/google";
import { AmbientLightGlows } from "@/components/ambient/AmbientLightGlows";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-dropcap",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hanna Nóbrega — Portfólio Editorial Baobá",
  description:
    "Portfólio editorial interativo de Ingrid Hanna de Oliveira Nóbrega — Desenvolvedora Júnior, Inteligência Artificial e Machine Learning.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${plusJakartaSans.variable} ${greatVibes.variable}`}
    >
      <body className="min-h-screen bg-[var(--bg-cream)] font-sans text-[var(--ink-primary)] antialiased">
        <AmbientLightGlows />
        <div className="relative z-10 min-h-screen">{children}</div>
      </body>
    </html>
  );
}
