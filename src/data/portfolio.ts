export type PopupItem =
  | {
      kind: "image";
      src: string;
      alt: string;
      caption: string;
      isIllustration?: boolean;
    }
  | {
      kind: "backlog";
      caption: string;
    }
  | {
      kind: "link";
      label: string;
      url: string;
    };

export interface ProjectComparison {
  question: string;
  withRagLabel: string;
  withRagAnswer: string;
  withoutRagLabel: string;
  withoutRagAnswer: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  shortSummary: string;
  problem: string;
  myRole: string;
  difficulties: string;
  solution: string;
  comparison?: ProjectComparison;
  popups: readonly [PopupItem, PopupItem, PopupItem];
}

export interface InterestCategory {
  id: "arte-pintura" | "escrita-leitura" | "viagem" | "teatro" | "confeitaria";
  title: string;
  description: string;
  photos: readonly {
    src: string;
    alt: string;
  }[];
}

export interface PortfolioData {
  identity: {
    fullName: string;
    shortName: string;
    role: string;
    githubUsername: string;
  };
  assets: {
    baoba: string;
    seriousPhoto: string;
    funPhoto: string;
  };
  baobaWhispers: {
    opening: string;
    closing: string;
    artworkCredit: string;
  };
  home: {
    languages: readonly string[];
    stackColophon: string;
    clickPalette: readonly string[];
  };
  projects: readonly ProjectItem[];
  about: {
    sectionTitle: string;
    paragraphs: readonly string[];
  };
  interludeQuote: {
    text: string;
    author: string;
  };
  interests: readonly InterestCategory[];
  contact: {
    heading: string;
    email: string;
    phone: string;
    linkedinUrl: string;
    githubUrl: string;
    instagramUrl: string;
  };
}

export const portfolioData: PortfolioData = {
  identity: {
    fullName: "INGRID HANNA DE OLIVEIRA NÓBREGA",
    shortName: "HANNA NÓBREGA",
    role: "DESENVOLVEDORA JÚNIOR / INTELIGÊNCIA ARTIFICIAL / MACHINE LEARNING",
    githubUsername: "IngridHNobrega",
  },
  assets: {
    baoba: "/images/principais/baoba-transparent.png",
    seriousPhoto: "/images/principais/fotoperfil1.jpg",
    funPhoto: "/images/principais/fotoperfil2.jpg",
  },
  baobaWhispers: {
    opening:
      "plantando tecnologia como quem planta baobás, pensando em séculos",
    closing: "código como raiz. futuro como sombra",
    artworkCredit: '"Baobab à Mohéli" (1863), de Désiré Charnay',
  },
  home: {
    languages: [
      "PT — Nativo",
      "FR — Fluente",
      "EN — Avançado",
      "NL (Nederlands) — Básico",
    ],
    stackColophon:
      "Next.js, TypeScript, Tailwind CSS, GSAP, Framer Motion, Lenis",
    clickPalette: [
      "#141413",
      "#E07A48",
      "#7C6AE6",
      "#3B82F6",
      "#2E9B73",
    ],
  },
  projects: [
    {
      id: "projeto-01",
      name: "SUSANA",
      shortSummary:
        "Interface conversacional inteligente integrada ao Meu SUS Digital",
      problem:
        "O acesso a informações sobre serviços, unidades, vacinas e fluxos do SUS no Distrito Federal (SES-DF) exigia navegação lenta em portais governamentais e interpretação de PDFs e tabelas técnicas, gerando barreiras de acesso e incerteza para o cidadão.",
      myRole:
        "Atuei como Product Owner e responsável pela Validação Clínica (Residência em IA — Instituto Eldorado): curadoria das fontes oficiais da SES-DF e Ministério da Saúde, definição de requisitos e personas, condução de entrevistas de campo, organização documental do repositório e garantia de conformidade ética e LGPD.",
      difficulties:
        "Tratar linguagem popular e regionalismos das 33 Regiões Administrativas do DF, consolidar informações de 383 unidades de saúde e garantir segurança clínica estrita (impedindo diagnósticos ou prescrições médicas) em conformidade com a LGPD.",
      solution:
        "Desenvolvimento integrando motor RAG com NLU em português, foco em guardrails clínicos (fail-closed).",
      popups: [
        {
          kind: "image",
          src: "/images/projetos/susana-home.png",
          alt: "Tela inicial do SUS Digital com a assistente virtual Susana",
          caption: "Tela inicial do SUS Digital com a assistente virtual Susana",
        },
        {
          kind: "image",
          src: "/images/projetos/susana-hero.webp",
          alt: "Identidade visual da assistente Susana",
          caption: "Identidade visual da assistente Susana",
        },
        {
          kind: "link",
          label: "Acessar página do projeto Susana",
          url: "https://andre-atlas.github.io/SUSANNA-HEALTHCHECK/",
        },
      ],
    },
    {
      id: "projeto-02",
      name: "ESTAÇÃO METEOROLÓGICA",
      shortSummary:
        "Pipeline DevOps e IaC na AWS para validação de dados climáticos",
      problem:
        "O provisionamento manual de infraestrutura em nuvem e a falta de validação automatizada para logs climáticos elevavam o risco de erros de configuração, divergências entre ambientes e perda de rastreabilidade.",
      myRole:
        "Desenvolvimento completo do projeto: script de validação de dados em Python (validar_dados.py), provisionamento declarativo de Amazon S3 via Terraform (us-east-1), containerização em Docker e esteira de CI/CD no GitHub Actions.",
      difficulties:
        "Garantir validação automática de código Python e de infraestrutura (terraform validate) antes de qualquer integração na branch principal, além de assegurar portabilidade e imutabilidade do ambiente via containers.",
      solution:
        "Entrega em duas fases evolutivas: automação de infraestrutura (Terraform + AWS S3) com CI no GitHub Actions na Fase 1, seguida pela containerização multicamada em Docker (python:3.9-slim), versionamento de imagem e simulação de entrega contínua (CD) na Fase 2.",
      popups: [
        {
          kind: "image",
          src: "/images/projetos/terraform-logo.svg",
          alt: "Logo do Terraform",
          caption: "Terraform",
          isIllustration: true,
        },
        {
          kind: "image",
          src: "/images/projetos/docker-logo.svg",
          alt: "Logo do Docker",
          caption: "Docker",
          isIllustration: true,
        },
        {
          kind: "link",
          label: "Ver repositório no GitHub",
          url: "https://github.com/IngridHNobrega/estacao-meteorologica-v2",
        },
      ],
    },
    {
      id: "projeto-03",
      name: "MEU PRIMEIRO RAG",
      shortSummary: "Compreendendo a Lógica por trás de um RAG",
      problem:
        "Modelos de linguagem não têm acesso a documentos locais ou informações inéditas e, sem contexto fornecido no prompt, não conseguem responder com precisão a perguntas sobre dados específicos fora do seu treinamento.",
      myRole:
        "Implementação completa de um pipeline prático de In-Context RAG em Python integrado à API do Google Gemini (google-generativeai), gerenciamento seguro de chave via python-dotenv e criação do notebook comparativo (demonstracao_rag.ipynb).",
      difficulties:
        "Estruturar as etapas de Recuperação, Aumento e Geração de forma clara e didática, orientando o modelo a responder estritamente com base no documento local sem inventar informações.",
      solution:
        "Comparativo prático no notebook demonstrando a mesma pergunta respondida com contexto recuperado (RAG) versus LLM puro sem contexto.",
      comparison: {
        question:
          "Qual é o nome da capivara do rei de Atlântida e o que ela come?",
        withRagLabel: "Com contexto (RAG)",
        withRagAnswer:
          "Jurema, e o prato favorito dela é lasanha de cogumelos.",
        withoutRagLabel: "Sem contexto (LLM puro)",
        withoutRagAnswer:
          "Não existe uma capivara oficial na história do Rei de Atlântida...",
      },
      popups: [
        {
          kind: "image",
          src: "/images/projetos/rag-notebook-com-contexto.png",
          alt: "Print do notebook demonstracao_rag.ipynb executando com contexto RAG",
          caption: "Notebook — Execução com contexto (RAG)",
        },
        {
          kind: "image",
          src: "/images/projetos/rag-notebook-sem-contexto.png",
          alt: "Print do notebook demonstracao_rag.ipynb executando sem contexto (LLM puro)",
          caption: "Notebook — Execução sem contexto (LLM puro)",
        },
        {
          kind: "link",
          label: "Ver repositório no GitHub",
          url: "https://github.com/IngridHNobrega/meu-primeiro-rag",
        },
      ],
    },
    {
      id: "projeto-04",
      name: "LANDING PAGE VIDRAÇARIA",
      shortSummary: "Landing Page comercial",
      problem:
        "A RP Carvalho Vidraçaria (RP Atacadão) precisava de uma vitrine digital rápida, otimizada para SEO local no DF e orientada à conversão de visitantes em pedidos de orçamento diretamente no WhatsApp.",
      myRole:
        "Desenvolvimento front-end completo com Next.js 14 (App Router), TypeScript, Tailwind CSS e Framer Motion, incluindo design em Glassmorphism, seções de conversão (Hero, métricas, tabela comparativa, catálogo filtrável, avaliações, FAQ) e geração dinâmica de mensagens para WhatsApp (utils/whatsapp.ts).",
      difficulties:
        "Equilibrar efeitos visuais de Glassmorphism (backdrop-blur) e animações com carregamento rápido (< 3s) e construir um catálogo filtrável de vidros e forros de PVC com envio contextualizado do modelo escolhido para o WhatsApp.",
      solution:
        "Entrega de uma landing page responsiva de alta conversão, com catálogo visual otimizado via next/image, botão flutuante pulsante (FAB) e fluxo de orçamento direto para o WhatsApp oficial da empresa.",
      popups: [
        {
          kind: "image",
          src: "/images/projetos/vidracaria-hero.jpg",
          alt: "Tela inicial em Glassmorphism da Landing Page RP Atacadão",
          caption: "Tela inicial em Glassmorphism — RP Atacadão",
        },
        {
          kind: "image",
          src: "/images/projetos/vidracaria-catalogo.jpg",
          alt: "Catálogo filtrável de serviços e produtos com botão de WhatsApp",
          caption: "Catálogo filtrável de serviços com CTA para WhatsApp",
        },
        {
          kind: "link",
          label: "Ver repositório no GitHub",
          url: "https://github.com/IngridHNobrega/RP-CARVALHO-ATACADAO",
        },
      ],
    },
    {
      id: "projeto-05",
      name: "CULTIVA",
      shortSummary:
        "Aplicativo com IA que ajuda jovens adultos e estudantes a transformar bons hábitos em decisões simples e sustentáveis em Nutrição, Saúde Física, Saúde Mental e Estudos (ODS 3 e 4)",
      problem:
        "Jovens adultos e estudantes têm dificuldade para conciliar alimentação, atividade física e estudos em rotinas concorrentes, agravada pelo alto esforço de registro em apps tradicionais e pela baixa confiabilidade técnica de informações sobre saúde nas redes sociais.",
      myRole:
        "Atuei como Product Owner e em Engenharia de IA e Dados (tratativa de dados e documentos) no Grupo 12 (Residência em IA — Instituto Eldorado), conduzindo o alinhamento de produto, a curadoria, limpeza, normalização e estruturação do corpus documental científico para o pipeline RAG, além do acompanhamento dos contratos de dados e da avaliação de qualidade das respostas.",
      difficulties:
        "Tratar issues relacionadas à busca incorreta no RAG, conduzir decisões arquiteturais e de infraestrutura (como a avaliação entre pgvector e ChromaDB) para aprimorar a qualidade da busca e o tempo de resposta, e cumprir os prazos de entrega sem atrasos — superados por meio da melhoria do corpus e de busca externa em sites confiáveis predefinidos via web scraping.",
      solution:
        "Construção do Consultor Científico de Nutrição com RAG Híbrido (ChromaDB persistente + embeddings multilíngues 384d + BM25 via RRF), base curada de 21 fontes oficiais aprovadas (1.818 trechos rastreáveis), API FastAPI, benchmark automatizado e site de documentação em MkDocs Material.",
      popups: [
        {
          kind: "image",
          src: "/images/projetos/cultiva-arquitetura.png",
          alt: "Arquitetura e fluxo do sistema RAG do CULTIVA",
          caption: "Arquitetura e fluxo do sistema RAG do CULTIVA",
        },
        {
          kind: "image",
          src: "/images/projetos/cultiva-ingestao.png",
          alt: "Pipeline de ingestão do corpus científico do CULTIVA",
          caption: "Pipeline de ingestão do corpus científico e rastreabilidade",
        },
        {
          kind: "link",
          label: "Acessar Documentação do CULTIVA",
          url: "https://cultiva-challenge-2-residencia-ia.github.io/Documentacao-Cultiva/",
        },
      ],
    },
  ],
  about: {
    sectionTitle: "SOBRE MIM: A tecnologia como meio e não como fim",
    paragraphs: [
      "Comecei na TI por curiosidade. Não gostava da ideia de que o mundo estava sendo moldado e construído por ferramentas que eu não entendia absolutamente nada e que as pessoas que as dominavam teriam o poder de ditar o futuro da humanidade. Eu queria fazer parte disso, queria usar a minha capacidade, que até aquele momento não era nada técnica, para construir um mundo mais justo e mais sustentável de se viver.",
      "Eu não dominava nenhuma stack, nem tinha grandes conhecimentos em matemática ou física, mas tinha vontade de resolver problemas reais de pessoas reais, sabendo que a tecnologia seria a minha mais forte aliada. E isso bastou para eu começar, me aperfeiçoar e chegar até aqui.",
      "Me formei em Análise e Desenvolvimento de Sistemas pela PUCRS e decidi dar continuidade à minha formação em Ciência da Computação pela Universidade do Distrito Federal. Queria entender a computação para além das suas aplicações, conhecer os fundamentos que sustentam aquilo que desenvolvemos e ter cada vez mais autonomia sobre as minhas escolhas técnicas.",
      "Hoje, sou residente em Software e Inteligência Artificial pelo Instituto Eldorado, onde tenho a oportunidade de trabalhar com problemas reais, desenvolver soluções em equipe e aprender com pessoas que possuem conhecimentos e formas de pensar muito diferentes das minhas. Tenho me aprofundado na engenharia de IA, no desenvolvimento de agentes inteligentes, em sistemas RAG, automações, engenharia de contexto, análise de dados e arquitetura de software, sem deixar de lado os estudos em infraestrutura, DevOps, testes e qualidade de código.",
      "Acredito que desenvolver uma boa solução começa muito antes de escrever a primeira linha de código. Gosto de entender o contexto de um problema, questionar as suas origens, conhecer as necessidades de quem o vivencia e investigar diferentes possibilidades de resolvê-lo. Não quero desenvolver uma solução com inteligência artificial simplesmente porque posso, mas porque consigo compreender onde, como e por que ela faz sentido.",
      "Parte da minha forma de trabalhar também vem das experiências que tive fora da tecnologia. Morar em outros países, aprender novos idiomas, conviver com diferentes culturas e trabalhar diretamente com pessoas me ensinaram muito sobre comunicação, autonomia, adaptação e a importância de saber ouvir. São conhecimentos que carrego comigo para dentro da engenharia de software.",
      "Tenho um interesse especial pela interseção entre tecnologia, sustentabilidade e desenvolvimento social. Quero explorar como a inteligência artificial e a computação podem contribuir para uma utilização mais consciente dos recursos, para a democratização do conhecimento e para a melhoria da qualidade de vida das pessoas.",
      "Ainda tenho muito a aprender, e essa é uma das coisas que mais me entusiasma na área que escolhi. Quanto mais conhecimento técnico adquiro, mais possibilidades enxergo de transformar aquilo que antes eram apenas inquietações em soluções concretas. A curiosidade que me trouxe até a tecnologia continua sendo a mesma que me faz querer ir cada vez mais longe.",
    ],
  },
  interludeQuote: {
    text: "O benefício número um da tecnologia da informação é o fato de permitir que as pessoas façam o que desejam fazer. Ela permite que as pessoas sejam criativas. Permite que as pessoas sejam produtivas. Permite que as pessoas aprendam coisas que antes pensavam não ser possível aprender e, por isso, em um certo sentido, tudo tem a ver com potencial.",
    author: "Steve Ballmer, antigo Diretor Executivo da Microsoft",
  },
  interests: [
    {
      id: "arte-pintura",
      title: "Arte & Pintura",
      description:
        "A pintura é uma das minhas formas de expressão e de exercitar a criatividade.",
      photos: [
        {
          src: "/images/pinturas/pintura.jpg",
          alt: "Pintura autoral de Hanna Nóbrega",
        },
      ],
    },
    {
      id: "escrita-leitura",
      title: "Escrita e Leitura",
      description:
        "Sempre tive curiosidade em entender o mundo e o comportamento humano. Encontro na leitura, principalmente na filosofia, novas formas de pensar e questionar aquilo que acredito saber. Uso a escrita para organizar ou desorganizar pensamentos, ainda sou 100% adepta ao papel e caneta.",
      photos: [
        {
          src: "/images/leituras/anotacoes1.jpg",
          alt: "Anotações manuscritas em papel",
        },
        {
          src: "/images/leituras/anotacoes2.jpg",
          alt: "Caderno de anotações e escrita",
        },
        {
          src: "/images/leituras/livros1.jpg",
          alt: "Livros de leitura e filosofia",
        },
        {
          src: "/images/leituras/livros3.jpg",
          alt: "Seleção de livros",
        },
      ],
    },
    {
      id: "viagem",
      title: "Viagem",
      description:
        "Morar em outros países e conhecer diferentes culturas me fez perceber que existem inúmeras formas de viver e enxergar o mundo. Gosto de conhecer lugares, aprender idiomas, entender os costumes locais e descobrir o que existe para além da realidade em que cresci.",
      photos: [
        { src: "/images/paisagens/paisagem1.jpg", alt: "Registro de viagem 1" },
        { src: "/images/paisagens/paisagem2.jpg", alt: "Registro de viagem 2" },
        { src: "/images/paisagens/paisagem3.jpg", alt: "Registro de viagem 3" },
        { src: "/images/paisagens/paisagem4.jpg", alt: "Registro de viagem 4" },
        { src: "/images/paisagens/paisagem5.jpg", alt: "Registro de viagem 5" },
        { src: "/images/paisagens/paisagem6.jpg", alt: "Registro de viagem 6" },
        { src: "/images/paisagens/paisagem7.jpg", alt: "Registro de viagem 7" },
      ],
    },
    {
      id: "teatro",
      title: "Teatro",
      description:
        "A forma de arte que me torna mais sensível, criativa e verdadeira.",
      photos: [
        {
          src: "/images/teatro/teatro.jpg",
          alt: "Registro artístico de teatro",
        },
      ],
    },
    {
      id: "confeitaria",
      title: "Confeitaria",
      description:
        "Amo confeitar para família e amigos e às vezes faço brigadeiros para vender.",
      photos: [
        {
          src: "/images/confeitaria/doces1.jpg",
          alt: "Doces e brigadeiros artesanais 1",
        },
        {
          src: "/images/confeitaria/doces2.jpg",
          alt: "Doces e brigadeiros artesanais 2",
        },
        {
          src: "/images/confeitaria/doces3.jpg",
          alt: "Doces e brigadeiros artesanais 3",
        },
      ],
    },
  ],
  contact: {
    heading: "WORK",
    email: "ingridhnobrega@gmail.com",
    phone: "+55 61993430701",
    linkedinUrl: "https://www.linkedin.com/in/ingrid-nóbrega",
    githubUrl: "https://github.com/IngridHNobrega",
    instagramUrl:
      "https://www.instagram.com/hannanobregga?jplx=dXg1d293bzI3c2U5&utm_source=qr",
  },
};
