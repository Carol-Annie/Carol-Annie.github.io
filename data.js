/**
 * ============================================================================
 * DADOS PESSOAIS CENTRALIZADOS (PT / EN / ES) — Anne C. Rocha
 * ----------------------------------------------------------------------------
 * Informações preenchidas a partir do perfil público do ORCID
 * (0000-0001-6890-8291), CEUR-WS Vol-4239 e Crossref (DOI WBL 2024).
 *
 * Os dados compartilhados (nome, foto, e-mail, links e publicações) ficam
 * uma única vez no bloco principal; os textos traduzidos ficam em "locales".
 * ============================================================================
 */

window.SITE_DATA = {
  // Idioma padrão caso o navegador não esteja em pt/en/es
  defaultLanguage: "pt",

  // Dados compartilhados entre todos os idiomas
  profile: {
    name: "Anne C. Rocha",
    highlightAuthor: "Anne C. Rocha",
    email: "carolannie@ime.usp.br",

    // Links rápidos do cabeçalho (para adicionar GitHub, descomente a linha abaixo)
    links: [
      { key: "lattes", label: { pt: "Lattes", en: "Lattes", es: "Lattes" }, url: "https://busca-cv-lattes.cnpq.br/curriculo/3227002131900903", icon: "cv" },
      { key: "github", label: { pt: "GitHub", en: "GitHub", es: "GitHub" }, url: "https://github.com/Carol-Annie", icon: "github" },
      { key: "linkedin", label: { pt: "LinkedIn", en: "LinkedIn", es: "LinkedIn" }, url: "https://www.linkedin.com/in/anne-c-rocha-4b4600201/", icon: "linkedin" },
      { key: "scholar", label: { pt: "Google Scholar", en: "Google Scholar", es: "Google Scholar" }, url: "https://scholar.google.com/citations?user=q9NourwAAAAJ&hl=pt-BR", icon: "scholar" },
      { key: "orcid", label: { pt: "ORCID", en: "ORCID", es: "ORCID" }, url: "https://orcid.org/0000-0001-6890-8291", icon: "orcid" },
      { key: "email", label: { pt: "E-mail", en: "Email", es: "Correo" }, url: "mailto:carolannie@ime.usp.br", icon: "mail" }
    ]
  },

  // Publicações (compartilhadas entre idiomas; títulos permanecem no idioma original)
  publications: [
    {
      year: 2026,
      title: "Postulates Here, Postulates Everywhere: A Discussion of Contraction Postulates",
      authors: ["Anne C. Rocha", "Renata Wassermann"],
      venue: {
        pt: "24th International Workshop on Non-Monotonic Reasoning (NMR 2026), CEUR Workshop Proceedings, vol. 4239 — Lisboa, Portugal",
        en: "24th International Workshop on Non-Monotonic Reasoning (NMR 2026), CEUR Workshop Proceedings, vol. 4239 — Lisbon, Portugal",
        es: "24th International Workshop on Non-Monotonic Reasoning (NMR 2026), CEUR Workshop Proceedings, vol. 4239 — Lisboa, Portugal"
      },
      type: { pt: "Workshop", en: "Workshop", es: "Workshop" },
      links: [
        { label: "PDF", url: "https://ceur-ws.org/Vol-4239/paper-Rocha-11.pdf" },
        { label: "CEUR-WS", url: "https://ceur-ws.org/Vol-4239/" }
      ],
      bibtex: `@inproceedings{rocha2026postulates,
  title     = {Postulates Here, Postulates Everywhere: A Discussion of Contraction Postulates},
  author    = {Rocha, Anne C. and Wassermann, Renata},
  booktitle = {Proceedings of the 24th International Workshop on Non-Monotonic Reasoning (NMR 2026)},
  series    = {CEUR Workshop Proceedings},
  volume    = {4239},
  address   = {Lisbon, Portugal},
  year      = {2026},
  url       = {https://ceur-ws.org/Vol-4239/paper-Rocha-11.pdf}
}`
    },
    {
      year: 2025,
      title: "Critical analysis of AGM postulates for ontology repair",
      authors: ["Anne C. Rocha", "João Pedro de Lima", "Renata Wassermann"],
      venue: {
        pt: "Brazilian Logic Conference (EBL 2025) — Sociedade Brasileira de Lógica (SBL)",
        en: "Brazilian Logic Conference (EBL 2025) — Brazilian Logic Society (SBL)",
        es: "Brazilian Logic Conference (EBL 2025) — Sociedad Brasileña de Lógica (SBL)"
      },
      type: { pt: "Conferência", en: "Conference", es: "Conferencia" },
      links: [],
      bibtex: `@inproceedings{rocha2025critical,
  title     = {Critical analysis of AGM postulates for ontology repair},
  author    = {Rocha, Anne and Lima, Jo{\\~a}o Pedro de and Wassermann, Renata},
  booktitle = {Brazilian Logic Conference - EBL 2025},
  publisher = {Sociedade Brasileira de L{\\'o}gica - SBL},
  year      = {2025}
}`
    },
    {
      year: 2024,
      title: "Application of Weighted Partial Max-SAT for Post-improvement of the Multiple Traveling Salesman Problem",
      authors: ["João P. Lima", "Anne C. Rocha", "Alexandre Arruda", "Dmontier Jr."],
      venue: {
        pt: "Anais do V Workshop Brasileiro de Lógica (WBL 2024), pp. 9–16 — SBC",
        en: "Proceedings of the V Brazilian Logic Workshop (WBL 2024), pp. 9–16 — SBC",
        es: "Anales del V Workshop Brasileiro de Lógica (WBL 2024), pp. 9–16 — SBC"
      },
      type: { pt: "Workshop", en: "Workshop", es: "Workshop" },
      links: [
        { label: "PDF", url: "https://sol.sbc.org.br/index.php/wbl/article/download/29325/29130" },
        { label: "DOI", url: "https://doi.org/10.5753/wbl.2024.2458" },
        { label: "SBC OpenLib", url: "https://sol.sbc.org.br/index.php/wbl/article/view/29325" }
      ],
      bibtex: `@inproceedings{lima2024wbl,
  author    = {Lima, Jo{\\~a}o P. and Rocha, Anne C. and Arruda, Alexandre and Jr., Dmontier},
  title     = {Application of Weighted Partial Max-SAT for Post-improvement of the Multiple Traveling Salesman Problem},
  booktitle = {Anais do V Workshop Brasileiro de L{\\'o}gica (WBL 2024)},
  location  = {Bras{\\'i}lia/DF},
  pages     = {9--16},
  year      = {2024},
  issn      = {2763-8731},
  publisher = {SBC},
  address   = {Porto Alegre, RS, Brasil},
  doi       = {10.5753/wbl.2024.2458},
  url       = {https://sol.sbc.org.br/index.php/wbl/article/view/29325}
}`
    },
    {
      year: 2023,
      title: "Using a Max-SAT Solver as a Post-Improvement Move for Traveling Salesman Problem",
      authors: ["Anne C. Rocha", "João P. Lima", "Alexandre Arruda", "Dmontier Jr."],
      venue: {
        pt: "Proceedings of the International Conference on Computers and Industrial Engineering (CIE), vol. 2, pp. 908–916",
        en: "Proceedings of the International Conference on Computers and Industrial Engineering (CIE), vol. 2, pp. 908–916",
        es: "Proceedings of the International Conference on Computers and Industrial Engineering (CIE), vol. 2, pp. 908–916"
      },
      type: { pt: "Conferência", en: "Conference", es: "Conferencia" },
      links: [
        { label: "Scopus", url: "https://www.scopus.com/inward/record.url?eid=2-s2.0-85184148222&partnerID=MN8TOARS" }
      ],
      bibtex: `@inproceedings{rocha2023maxsat,
  title     = {Using a Max-SAT Solver as a Post-Improvement Move for Traveling Salesman Problem},
  author    = {Rocha, A. C. and Lima, J. P. and Arruda, A. and Dmontier},
  booktitle = {Proceedings of International Conference on Computers and Industrial Engineering (CIE)},
  volume    = {2},
  pages     = {908--916},
  year      = {2023},
  issn      = {2164-8689},
  isbn      = {9781713886952}
}`
    }
  ],

  // Textos traduzidos por idioma
  locales: {
    /* ----------------------------------------------------------------------
       PORTUGUÊS (pt-BR)
       ---------------------------------------------------------------------- */
    pt: {
      htmlLang: "pt-BR",
      code: "PT",
      meta: {
        title: "Anne C. Rocha — IME-USP",
        description: "Página pessoal de Anne Caroline da Silva Rocha (Anne C. Rocha): mestranda em Ciência da Computação no IME-USP, publicações em Mudança de Crenças, Lógicas de Descrição e Reparo de Ontologias."
      },
      ui: {
        skipLink: "Pular para o conteúdo",
        navAriaLabel: "Navegação principal",
        navEducation: "Formação",
        navPublications: "Publicações",
        navExperience: "Experiência",
        heroAriaLabel: "Apresentação",
        quickLinksAriaLabel: "Links rápidos e contato",
        langAriaLabel: "Selecionar idioma",
        themeToDark: "Ativar modo escuro",
        themeToLight: "Ativar modo claro",
        sectionEducation: "Formação Acadêmica",
        sectionPublications: "Publicações",
        sectionExperience: "Experiência Profissional e Ensino",
        copy: "Copiar",
        copied: "Copiado",
        copyError: "Erro",
        backToTop: "Voltar ao topo ↑"
      },
      profile: {
        eyebrow: "São Paulo, Brasil",
        role: "Mestranda em Ciência da Computação · IME-USP",
        bio: "Sou mestranda em Ciência da Computação no IME-USP (orientada pela Prof.ª Renata Wassermann), pesquisando na interseção entre Mudança de Crenças, Lógicas de Descrição e Reparo de Ontologias, com interesse em Representação de Conhecimento e IA Neurossimbólica. Graduada pela UFC, já atuei como engenheira de dados (ETL) em uma empresa americana de tecnologia e hoje também sou facilitadora na UNIVESP, enquanto curso especialização em processos didático-pedagógicos para EAD."
      },
      education: [
        {
          period: "fev. 2024 – Atual",
          degree: "Mestrado em Ciência da Computação",
          institution: "Instituto de Matemática, Estatística e Ciência da Computação — USP (IME-USP)",
          badge: "Em andamento",
          detail: "Pesquisa na interseção entre Mudança de Crenças (Belief Change), Lógicas de Descrição e Reparo de Ontologias. Orientação: Prof.ª Dr.ª Renata Wassermann."
        },
        {
          period: "Em andamento",
          degree: "Especialização em Processos Didático-Pedagógicos para Cursos na Modalidade a Distância",
          institution: "Universidade Virtual do Estado de São Paulo (UNIVESP)",
          badge: "Em andamento",
          detail: "Formação complementar voltada à prática docente e ao desenho pedagógico na educação a distância."
        },
        {
          period: "fev. 2019 – dez. 2023",
          degree: "Bacharelado em Ciência da Computação",
          institution: "Universidade Federal do Ceará (UFC)",
          badge: "",
          detail: "Investigação da redução do Problema do Caixeiro-Viajante (Traveling Salesman Problem) a formulações de Weighted Partial Max-SAT."
        }
      ],
      experience: [
        {
          period: "Atual",
          role: "Assistente de Ensino (Teaching Assistant)",
          organization: "Universidade Virtual do Estado de São Paulo (UNIVESP)",
          badge: "Ensino",
          description: "Apoio às atividades didáticas na modalidade a distância, atuando em paralelo à pesquisa de mestrado no IME-USP."
        },
        {
          period: "abr. 2023 – set. 2023",
          role: "Engenheira de Dados (Data Engineer)",
          organization: "LocalLabs · Chicago, Illinois, EUA",
          badge: "",
          description: "Desenvolvimento de fluxos e processos de ETL para uma empresa norte-americana de tecnologia."
        }
      ],
      footer: {
        year: new Date().getFullYear(),
        copyrightName: "Anne C. Rocha",
        note: ""
      }
    },

    /* ----------------------------------------------------------------------
       ENGLISH (en)
       ---------------------------------------------------------------------- */
    en: {
      htmlLang: "en",
      code: "EN",
      meta: {
        title: "Anne C. Rocha — IME-USP",
        description: "Personal homepage of Anne Caroline da Silva Rocha (Anne C. Rocha): MSc student in Computer Science at IME-USP, researching Belief Change, Description Logics, and Ontology Repair."
      },
      ui: {
        skipLink: "Skip to content",
        navAriaLabel: "Main navigation",
        navEducation: "Education",
        navPublications: "Publications",
        navExperience: "Experience",
        heroAriaLabel: "Introduction",
        quickLinksAriaLabel: "Quick links and contact",
        langAriaLabel: "Select language",
        themeToDark: "Switch to dark mode",
        themeToLight: "Switch to light mode",
        sectionEducation: "Education",
        sectionPublications: "Publications",
        sectionExperience: "Experience & Teaching",
        copy: "Copy",
        copied: "Copied",
        copyError: "Error",
        backToTop: "Back to top ↑"
      },
      profile: {
        eyebrow: "São Paulo, Brazil",
        role: "MSc Student in Computer Science · IME-USP",
        bio: "I am a Master's student in Computer Science at IME-USP (advised by Prof. Renata Wassermann), researching at the intersection of Belief Change, Description Logics, and Ontology Repair, with interests in Knowledge Representation and Neurosymbolic AI. A UFC graduate, I previously worked as a data engineer (ETL) at an American technology company and am currently also a facilitator at UNIVESP, while pursuing a specialization in didactic-pedagogical processes for distance education."
      },
      education: [
        {
          period: "Feb 2024 – Present",
          degree: "MSc in Computer Science",
          institution: "Institute of Mathematics, Statistics and Computer Science — University of São Paulo (IME-USP)",
          badge: "In progress",
          detail: "Research at the intersection of Belief Change, Description Logics, and Ontology Repair. Advisor: Prof. Renata Wassermann."
        },
        {
          period: "In progress",
          degree: "Specialization in Didactic-Pedagogical Processes for Distance Learning",
          institution: "Virtual University of the State of São Paulo (UNIVESP)",
          badge: "In progress",
          detail: "Complementary training focused on teaching practice and instructional design for distance education."
        },
        {
          period: "Feb 2019 – Dec 2023",
          degree: "BSc in Computer Science",
          institution: "Federal University of Ceará (UFC)",
          badge: "",
          detail: "Investigated the reduction of the Traveling Salesman Problem to Weighted Partial Max-SAT formulations."
        }
      ],
      experience: [
        {
          period: "Present",
          role: "Teaching Assistant",
          organization: "Virtual University of the State of São Paulo (UNIVESP)",
          badge: "Teaching",
          description: "Supporting distance learning courses and student instruction alongside graduate research at IME-USP."
        },
        {
          period: "Apr 2023 – Sep 2023",
          role: "Data Engineer",
          organization: "LocalLabs · Chicago, Illinois, USA",
          badge: "",
          description: "Specialized in ETL pipeline development for an American technology company."
        }
      ],
      footer: {
        year: new Date().getFullYear(),
        copyrightName: "Anne C. Rocha",
        note: ""
      }
    },

    /* ----------------------------------------------------------------------
       ESPAÑOL (es)
       ---------------------------------------------------------------------- */
    es: {
      htmlLang: "es",
      code: "ES",
      meta: {
        title: "Anne C. Rocha — IME-USP",
        description: "Página personal de Anne Caroline da Silva Rocha (Anne C. Rocha): estudiante de maestría en Ciencias de la Computación en el IME-USP, investigando Cambio de Creencias, Lógicas Descriptivas y Reparación de Ontologías."
      },
      ui: {
        skipLink: "Saltar al contenido",
        navAriaLabel: "Navegación principal",
        navEducation: "Formación",
        navPublications: "Publicaciones",
        navExperience: "Experiencia",
        heroAriaLabel: "Presentación",
        quickLinksAriaLabel: "Enlaces rápidos y contacto",
        langAriaLabel: "Seleccionar idioma",
        themeToDark: "Activar modo oscuro",
        themeToLight: "Activar modo claro",
        sectionEducation: "Formación Académica",
        sectionPublications: "Publicaciones",
        sectionExperience: "Experiencia Profesional y Docencia",
        copy: "Copiar",
        copied: "Copiado",
        copyError: "Error",
        backToTop: "Volver arriba ↑"
      },
      profile: {
        eyebrow: "São Paulo, Brasil",
        role: "Estudiante de Maestría en Ciencias de la Computación · IME-USP",
        bio: "Soy estudiante de maestría en Ciencias de la Computación en el IME-USP (orientada por la Prof.ª Renata Wassermann), donde investigo en la intersección entre Cambio de Creencias, Lógicas Descriptivas y Reparación de Ontologías, con interés en Representación del Conocimiento e IA Neurosimbólica. Graduada de la UFC, trabajé anteriormente como ingeniera de datos (ETL) en una empresa estadounidense de tecnología y hoy también soy facilitadora en la UNIVESP, mientras curso una especialización en procesos didáctico-pedagógicos para educación a distancia."
      },
      education: [
        {
          period: "feb. 2024 – Actual",
          degree: "Maestría en Ciencias de la Computación",
          institution: "Instituto de Matemática, Estadística y Ciencias de la Computación — USP (IME-USP)",
          badge: "En curso",
          detail: "Investigación en la intersección entre Cambio de Creencias (Belief Change), Lógicas Descriptivas y Reparación de Ontologías. Orientación: Prof.ª Dra. Renata Wassermann."
        },
        {
          period: "En curso",
          degree: "Especialización en Procesos Didáctico-Pedagógicos para la Educación a Distancia",
          institution: "Universidad Virtual del Estado de São Paulo (UNIVESP)",
          badge: "En curso",
          detail: "Formación complementaria orientada a la práctica docente y al diseño pedagógico en la educación a distancia."
        },
        {
          period: "feb. 2019 – dic. 2023",
          degree: "Grado en Ciencias de la Computación",
          institution: "Universidad Federal de Ceará (UFC)",
          badge: "",
          detail: "Investigación sobre la reducción del Problema del Viajante (Traveling Salesman Problem) a formulaciones de Weighted Partial Max-SAT."
        }
      ],
      experience: [
        {
          period: "Actual",
          role: "Asistente de Docencia (Teaching Assistant)",
          organization: "Universidad Virtual del Estado de São Paulo (UNIVESP)",
          badge: "Docencia",
          description: "Apoyo a las actividades docentes en modalidad a distancia, en paralelo a la investigación de maestría en el IME-USP."
        },
        {
          period: "abr. 2023 – sept. 2023",
          role: "Ingeniera de Datos (Data Engineer)",
          organization: "LocalLabs · Chicago, Illinois, EE. UU.",
          badge: "",
          description: "Desarrollo de flujos y procesos ETL para una empresa estadounidense de tecnología."
        }
      ],
      footer: {
        year: new Date().getFullYear(),
        copyrightName: "Anne C. Rocha",
        note: ""
      }
    }
  }
};
