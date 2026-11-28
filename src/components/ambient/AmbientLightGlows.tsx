/**
 * F01 — Fundo Editorial & Luz Ambiente (AmbientLightGlows)
 * Camada z-0 com feixes de luz orgânicos desfocados nas 4 cores oficiais
 * (opacidade entre 20% e 35%), sem interferência em eventos de ponteiro.
 */
export function AmbientLightGlows() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Feixe Peach — quadrante superior esquerdo */}
      <div
        className="absolute -top-[14%] -left-[8%] h-[52vh] w-[52vw] rounded-full blur-[130px]"
        style={{
          backgroundColor: "var(--glow-peach)",
          opacity: 0.28,
        }}
      />

      {/* Feixe Lavender — quadrante superior direito */}
      <div
        className="absolute top-[6%] -right-[10%] h-[50vh] w-[48vw] rounded-full blur-[140px]"
        style={{
          backgroundColor: "var(--glow-lavender)",
          opacity: 0.26,
        }}
      />

      {/* Feixe Sky — quadrante inferior esquerdo */}
      <div
        className="absolute -bottom-[16%] left-[12%] h-[48vh] w-[46vw] rounded-full blur-[135px]"
        style={{
          backgroundColor: "var(--glow-sky)",
          opacity: 0.24,
        }}
      />

      {/* Feixe Sage — quadrante inferior direito */}
      <div
        className="absolute -right-[6%] -bottom-[14%] h-[46vh] w-[44vw] rounded-full blur-[130px]"
        style={{
          backgroundColor: "var(--glow-sage)",
          opacity: 0.28,
        }}
      />
    </div>
  );
}
