# AGENTS.md — Instruções Operacionais e Skills para Agentes de IA

Este documento define as regras obrigatórias, o fluxo de trabalho **SDD (Spec-Driven Development)**, as convenções de **Git/CI-CD** e as **habilidades técnicas (skills)** que todo agente de IA deve seguir ao atuar neste projeto.

---

## 1. REGRAS DE OURO (INVIOLÁVEIS)

1. **ZERO INVENÇÃO:** Implemente estritamente o que está definido em `VISAO_DE_PRODUTO.md`, no `PROMPT_MESTRE.md` e na `spec.md` da funcionalidade atual. Não adicione features extras, cores não especificadas, animações aleatórias ou textos inventados.
2. **PROTOCOLO STOP-AND-ASK:** Diante de qualquer ambiguidade, dado pessoal faltante, conflito entre bibliotecas ou dúvida de UX/UI, **INTERROMPA imediatamente a execução** e formule perguntas diretas ao humano responsável. Nunca assuma decisões de produto por conta própria.
3. **NENHUM CÓDIGO SEM SPEC APROVADA:** Nunca crie arquivos de código-fonte de uma nova funcionalidade sem que a respectiva especificação SDD (`specs/<id>-<feature>/spec.md`) exista e tenha sido aprovada pelo usuário.
4. **UMA FUNCIONALIDADE POR BRANCH:** Mantenha o escopo rigidamente isolado. Não misture refatorações não solicitadas com a feature da branch atual.

---

## 2. WORKFLOW SDD + GIT/DEVOPS OBRIGATÓRIO

Siga exatamente esta sequência para cada tarefa:

1. **Ler Contexto:** Leia `VISAO_DE_PRODUTO.md` e a `spec.md` ativa.
2. **Especificar (Repo Docs):** Se a spec ainda não existir, redija `spec.md` (requisitos + critérios de aceite verificáveis) e `plan.md` (arquitetura dos arquivos afetados) e aguarde o "OK" do usuário.
3. **Abrir Branch (Repo Código):**
   ```bash
   git checkout main
   git pull origin main
   git checkout -b feat/<nn>-<nome-da-feature>
   ```
4. **Construir de Forma Atômica:** Implemente passo a passo. A cada bloco lógico funcional, valide localmente e faça um commit limpo usando **Conventional Commits**:
   - `feat(sidebar): adicionar relogio em tempo real de Brasilia`
   - `feat(projects): implementar bloqueio de clique quando projeto nao esta 100% visivel`
   - `style(tokens): configurar paleta creme e feixes de luz ambiente`
   - `ci(actions): adicionar pipeline de lint, typecheck e build`
   - `docs(spec): criar especificacao 04-auto-hide-sidebar`
5. **Gate de Qualidade (Antes de Concluir a Branch):**
   Execute e garanta 0 erros em:
   - Lint (`npm run lint`)
   - Typecheck (`npx tsc --noEmit`)
   - Build de produção (`npm run build`)
6. **Reporte e Aguarde Revisão:** Resuma o que foi feito, quais critérios de aceite da `spec.md` foram atendidos e pergunte se pode abrir/mesclar o Pull Request antes de iniciar a próxima branch.

---

## 3. SKILLS TÉCNICAS OBRIGATÓRIAS DO PROJETO

### Skill 01 — Motor de Scroll Horizontal & Efeito Revista (`GSAP + Lenis`)
- **Mapeamento:** Use `GSAP ScrollTrigger` integrado ao `Lenis` para mapear o scroll vertical do mouse/trackpad para o deslocamento horizontal (`xPercent` / `x`).
- **Continuous Scrub & Tela Dividida:** Configure `scrub` contínuo (ex.: `scrub: 0.8` ou `1`) **sem** `snap` agressivo que impeça o usuário de parar no meio do caminho. Se o usuário recuar ou avançar parcialmente entre dois projetos, a tela DEVE permanecer dividida mostrando o projeto saindo e o próximo entrando.
- **Efeito Revista Sobreposta:** Aplique profundidade (`z-index`), leve escala ou sombra de dobra na borda de entrada para transmitir a sensação de folha de revista passando gradualmente uma sobre a outra.
- **Frase Estática (Pinned Interlude):** Implemente a pausa no ponto médio (entre *Quem Sou Eu* e *Interesses*) mantendo o texto centralizado fixo durante uma janela calculada de scroll antes de retomar o deslocamento lateral.
- **Direct Anchor Jump:** Utilize `GSAP ScrollToPlugin` ou `lenis.scrollTo()` calculando a posição exata no eixo vertical equivalente à coordenada horizontal de cada seção, permitindo saltar de qualquer ponto para qualquer seção pela barra lateral.
- **Cleanup Rigoroso:** Em React/Next.js, encapsule toda criação de `ScrollTrigger` em `gsap.context()` dentro de `useEffect`/`useLayoutEffect` e execute `ctx.revert()` no cleanup para evitar vazamentos de memória e bugs no React Strict Mode.

### Skill 02 — Morphismo de Interface (`Framer Motion`)
- **Referência:** Transições contínuas inspiradas em *Design Spells (One Year)*.
- **Regra:** Use `layout`, `layoutId` e `<LayoutGroup>` para transformar fisicamente:
  - A barra lateral expandida no botão compacto de menu (e vice-versa) quando o usuário inicia o scroll.
  - O indicador de seção ativa na barra lateral.
  - Estados de botões, links de contato e abertura dos cards.
- **Física Calibrada:** Evite efeito "gelatina" excessivo. Use molas elegantes e precisas (`type: "spring", stiffness: 320, damping: 30, mass: 0.8`).
- **Acessibilidade:** Respeite `prefers-reduced-motion` (`useReducedMotion()`), degradando morphismos intensos para crossfades limpos quando solicitado pelo sistema operacional do usuário.

### Skill 03 — Máquina de Estados dos Projetos e Pop-up Triplo (`ClickGatedTriPopup`)
- **Regra de Visibilidade 100%:** Calcule continuamente se o slide do projeto está enquadrado integralmente na viewport (`visibilityRatio >= 0.95`, sem tela dividida). Armazene o estado `activeFullProjectId`.
- **Gate de Clique:** O clique no card quadrado curvilíneo (`aspect-square rounded-[24px]`) só abre os pop-ups se `project.id === activeFullProjectId`.
- **Padronização Estrita:** Todo projeto deve renderizar **exatamente 3 pop-ups simultâneos** (combinação configurada de fotos reais e/ou link de direcionamento), emergindo com *stagger* de `40ms-50ms` e física de mola sem obstruir o scroll da página.
- **Scroll-to-Dismiss:** Ouça o progresso do scroll (`onUpdate` do ScrollTrigger ou evento `scroll` do Lenis). Qualquer deslocamento superior a `10px` enquanto os pop-ups estiverem abertos deve disparar imediatamente `setOpenProjectId(null)` com animação de recolhimento (`AnimatePresence`), sem travar o scroll do usuário.

### Skill 04 — Fidelidade ao Design System (Pinterest + Apple + Baobá)
- **Cores:** Use estritamente os tokens CSS definidos em `VISAO_DE_PRODUTO.md` (`#F4EFE6` creme, `#141413` preto forte, feixes de luz em `z-0` com `pointer-events: none`).
- **Home Interativa:** Na tela Home, o clique no Nome Completo ou Função deve ciclar suavemente pelas cores legíveis da paleta (`#141413` -> `#E07A48` -> `#7C6AE6` -> `#3B82F6` -> `#2E9B73` -> `#141413`), preservando contraste legível sobre o fundo creme.
- **Tipografia:** Carregue `Plus Jakarta Sans` via `next/font/google`. Aplique `tracking-[-0.03em]` nos títulos fortes.
- **Iconografia Apple P&B:** Use exclusivamente `Lucide React` ou `Phosphor Icons` em `#141413`, `strokeWidth={1.5}`, sem cores extras nem preenchimentos pesados.
- **Baobá:** Renderize como SVG de linhas limpas ou imagem com `mix-blend-mode: multiply` para integração perfeita sobre o creme.
- **Relógio de Brasília:** Formate no client-side (evitando erro de hidratação SSR no Next.js usando estado montado em `useEffect`) com `Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: '2-digit', minute: '2-digit' })`.

### Skill 05 — Layout Editorial de Texto Longo & Responsividade
- **Anti-Conflito de Scroll:** Na tela *Quem Sou Eu*, jamais crie caixas com `overflow-y: auto` dentro do container horizontal. Distribua o texto comprido em **colunas editoriais CSS** (`columns` ou grid horizontal de colunas) para leitura natural no fluxo lateral.
- **Mobile Fallback (`< 768px`):** Use `gsap.matchMedia()` para desativar o pinning/scroll horizontal em dispositivos móveis e ativar um layout vertical fluido com barra superior/menu móvel, mantendo todas as funcionalidades acessíveis ao toque.

---

## 4. CHECKLIST DE VERIFICAÇÃO ANTES DE QUALQUER COMMIT

- [ ] A mudança corresponde 100% à `spec.md` da branch atual?
- [ ] Nenhum texto, dado pessoal ou funcionalidade foi inventado?
- [ ] O relógio de Brasília evita *hydration mismatch* no Next.js?
- [ ] O `ScrollTrigger` faz cleanup correto (`gsap.context().revert()`)?
- [ ] O projeto compila com zero erros de Lint, TypeScript e Build?
- [ ] A mensagem de commit segue Conventional Commits e descreve apenas a alteração atômica realizada?