export const translations = {
  pt: {
    nav: {
      home: "Início",
      about: "Sobre",
      experience: "Experiência",
      skills: "Habilidades",
      projects: "Projetos",
      contact: "Contato",
    },
    hero: {
      greeting: "Olá, eu sou",
      subtitle: "Engenheiro de Software",
      description:
        "Construo sistemas de ponta a ponta, da interface ao banco de dados, com",
      and: "e",
      viewProjects: "Ver Projetos",
      contactMe: "Entre em Contato",
      scrollDown: "Role para explorar",
      skipIntro: "Pular animação",
    },
    about: {
      title: "Sobre Mim",
      description: "Descrição sobre você...",
      statsYears: "anos de experiência",
      statsProjects: "projetos",
      statsTech: "tecnologias",
    },
    experience: {
      title: "Experiência Profissional",
      company: "Empresa",
      position: "Cargo",
      period: "Período",
      description: "Descrição",
      responsibilities: "Principais entregas",
      technologies: "Tecnologias",
      current: "Atual",
    },
    skills: {
      title: "Habilidades",
      subtitle: "Stack que uso no dia a dia",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        database: "Banco de Dados",
        ai: "IA",
        tools: "Ferramentas",
      },
    },
    projects: {
      title: "Projetos",
      subtitle: "Alguns dos meus trabalhos recentes",
      viewDemo: "Ver Demo",
      viewCode: "Ver Código",
      technologies: "Tecnologias",
      featured: "Destaque",
      viewDetails: "Ver detalhes",
      showMore: "Ver mais projetos",
      showLess: "Mostrar menos",
      closeModal: "Fechar modal",
    },
    contact: {
      title: "Entre em Contato",
      subtitle: "Vamos conversar sobre seu próximo projeto",
      name: "Nome",
      email: "Email",
      message: "Mensagem",
      send: "Enviar Mensagem",
      sending: "Enviando...",
      success: "Mensagem enviada com sucesso!",
      error: "Não foi possível enviar a mensagem. Tente de novo ou escreva para",
      fillAll: "Preencha nome, email e mensagem.",
      mailtoFallback:
        "Abrimos seu aplicativo de email com a mensagem pronta. É só enviar por lá.",
      downloadCV: "Baixar CV",
      socialMedia: "Redes Sociais",
    },
    portfolio: {
      personal: {
        title: "Engenheiro de Software",
        bio: "Graduando em Engenharia da Computação (UNIVASF) com experiência full-stack em sistema interno em produção (TypeScript, Python/FastAPI, PostgreSQL) e 2 anos em TI institucional. Meu foco é transformar demandas de negócio em planos de execução e desenvolver com IA: uso agentes como o Claude Code com especificações claras, validação por testes e revisão de cada mudança.",
      },
      experience: [
        {
          id: 2,
          company: "PS Engenharia",
          position: "Estagiário de Desenvolvimento Full-Stack",
          period: "Setembro 2026 - Atual",
          description:
            "Desenvolvimento full-stack da plataforma interna (ERP/CRM) que centraliza a operação de uma empresa de energia solar: atendimento via WhatsApp, propostas, contratos, homologação, instalações e funil de vendas.",
          responsibilities: [
            "Desenvolvi o fluxo completo do lead em kanban, com regras próprias entre etapas do primeiro contato à instalação: geração automática de proposta, homologação de documentos e assinatura de contratos via API (ZapSign), acionando os agentes de cada etapa e integrado às APIs Omie, WhatsApp Cloud e Meta Conversions.",
            "Refatorei o modelo de leads para que o funil comercial viva no lead, com permissões por papel e dashboards de vendas com comparação entre vendedores.",
            "Construí do zero um chat interno em tempo real, do banco de dados à interface (WebSocket, presença, confirmação de leitura, mensagens de voz), além do mapa visual do processo de cada cliente e de tours guiados de onboarding.",
            "Implementei a aprovação de descontos em níveis com atualização em tempo real e o módulo de homologação, com checklist documental condicional e upload de arquivos.",
            "Desenvolvo com agentes de IA (Claude Code), traduzindo demandas da diretoria e do comercial em especificações e planos de execução, com contexto via AGENTS.md e skills, validação por testes (Pytest, Vitest, Playwright) e revisão de cada diff.",
          ],
        },
        {
          id: 1,
          company: "CPA - UNIVASF",
          position: "Estagiário",
          period: "Novembro 2023 - Novembro 2025",
          description:
            "TI da Comissão Própria de Avaliação: pesquisa institucional, sistemas web internos e automação com IA.",
          responsibilities: [
            "Fui referência de domínio na concepção da nova plataforma de pesquisa institucional, definindo requisitos, fluxos de navegação e interface.",
            "Criei um pipeline de análise de dados com APIs de LLM para a pesquisa institucional (mais de 200 perguntas), reduzindo a geração do relatório de dois meses para duas semanas.",
          ],
        },
      ],
      projects: [
        {
          id: 7,
          title: "Morada — Catálogo de Lotes com Mapa Aéreo",
          description:
            "Catálogo de três conjuntos habitacionais, no ar em produção. Cerca de 60 lotes são polígonos traçados à mão sobre ortofotos de drone: o visitante toca em um e vê preço, área e cômodos. Preço e disponibilidade vêm de uma planilha que o próprio corretor edita, lida no build e revalidada em tempo de execução — a página abre pronta mesmo sem JavaScript. Estático e mobile-first, com orçamento de JS abaixo de 60 KB gzip.",
        },
        {
          id: 10,
          title: "Edifício Morada Jatobá — Fachada Noturna Interativa",
          description:
            "Site de venda dos apartamentos de um edifício residencial. O prédio aparece à noite e gira ao arrastar, com os vidros de cada apartamento acesos na cor da situação (disponível, reservado ou vendido); um painel de elevador leva de andar em andar, e a planta de cada pavimento mostra onde fica cada unidade e abre a ficha com preço, área, fotos e o WhatsApp do corretor. Reaproveita o motor do Morada na mesma base de código, com correções compartilhadas entre os dois sites, e tem um teto de JavaScript conferido a cada build. Em prévia, antes do lançamento; a ilustração é genérica.",
        },
        {
          id: 9,
          title: "Loteamento Massangano — Planta Interativa (UNIC)",
          description:
            "Planta interativa das casas à venda em um loteamento da UNIC Imobiliária. A planta sai do PDF vetorial do loteamento: scripts em Python (PyMuPDF) medem cada lote pelas divisas, leem a disponibilidade pela cor das células da tabela da imobiliária e geram a pirâmide de tiles do mapa. No site, o visitante toca numa quadra e chega às casas, com preço, situação e medidas; preço e situação vêm de uma planilha Google lida no build e revalidada no navegador. Protótipo em validação com o cliente.",
        },
        {
          id: 1,
          title: "Site da Imobiliaria Capitale PNZ",
          description:
            "Plataforma imobiliária para compra de imóveis e terrenos. Possui mapa interativo de lotes, galeria de imagens otimizada e integração com banco de dados em tempo real, focando em performance e UX responsiva.",
        },
        {
          id: 2,
          title: "Plataforma de Pesquisa Institucional UNIVASF",
          description:
            "Concepção da nova plataforma de pesquisa institucional da CPA, que substitui sistemas legados. Atuei como referência de domínio: levantamento de requisitos, fluxos de navegação e definição da interface.",
        },
        {
          id: 3,
          title: "Detecção de Ponto de Colheita com IA",
          description:
            "Desenvolvi uma rede neural convolucional (CNN) para identificar, por meio de imagens de drones, se uma plantação estava pronta para a colheita. Projeto da disciplina de Deep Learning utilizando técnicas avançadas de aprendizado profundo.",
        },
        {
          id: 4,
          title: "Detecção de Estresse e Doenças em Árvores",
          description:
            "Reproduzi modelo de artigo científico que utilizava imagens de folhas para identificar estresse e possíveis doenças em árvores. Projeto focado em aplicação prática de deep learning para agricultura sustentável.",
        },
        {
          id: 5,
          title: "Aplicativo SIBI-UNIVASF",
          description:
            "Aplicativo oficial do Sistema Integrado de Bibliotecas da universidade, desenvolvido com Flutter e metodologia Scrum. Projeto acadêmico focado em desenvolvimento mobile moderno e práticas ágeis.",
        },
        {
          id: 6,
          title: "Aplicativo Caatinga Lens",
          description:
            "Aplicativo criado para o Projeto Escola Verde, com foco em educação ambiental através de tecnologia mobile. Desenvolvido com Flutter utilizando metodologias ágeis de desenvolvimento.",
        },
      ],
    },
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
    },
    hero: {
      greeting: "Hello, I am",
      subtitle: "Software Engineer",
      description:
        "I build systems end to end, from the interface to the database, with",
      and: "and",
      viewProjects: "View Projects",
      contactMe: "Contact Me",
      scrollDown: "Scroll to explore",
      skipIntro: "Skip animation",
    },
    about: {
      title: "About Me",
      description: "Description about you...",
      statsYears: "years of experience",
      statsProjects: "projects",
      statsTech: "Technologies",
    },
    experience: {
      title: "Professional Experience",
      company: "Company",
      position: "Position",
      period: "Period",
      description: "Description",
      responsibilities: "Key contributions",
      technologies: "Technologies",
      current: "Current",
    },
    skills: {
      title: "Skills",
      subtitle: "The stack I use every day",
      categories: {
        frontend: "Frontend",
        backend: "Backend",
        database: "Databases",
        ai: "AI",
        tools: "Tools",
      },
    },
    projects: {
      title: "Projects",
      subtitle: "Some of my recent work",
      viewDemo: "View Demo",
      viewCode: "View Code",
      technologies: "Technologies",
      featured: "Featured",
      viewDetails: "View details",
      showMore: "Show more projects",
      showLess: "Show less",
      closeModal: "Close modal",
    },
    contact: {
      title: "Get In Touch",
      subtitle: "Let's talk about your next project",
      name: "Name",
      email: "Email",
      message: "Message",
      send: "Send Message",
      sending: "Sending...",
      success: "Message sent successfully!",
      error: "Couldn't send your message. Try again or write to",
      fillAll: "Please fill in name, email and message.",
      mailtoFallback:
        "We opened your email app with the message ready. Just hit send there.",
      downloadCV: "Download CV",
      socialMedia: "Social Media",
    },
    portfolio: {
      personal: {
        title: "Software Engineer",
        bio: "Computer Engineering undergraduate (UNIVASF) with full-stack experience on an internal system in production (TypeScript, Python/FastAPI, PostgreSQL) and 2 years in institutional IT. I focus on turning business needs into execution plans and on building with AI: I work with agents like Claude Code using clear specs, test-based validation and a review of every change.",
      },
      experience: [
        {
          id: 2,
          company: "PS Engenharia",
          position: "Full-Stack Development Intern",
          period: "September 2026 - Present",
          description:
            "Full-stack development of the internal platform (ERP/CRM) that runs the operations of a solar energy company: WhatsApp customer service, proposals, contracts, utility approval, installations and the sales funnel.",
          responsibilities: [
            "Built the complete lead flow as a kanban with custom rules between stages, from first contact to installation: automatic proposal generation, document approval and contract signing via API (ZapSign), triggering each stage's agents and integrated with the Omie, WhatsApp Cloud and Meta Conversions APIs.",
            "Refactored the lead model so the sales funnel lives on the lead, with role-based permissions and sales dashboards comparing sales reps.",
            "Built a real-time internal chat from scratch, from the database to the interface (WebSocket, presence, read receipts, voice messages), plus a visual map of each customer's process and guided onboarding tours.",
            "Implemented multi-level discount approval with real-time updates and the utility approval module, with a conditional document checklist and file uploads.",
            "Develop with AI agents (Claude Code), turning requests from leadership and sales into specs and execution plans, with context via AGENTS.md and skills, test-based validation (Pytest, Vitest, Playwright) and a review of every diff.",
          ],
        },
        {
          id: 1,
          company: "CPA - UNIVASF",
          position: "Intern",
          period: "November 2023 - November 2025",
          description:
            "IT for the university's Self-Assessment Committee: institutional research, internal web systems and AI automation.",
          responsibilities: [
            "Served as the domain reference in designing the new institutional research platform, defining requirements, navigation flows and the interface.",
            "Built a data analysis pipeline with LLM APIs for the institutional survey (200+ questions), cutting report generation from two months to two weeks.",
          ],
        },
      ],
      projects: [
        {
          id: 7,
          title: "Morada — Lot Catalog with Aerial Map",
          description:
            "Catalog of three housing developments, live in production. Around 60 lots are polygons traced by hand over drone orthophotos: the visitor taps one and sees price, area and rooms. Price and availability come from a spreadsheet the realtor edits, read at build time and revalidated at runtime — the page loads complete even without JavaScript. Static and mobile-first, with a JS budget under 60 KB gzipped.",
        },
        {
          id: 10,
          title: "Morada Jatobá Building — Interactive Night Facade",
          description:
            "Sales website for the apartments of a residential building. The building is shown at night and rotates as you drag, with each apartment's windows lit in the color of its status (available, reserved or sold); an elevator panel moves floor by floor, and each floor plan shows where every unit is and opens a card with price, area, photos and the realtor's WhatsApp. It reuses the Morada engine in the same codebase, sharing fixes between both sites, with a JavaScript budget checked on every build. In preview before launch; the illustration is generic.",
        },
        {
          id: 9,
          title: "Massangano Lots — Interactive Site Plan (UNIC)",
          description:
            "Interactive site plan of the houses for sale in a UNIC real estate development. The map is built from the development's vector PDF: Python scripts (PyMuPDF) measure each lot along its boundaries, read availability from the color of each cell in the realtor's table and generate the map's tile pyramid. On the site, visitors tap a block to reach the houses, with price, status and measurements; price and status come from a Google Sheet read at build time and revalidated in the browser. Prototype being validated with the client.",
        },
        {
          id: 1,
          title: "Capitale Real Estate Website",
          description:
            "Real estate platform for buying properties and land. Features an interactive lot map, optimized image gallery and real-time database integration, focusing on performance and responsive UX.",
        },
        {
          id: 2,
          title: "UNIVASF Institutional Research Platform",
          description:
            "Design of the CPA's new institutional research platform, replacing legacy systems. I served as the domain reference: requirements gathering, navigation flows and interface definition.",
        },
        {
          id: 3,
          title: "AI Harvest Point Detection",
          description:
            "Developed a convolutional neural network (CNN) to identify, through drone images, whether a crop was ready for harvest. Deep Learning course project using advanced deep learning techniques.",
        },
        {
          id: 4,
          title: "Tree Stress and Disease Detection",
          description:
            "Reproduced a scientific paper model that used leaf images to identify stress and possible diseases in trees. Project focused on practical application of deep learning for sustainable agriculture.",
        },
        {
          id: 5,
          title: "SIBI-UNIVASF Application",
          description:
            "Official application of the Integrated Library System of the university, developed with Flutter and Scrum methodology. Academic project focused on modern mobile development and agile practices.",
        },
        {
          id: 6,
          title: "Caatinga Lens Application",
          description:
            "Application created for the Green School Project, focused on environmental education through mobile technology. Developed with Flutter using agile development methodologies.",
        },
      ],
    },
  },
};
