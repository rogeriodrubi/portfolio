// Dados do portfólio - populados com informações do currículo
export const portfolioData = {
  personal: {
    name: "Rogerio von Czekus Drubi",
    title: "Engenheiro de Software",
    // Tecnologias destacadas na frase do topo (Hero)
    heroTech: ["TypeScript", "React", "Svelte", "Python"],
    photo: "/images/profile.jpg",
    email: "rogerioczekus@gmail.com",
    phone: "+55 (74) 98855-6918",
    location: "Juazeiro, BA - Brazil",
    social: {
      github: "https://github.com/rogeriodrubi",
      linkedin: "https://linkedin.com/in/rogerio-drubi",
      twitter: "",
      instagram: "",
    },
  },
  // Textos (cargo, descrição, entregas) ficam em translations.js, na mesma ordem.
  experience: [
    {
      id: 2,
      current: true,
      technologies: [
        "Svelte",
        "TypeScript",
        "Python",
        "FastAPI",
        "PostgreSQL",
        "WebSocket",
        "Docker",
        "Pytest",
        "Vitest",
        "Playwright",
        "Claude Code",
      ],
    },
    {
      id: 1,
      current: false,
      technologies: ["WordPress", "MySQL", "LimeSurvey", "APIs de LLM", "Scrum"],
    },
  ],
  // category: chave em translations.skills.categories; icon: nome em iconMap (Skills.jsx)
  skills: [
    {
      category: "frontend",
      items: [
        { name: "TypeScript", icon: "SiTypescript" },
        { name: "React", icon: "SiReact" },
        { name: "Svelte", icon: "SiSvelte" },
        { name: "Tailwind CSS", icon: "SiTailwindcss" },
      ],
    },
    {
      category: "backend",
      items: [
        { name: "Python", icon: "SiPython" },
        { name: "FastAPI", icon: "SiFastapi" },
        { name: "WebSocket", icon: "FaExchangeAlt" },
        { name: "APIs REST", icon: "FaServer" },
        { name: "Webhooks", icon: "FaPlug" },
      ],
    },
    {
      category: "database",
      items: [
        { name: "PostgreSQL", icon: "SiPostgresql" },
        { name: "MySQL", icon: "SiMysql" },
        { name: "Supabase", icon: "SiSupabase" },
      ],
    },
    {
      category: "ai",
      items: [
        { name: "Claude Code", icon: "SiClaude" },
        { name: "Agentic Coding", icon: "FaRobot" },
        { name: "Context Engineering", icon: "FaLayerGroup" },
        { name: "MCP", icon: "FaNetworkWired" },
        { name: "Human-in-the-loop", icon: "FaUserCheck" },
      ],
    },
    {
      category: "tools",
      items: [
        { name: "Git", icon: "FaGitAlt" },
        { name: "GitHub", icon: "SiGithub" },
        { name: "Docker", icon: "SiDocker" },
        { name: "Vercel", icon: "SiVercel" },
        { name: "Figma", icon: "SiFigma" },
        { name: "Pytest", icon: "SiPytest" },
        { name: "Vitest", icon: "SiVitest" },
        { name: "Playwright", icon: "FaTheaterMasks" },
      ],
    },
  ],
  projects: [
    {
      id: 10,
      title: "Edifício Morada Jatobá — Fachada Noturna Interativa",
      description: "Site de venda dos apartamentos de um edifício residencial.",
      // Print real do site; a prévia animada roda no hover do card e no modal
      image: "/images/project-morada-jatoba.webp",
      preview: "/images/project-morada-jatoba-preview.webp",
      technologies: ["Astro", "TypeScript", "Leaflet", "Cloudflare Workers", "sharp", "Playwright"],
      demoUrl: "https://edificio-morada-noturno.rogerioczekus.workers.dev/",
      codeUrl: "",
      featured: false,
    },
    {
      id: 9,
      title: "Loteamento Massangano — Planta Interativa (UNIC)",
      description: "Planta interativa das casas à venda em um loteamento da UNIC Imobiliária.",
      image: "/images/project-massangano.webp",
      preview: "/images/project-massangano-preview.webp",
      technologies: ["Astro", "TypeScript", "Leaflet", "Python", "PyMuPDF", "Cloudflare Workers", "Playwright"],
      demoUrl: "https://loteamento-massangano.rogerioczekus.workers.dev/",
      codeUrl: "",
      featured: false,
    },
    {
      id: 7,
      title: "Morada — Catálogo de Lotes com Mapa Aéreo",
      description:
        "Catálogo de três conjuntos habitacionais, no ar em produção. Cerca de 60 lotes são polígonos traçados à mão sobre ortofotos de drone: o visitante toca em um e vê preço, área e cômodos. Preço e disponibilidade vêm de uma planilha que o próprio corretor edita, lida no build e revalidada em tempo de execução — a página abre pronta mesmo sem JavaScript. Estático e mobile-first, com orçamento de JS abaixo de 60 KB gzip.",
      image: "/images/project-morada.webp",
      preview: "/images/project-morada-preview.webp",
      technologies: [
        "Astro",
        "TypeScript",
        "Leaflet",
        "Cloudflare Workers",
        "Google Sheets",
        "Playwright",
      ],
      demoUrl: "https://morada.imobiliariacapitale.com",
      codeUrl: "",
      featured: true,
    },
    {
      id: 1,
      title: "Site da Imobiliaria Capitale",
      description:
        "Plataforma imobiliária para compra de imóveis e terrenos. Possui mapa interativo de lotes, galeria de imagens otimizada e integração com banco de dados em tempo real, focando em performance e UX responsiva.",
      image: "/images/project-capitale.jpg",
      technologies: [
        "React 18",
        "Tailwind CSS",
        "shadcn/ui",
        "Supabase",
      ],
      demoUrl: "https://capitalepnz.vercel.app/",
      codeUrl: "https://github.com/rogeriodrubi/capitale",
      featured: true,
    },
    {
      id: 2,
      title: "Plataforma de Pesquisa Institucional UNIVASF",
      description:
        "Concepção da nova plataforma de pesquisa institucional da CPA, que substitui sistemas legados.",
      image: "/images/project-platform.jpg",
      technologies: ["Levantamento de requisitos", "UX/UI", "Fluxos de navegação", "Scrum"],
      demoUrl: "",
      codeUrl: "",
      featured: false,
    },
    {
      id: 3,
      title: "Detecção de Ponto de Colheita com IA",
      description:
        "Desenvolvi uma rede neural convolucional (CNN) para identificar, por meio de imagens de drones, se uma plantação estava pronta para a colheita. Projeto da disciplina de Deep Learning utilizando técnicas avançadas de aprendizado profundo.",
      image: "/images/project-harvest.jpg",
      technologies: ["Python", "Keras", "Deep Learning", "CNN", "Google Colab"],
      demoUrl: "",
      codeUrl: "",
      featured: false,
    },
    {
      id: 4,
      title: "Detecção de Estresse e Doenças em Árvores",
      description:
        "Reproduzi modelo de artigo científico que utilizava imagens de folhas para identificar estresse e possíveis doenças em árvores. Projeto focado em aplicação prática de deep learning para agricultura sustentável.",
      image: "/images/project-disease.jpg",
      technologies: [
        "Python",
        "Keras",
        "Deep Learning",
        "Computer Vision",
        "Google Colab",
      ],
      demoUrl: "",
      codeUrl: "",
      featured: false,
    },
    {
      id: 5,
      title: "Aplicativo SIBI-UNIVASF",
      description:
        "Aplicativo oficial do Sistema Integrado de Bibliotecas da universidade, desenvolvido com Flutter e metodologia Scrum. Projeto acadêmico focado em desenvolvimento mobile moderno e práticas ágeis.",
      image: "/images/project-sibi.jpg",
      technologies: ["Flutter", "Dart", "Scrum", "Mobile Development"],
      demoUrl: "",
      codeUrl: "",
      featured: false,
    },
    {
      id: 6,
      title: "Aplicativo Caatinga Lens",
      description:
        "Aplicativo criado para o Projeto Escola Verde, com foco em educação ambiental através de tecnologia mobile. Desenvolvido com Flutter utilizando metodologias ágeis de desenvolvimento.",
      image: "/images/project-caatinga.jpg",
      technologies: [
        "Flutter",
        "Dart",
        "Scrum",
        "Mobile Development",
        "Environmental Tech",
      ],
      demoUrl: "",
      codeUrl: "",
      featured: false,
    }
  ],
  education: [
    {
      institution: "Universidade Federal do Vale do São Francisco (UNIVASF)",
      course: "Bacharelado em Engenharia da Computação",
      period: "Previsão de conclusão: 2027",
      description:
        "Graduação em andamento com foco em Desenvolvimento Web, Inteligência Artificial e Engenharia de Software.",
    },
  ],
  certifications: [
    {
      name: "AI Automation: Build LLM Apps & AI-Agents with n8n & APIs",
      issuer: "Online Course",
      date: "",
    },
    {
      name: "The Web Developer Bootcamp 2023",
      issuer: "Udemy",
      date: "2023",
    },
    {
      name: "HTML5/CSS3 do Zero",
      issuer: "FreeCodeCamp",
      date: "2021",
    },
    {
      name: "Programa de Extensão Tecnológica – Engenharia de Software na Área da Saúde",
      issuer: "UNIVASF",
      date: "",
    },
    {
      name: "Curso de Python",
      issuer: "Curso em Vídeo (YouTube)",
      date: "2020",
    },
  ],
  languages: [
    { name: "Português", level: "Nativo/C2", icon: "FaFlag" },
    { name: "Inglês", level: "Avançado/C1", icon: "FaFlag" },
    { name: "Espanhol", level: "Básico", icon: "FaFlag" },
  ],
};
