import { portfolioData } from "@/data/portfolio";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col items-center justify-center px-6 text-center">
      <p className="text-xs font-medium tracking-[0.2em] text-[var(--ink-secondary)] uppercase">
        {portfolioData.identity.shortName}
      </p>
      <h1 className="mt-4 text-4xl font-extrabold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-5xl">
        {portfolioData.identity.fullName}
      </h1>
      <p className="mt-4 text-sm font-medium text-[var(--ink-secondary)] sm:text-base">
        {portfolioData.identity.role}
      </p>
    </main>
  );
}
