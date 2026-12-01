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
      subtitle: "Desenvolvedor Web",
      description: "Transformo ideias em experiências digitais excepcionais",
      usingTech: "usando",
      andModernTech: "e tecnologias modernas",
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
      statsTech: "Tecnologias",
    },
    experience: {
      title: "Experiência Profissional",
      company: "Empresa",
      position: "Cargo",
      period: "Período",
      description: "Descrição",
      responsibilities: "Responsabilidades",
      technologies: "Tecnologias",
    },
    skills: {
      title: "Habilidades",
      subtitle: "Tecnologias e ferramentas que domino",
      categories: {
        frontend: "Frontend",
        backend: "Backend & Banco de Dados",
        ai: "IA & Automação",
        tools: "Ferramentas & Outros",
      },
    },
    projects: {
      title: "Projetos",
      subtitle: "Alguns dos meus trabalhos recentes",
      viewDemo: "Ver Demo",
      viewCode: "Ver Código",
      technologies: "Tecnologias",
      featured: "Destaque",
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
        title: "Desenvolvedor Web | AI-Augmented Developer",
        bio: "Graduando em Engenharia da Computação com foco em Desenvolvimento Web. Desenvolvo aplicações utilizando HTML, CSS, JavaScript e React, aplicando boas práticas de engenharia de software e desenvolvimento assistido por IA. Possuo experiência na automação da análise de pesquisas com n8n, reduzindo em 40% o tempo de geração de relatórios institucionais. Também atuo com Supabase e Vercel no desenvolvimento e deploy de aplicações web.",
      },
      experience: [
        {
          id: 1,
          company: "UNIVASF - CPA",
          position: "Interno de TI",
          period: "Novembro 2023 - Novembro 2025",
          description:
            "Atuação em desenvolvimento web, automação com IA e desenvolvimento de agentes inteligentes para otimização de processos institucionais.",
          responsibilities: [
            "Desenvolvi fluxos de automação no n8n integrados a LLMs para análise de dados de grandes pesquisas institucionais, reduzindo o tempo de elaboração do relatório anual em 40%",
            "Atuei no desenvolvimento do front da nova plataforma de avaliação para substituir sistemas legados, utilizando Engenharia de Prompt com Taskmaster para gerenciamento de tarefas",
            "Implementei agentes de IA para triagem e resposta automática de e-mails, otimizando o fluxo de atendimento da secretaria ao automatizar protocolos padrões e encaminhamentos inteligentes melhorando e acelerando o suporte técnico à comunidade acadêmica",
            "Desenvolvi e mantive sistemas web internos, garantindo alta disponibilidade e melhorias contínuas em funcionalidades acessadas por docentes e equipes técnicas",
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
          id: 1,
          title: "Site da Imobiliaria Capitale PNZ",
          description:
            "Plataforma imobiliária para compra de imóveis e terrenos. Possui mapa interativo de lotes, galeria de imagens otimizada e integração com banco de dados em tempo real, focando em performance e UX responsiva.",
        },
        {
          id: 2,
          title: "Plataforma de Avaliação UNIVASF",
          description:
            "Desenvolvimento do front-end da nova plataforma de avaliação institucional para substituir sistemas legados. Utilizando Engenharia de Prompt com Taskmaster para gerenciamento de tarefas e versionamento rigoroso via Git.",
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
      subtitle: "Web Developer",
      description: "I transform ideas into exceptional digital experiences",
      usingTech: "using",
      andModernTech: "and modern technologies",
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
      responsibilities: "Responsibilities",
      technologies: "Technologies",
    },
    skills: {
      title: "Skills",
      subtitle: "Technologies and tools I master",
      categories: {
        frontend: "Frontend",
        backend: "Backend & Database",
        ai: "AI & Automation",
        tools: "Tools & Others",
      },
    },
    projects: {
      title: "Projects",
      subtitle: "Some of my recent work",
      viewDemo: "View Demo",
      viewCode: "View Code",
      technologies: "Technologies",
      featured: "Featured",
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
        title: "Web Developer | AI-Augmented Developer",
        bio: "Computer Engineering undergraduate focused on Web Development. Develop web applications using HTML, CSS, JavaScript, and React, applying software engineering best practices and AI-assisted development workflows. Experienced in automating survey analysis with n8n, reducing the time required to generate institutional reports by 40%. Also work with Supabase and Vercel for web application development and deployment.",
      },
      experience: [
        {
          id: 1,
          company: "UNIVASF - CPA",
          position: "IT Intern",
          period: "November 2023 - November 2025",
          description:
            "Worked in web development, AI automation and development of intelligent agents for optimization of institutional processes.",
          responsibilities: [
            "Developed n8n automation workflows integrated with LLMs for data analysis from large institutional surveys, reducing annual report preparation time by 40%",
            "Worked on front-end development of the new evaluation platform to replace legacy systems, using Prompt Engineering with Taskmaster for task management",
            "Implemented AI agents for email screening and automatic response, optimizing the secretariat's service flow by automating standard protocols and intelligent routing, improving and accelerating technical support to the academic community",
            "Developed and maintained internal web systems, ensuring high availability and continuous improvements in features accessed by faculty and technical teams",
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
          id: 1,
          title: "Capitale Real Estate Website",
          description:
            "Real estate platform for buying properties and land. Features an interactive lot map, optimized image gallery and real-time database integration, focusing on performance and responsive UX.",
        },
        {
          id: 2,
          title: "UNIVASF Evaluation Platform",
          description:
            "Front-end development of the new institutional evaluation platform to replace legacy systems. Using Prompt Engineering with Taskmaster for task management and strict versioning via Git.",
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
