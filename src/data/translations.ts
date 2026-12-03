import type { Locale } from "@/src/lib/i18n";
import { BLOG_POSTS, type BlogPost } from "./blog-posts";
import {
  ABOUT_RONAN_CONTENT,
  CASES_CONTENT,
  ENGAGEMENT_MODELS,
  EXPANSION_CONTENT,
  FINAL_CTA_CONTENT,
  FOOTER_CONTENT,
  HERO_CONTENT,
  METHODOLOGY_CONTENT,
  METRICS_CONTENT,
  NAVIGATION,
  PRICING_FAQS,
  PROBLEMS_CONTENT,
  SERVICES_CONTENT,
  SOCIAL_PROOF_CONTENT,
  type CaseExperienceItem,
  type EngagementModel,
  type ExpansionPillar,
  type FaqItem,
  type MethodologyStepItem,
  type NavLinkItem,
  type ProblemItem,
  type ServiceAreaItem,
  type SocialValidationItem,
  type StatMetric,
  type TechStackCategory,
} from "./site-content";

export interface SiteDictionary {
  themeToggle: {
    toLight: string;
    toDark: string;
  };
  navigation: {
    primaryLinks: NavLinkItem[];
    pagesLabel: string;
    pagesMenu: NavLinkItem[];
    cta: { label: string; href: string };
    openMenu: string;
    closeMenu: string;
    primaryNavAria: string;
    allPagesAria: string;
    mobileNavAria: string;
    homeAria: string;
  };
  hero: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    backdropImage: string;
    backdropAlt: string;
    leftCard: {
      kicker: string;
      title: string;
      items: string[];
    };
    centerCard: {
      role: string;
      scope: string;
    };
    rightCard: {
      kicker: string;
      title: string;
      highlight: string;
      items: string[];
    };
  };
  metrics: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    sectorPills: string[];
    stats: StatMetric[];
  };
  problems: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    backdropImage: string;
    backdropAlt: string;
    cta: { label: string; href: string };
    items: ProblemItem[];
  };
  services: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    capabilitiesLabel: string;
    cta: { label: string; href: string };
    items: ServiceAreaItem[];
  };
  methodology: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    deliverablePrefix: string;
    steps: MethodologyStepItem[];
    techStack: {
      kicker: string;
      title: string;
      subtitle: string;
      categories: TechStackCategory[];
    };
  };
  expansion: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    backdropImage: string;
    backdropAlt: string;
    mapCard: {
      badge: string;
      statValue: string;
      statLabel: string;
      corridorsLabel: string;
      regions: { name: string; detail: string }[];
    };
    pillars: ExpansionPillar[];
    cta: { label: string; href: string };
  };
  cases: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    filterAllLabel: string;
    areaLabels: Record<CaseExperienceItem["area"], string>;
    contextLabel: string;
    interventionLabel: string;
    evidenceLabel: string;
    readAnalysisLabel: string;
    items: CaseExperienceItem[];
  };
  socialProof: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    items: SocialValidationItem[];
  };
  aboutRonan: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    portraitImage: string;
    portraitAlt: string;
    leadParagraph: string;
    secondParagraph: string;
    primaryCta: { label: string; href: string };
    secondaryCta: { label: string; href: string };
    pillars: {
      number: string;
      title: string;
      description: string;
    }[];
  };
  finalCta: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    backdropImage: string;
    backdropAlt: string;
    forWhomHeading: string;
    qualificationBullets: string[];
    referenceNote: string;
  };
  engagement: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    subtitle: string;
    recommendedBadge: string;
    scopeHeading: string;
    models: EngagementModel[];
    faqHeadingPrefix: string;
    faqHeadingItalic: string;
    faqs: FaqItem[];
  };
  blog: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    subtitle: string;
    readMoreLabel: string;
    backToAllLabel: string;
    moreFromPrefix: string;
    filterAria: string;
    categoryLabels: Record<"All" | BlogPost["category"], string>;
    posts: BlogPost[];
  };
  contact: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    form: {
      fullName: string;
      fullNamePlaceholder: string;
      role: string;
      rolePlaceholder: string;
      workEmail: string;
      workEmailPlaceholder: string;
      company: string;
      companyPlaceholder: string;
      website: string;
      websitePlaceholder: string;
      industry: string;
      industryPlaceholder: string;
      industryOptions: { value: string; label: string }[];
      monthlyRevenue: string;
      monthlyRevenuePlaceholder: string;
      revenueOptions: { value: string; label: string }[];
      channels: string;
      channelOptions: { value: string; label: string }[];
      challenge: string;
      challengePlaceholder: string;
      submitLabel: string;
      receivedTitle: string;
      receivedPrefix: string;
      receivedMiddle: string;
      receivedSuffix: string;
      sendAnother: string;
      errors: {
        nameRequired: string;
        roleRequired: string;
        emailRequired: string;
        emailInvalid: string;
        companyRequired: string;
        industryRequired: string;
        revenueRequired: string;
        channelsRequired: string;
        messageShort: string;
      };
    };
  };
  licensing: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    intro: string;
    backHomeLabel: string;
    cards: {
      title: string;
      beforeCode: string;
      code: string;
      afterCode: string;
    }[];
  };
  footer: {
    newsletterTitle: string;
    newsletterAria: string;
    emailLabel: string;
    newsletterPlaceholder: string;
    newsletterButton: string;
    subscribedMessage: string;
    rightsReserved: string;
    columns: {
      heading: string;
      links: NavLinkItem[];
    }[];
  };
}

const ES_DICTIONARY: SiteDictionary = {
  themeToggle: {
    toLight: "Cambiar a modo claro",
    toDark: "Cambiar a modo oscuro",
  },
  navigation: {
    primaryLinks: [...NAVIGATION.primaryLinks],
    pagesLabel: "Explorar",
    pagesMenu: [...NAVIGATION.pagesMenu],
    cta: { ...NAVIGATION.cta },
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    primaryNavAria: "Navegación principal",
    allPagesAria: "Secciones y páginas del sitio",
    mobileNavAria: "Navegación móvil",
    homeAria: "Inicio — Ronan Lavorato",
  },
  hero: {
    ...HERO_CONTENT,
    primaryCta: { ...HERO_CONTENT.primaryCta },
    secondaryCta: { ...HERO_CONTENT.secondaryCta },
    leftCard: {
      kicker: "Palancas de ingresos",
      title: "Sistema comercial completo",
      items: [
        "Adquisición cualificada y CAC",
        "Conversión comercial y cierre",
        "Retención, recompra y LTV",
        "Omnicanalidad & Mercado Libre",
      ],
    },
    centerCard: {
      role: "Revenue Growth & Commercial Strategy",
      scope: "+15 mercados · Dirección Comercial & Escalamiento",
    },
    rightCard: {
      kicker: "Perfil de empresas",
      title: "Operaciones en marcha",
      highlight: "USD 100K+",
      items: [
        "Founders, CEOs, COOs y Dir. Comerciales",
        "Ecommerce, Retail, EdTech, B2C y B2B",
        "Foco en facturación neta y rentabilidad",
      ],
    },
  },
  metrics: {
    kicker: METRICS_CONTENT.kicker,
    headlinePrefix: METRICS_CONTENT.headlinePrefix,
    headlineItalic: METRICS_CONTENT.headlineItalic,
    headlineSuffix: METRICS_CONTENT.headlineSuffix,
    subtitle: METRICS_CONTENT.subtitle,
    sectorPills: [...METRICS_CONTENT.sectorPills],
    stats: [...METRICS_CONTENT.stats],
  },
  problems: {
    kicker: PROBLEMS_CONTENT.kicker,
    headlinePrefix: PROBLEMS_CONTENT.headlinePrefix,
    headlineItalic: PROBLEMS_CONTENT.headlineItalic,
    headlineSuffix: PROBLEMS_CONTENT.headlineSuffix,
    subtitle: PROBLEMS_CONTENT.subtitle,
    backdropImage: PROBLEMS_CONTENT.backdropImage,
    backdropAlt: PROBLEMS_CONTENT.backdropAlt,
    cta: { ...PROBLEMS_CONTENT.cta },
    items: [...PROBLEMS_CONTENT.items],
  },
  services: {
    kicker: SERVICES_CONTENT.kicker,
    headlinePrefix: SERVICES_CONTENT.headlinePrefix,
    headlineItalic: SERVICES_CONTENT.headlineItalic,
    headlineSuffix: SERVICES_CONTENT.headlineSuffix,
    subtitle: SERVICES_CONTENT.subtitle,
    capabilitiesLabel: "Capacidades principales",
    cta: { ...SERVICES_CONTENT.cta },
    items: [...SERVICES_CONTENT.items],
  },
  methodology: {
    kicker: METHODOLOGY_CONTENT.kicker,
    headlinePrefix: METHODOLOGY_CONTENT.headlinePrefix,
    headlineItalic: METHODOLOGY_CONTENT.headlineItalic,
    headlineSuffix: METHODOLOGY_CONTENT.headlineSuffix,
    subtitle: METHODOLOGY_CONTENT.subtitle,
    deliverablePrefix: "Resultado:",
    steps: [...METHODOLOGY_CONTENT.steps],
    techStack: {
      kicker: METHODOLOGY_CONTENT.techStack.kicker,
      title: METHODOLOGY_CONTENT.techStack.title,
      subtitle: METHODOLOGY_CONTENT.techStack.subtitle,
      categories: METHODOLOGY_CONTENT.techStack.categories.map((cat) => ({
        ...cat,
        tools: [...cat.tools],
      })),
    },
  },
  expansion: {
    kicker: EXPANSION_CONTENT.kicker,
    headlinePrefix: EXPANSION_CONTENT.headlinePrefix,
    headlineItalic: EXPANSION_CONTENT.headlineItalic,
    headlineSuffix: EXPANSION_CONTENT.headlineSuffix,
    subtitle: EXPANSION_CONTENT.subtitle,
    backdropImage: EXPANSION_CONTENT.backdropImage,
    backdropAlt: EXPANSION_CONTENT.backdropAlt,
    mapCard: {
      badge: EXPANSION_CONTENT.mapCard.badge,
      statValue: EXPANSION_CONTENT.mapCard.statValue,
      statLabel: EXPANSION_CONTENT.mapCard.statLabel,
      corridorsLabel: EXPANSION_CONTENT.mapCard.corridorsLabel,
      regions: [...EXPANSION_CONTENT.mapCard.regions],
    },
    pillars: [...EXPANSION_CONTENT.pillars],
    cta: { ...EXPANSION_CONTENT.cta },
  },
  cases: {
    kicker: CASES_CONTENT.kicker,
    headlinePrefix: CASES_CONTENT.headlinePrefix,
    headlineItalic: CASES_CONTENT.headlineItalic,
    headlineSuffix: CASES_CONTENT.headlineSuffix,
    subtitle: CASES_CONTENT.subtitle,
    filterAllLabel: CASES_CONTENT.filterAllLabel,
    areaLabels: {
      "Ecommerce & Mercado Libre": "Ecommerce & Mercado Libre",
      "Equipos & Conversión": "Equipos & Conversión",
      "Adquisición & Expansión": "Adquisición & Expansión",
    },
    contextLabel: "Contexto operativo",
    interventionLabel: "Intervención comercial",
    evidenceLabel: "Respaldo / Indicador",
    readAnalysisLabel: "Ver desarrollo ejecutivo",
    items: [...CASES_CONTENT.items],
  },
  socialProof: {
    kicker: SOCIAL_PROOF_CONTENT.kicker,
    headlinePrefix: SOCIAL_PROOF_CONTENT.headlinePrefix,
    headlineItalic: SOCIAL_PROOF_CONTENT.headlineItalic,
    headlineSuffix: SOCIAL_PROOF_CONTENT.headlineSuffix,
    subtitle: SOCIAL_PROOF_CONTENT.subtitle,
    items: [...SOCIAL_PROOF_CONTENT.items],
  },
  aboutRonan: {
    kicker: ABOUT_RONAN_CONTENT.kicker,
    headlinePrefix: ABOUT_RONAN_CONTENT.headlinePrefix,
    headlineItalic: ABOUT_RONAN_CONTENT.headlineItalic,
    headlineSuffix: ABOUT_RONAN_CONTENT.headlineSuffix,
    portraitImage: ABOUT_RONAN_CONTENT.portraitImage,
    portraitAlt: ABOUT_RONAN_CONTENT.portraitAlt,
    leadParagraph: ABOUT_RONAN_CONTENT.leadParagraph,
    secondParagraph: ABOUT_RONAN_CONTENT.secondParagraph,
    primaryCta: {
      label: "Evaluar oportunidades de crecimiento",
      href: "/#evaluacion",
    },
    secondaryCta: {
      label: "Ver áreas de servicio",
      href: "/#servicios",
    },
    pillars: [...ABOUT_RONAN_CONTENT.pillars],
  },
  finalCta: {
    kicker: FINAL_CTA_CONTENT.kicker,
    headlinePrefix: FINAL_CTA_CONTENT.headlinePrefix,
    headlineItalic: FINAL_CTA_CONTENT.headlineItalic,
    headlineSuffix: FINAL_CTA_CONTENT.headlineSuffix,
    subtitle: FINAL_CTA_CONTENT.subtitle,
    backdropImage: FINAL_CTA_CONTENT.backdropImage,
    backdropAlt: FINAL_CTA_CONTENT.backdropAlt,
    forWhomHeading: "Qué abordamos en la evaluación inicial",
    qualificationBullets: [...FINAL_CTA_CONTENT.qualificationBullets],
    referenceNote:
      "Enfoque exclusivo en operaciones activas con búsqueda real de crecimiento en facturación, conversión, recompra o expansión.",
  },
  engagement: {
    kicker: "Modelos de trabajo",
    headlinePrefix: "Formatos de intervención",
    headlineItalic: "comercial",
    subtitle:
      "Cada intervención se estructura a medida luego de evaluar la operación actual, los canales de venta y el potencial real de crecimiento.",
    recommendedBadge: "Más solicitado",
    scopeHeading: "Alcance principal",
    models: [...ENGAGEMENT_MODELS],
    faqHeadingPrefix: "Preguntas",
    faqHeadingItalic: "frecuentes",
    faqs: [...PRICING_FAQS],
  },
  blog: {
    kicker: "Perspectiva y análisis comercial",
    headlinePrefix: "Criterios de ejecución y",
    headlineItalic: "casos",
    subtitle:
      "Análisis directos sobre adquisición, conversión de equipos, retención/LTV, operación en Mercado Libre y expansión comercial.",
    readMoreLabel: "Leer análisis completo",
    backToAllLabel: "Volver a todos los análisis",
    moreFromPrefix: "Más análisis de",
    filterAria: "Filtrar análisis por eje comercial",
    categoryLabels: {
      All: "Todos",
      "Acquisition & Funnel": "Adquisición y Conversión",
      "Retention & LTV": "Retención y LTV",
      "Omnichannel & Expansion": "Omnicanalidad y Expansión",
    },
    posts: BLOG_POSTS,
  },
  contact: {
    kicker: "Calificación empresarial",
    headlinePrefix: "Solicitá una evaluación",
    headlineItalic: "estratégica",
    headlineSuffix: "de tu operación",
    subtitle:
      "Completá los datos clave de tu empresa para evaluar oportunidades de crecimiento en facturación, rentabilidad comercial y escalabilidad.",
    form: {
      fullName: "Nombre *",
      fullNamePlaceholder: "Ej. Martín Gómez",
      role: "Cargo *",
      rolePlaceholder: "CEO, Founder, COO, Director Comercial...",
      workEmail: "Email corporativo *",
      workEmailPlaceholder: "martin@empresa.com",
      company: "Empresa *",
      companyPlaceholder: "Nombre de la empresa",
      website: "Sitio web",
      websitePlaceholder: "https://empresa.com",
      industry: "Industria *",
      industryPlaceholder: "Seleccionar industria",
      industryOptions: [
        { value: "ecommerce-d2c", label: "Ecommerce / D2C" },
        { value: "retail-omnichannel", label: "Retail / Omnicanal" },
        { value: "b2b-services", label: "B2B / Servicios Corporativos" },
        { value: "edtech", label: "EdTech / Educación" },
        { value: "consumer-brands", label: "Consumo / Marcas Propias" },
        { value: "tech-saas", label: "Tecnología / Software" },
        { value: "other", label: "Otra industria" },
      ],
      monthlyRevenue: "Facturación mensual aproximada *",
      monthlyRevenuePlaceholder: "Seleccionar rango actual",
      revenueOptions: [
        { value: "under-10k", label: "Menos de USD 10.000 / mes" },
        { value: "10k-25k", label: "USD 10.000 – USD 25.000 / mes (USD 120K–300K/año)" },
        { value: "25k-80k", label: "USD 25.000 – USD 80.000 / mes" },
        { value: "80k-250k", label: "USD 80.000 – USD 250.000 / mes" },
        { value: "over-250k", label: "Más de USD 250.000 / mes" },
      ],
      channels: "Canales de venta actuales *",
      channelOptions: [
        { value: "ecommerce", label: "Ecommerce propio" },
        { value: "mercadolibre", label: "Mercado Libre / Marketplaces" },
        { value: "sales-team", label: "Equipo comercial / Closers" },
        { value: "retail", label: "Tiendas físicas / Retail" },
        { value: "b2b-direct", label: "Venta directa B2B" },
        { value: "paid-media", label: "Paid Media (Meta / Google)" },
      ],
      challenge: "Principal desafío comercial *",
      challengePlaceholder:
        "Describí brevemente el principal cuello de botella actual (facturación estancada, baja conversión, falta de recompra, integración de canales o escala de equipo)...",
      submitLabel: "Evaluar oportunidades de crecimiento",
      receivedTitle: "Solicitud de evaluación registrada",
      receivedPrefix: "Gracias,",
      receivedMiddle:
        ". Revisaré los indicadores iniciales de tu operación y responderé a",
      receivedSuffix: "para coordinar una conversación ejecutiva.",
      sendAnother: "Enviar otra solicitud",
      errors: {
        nameRequired: "Ingresá tu nombre y apellido.",
        roleRequired: "Indicá tu cargo en la empresa.",
        emailRequired: "Ingresá tu email corporativo.",
        emailInvalid: "Ingresá un email corporativo válido.",
        companyRequired: "Ingresá el nombre de tu empresa.",
        industryRequired: "Seleccioná la industria principal.",
        revenueRequired: "Seleccioná el rango de facturación mensual.",
        channelsRequired: "Seleccioná al menos un canal de venta activo.",
        messageShort:
          "Detallá brevemente el principal desafío comercial (mínimo 10 caracteres).",
      },
    },
  },
  licensing: {
    kicker: "Arquitectura de contenido",
    headlinePrefix: "Estructura modular y",
    headlineItalic: "evidencia",
    intro:
      "Todos los indicadores, servicios, casos y validaciones de LinkedIn están centralizados en módulos TypeScript tipados para actualizar evidencia verificable sin alterar el diseño.",
    backHomeLabel: "Volver al inicio",
    cards: [
      {
        title: "01. Posicionamiento, Servicios y Métricas",
        beforeCode:
          "Actualizá indicadores verificables, áreas de intervención y modelos de trabajo en ",
        code: "src/data/site-content.ts",
        afterCode: " y su versión bilingüe en src/data/translations.ts.",
      },
      {
        title: "02. Casos Reales y Recomendaciones de LinkedIn",
        beforeCode:
          "Incorporá casos auditables y citas reales de LinkedIn en ",
        code: "SOCIAL_PROOF_CONTENT / CASES_CONTENT",
        afterCode:
          " conservando intacta la grilla y el carrusel de validación ejecutiva.",
      },
      {
        title: "03. Activos Visuales y Fotografía Personal",
        beforeCode:
          "La fotografía ejecutiva y fondos atmosféricos del sistema visual se sirven localmente desde ",
        code: "public/images/",
        afterCode: ".",
      },
    ],
  },
  footer: {
    newsletterTitle: FOOTER_CONTENT.newsletterTitle,
    newsletterAria: "Suscripción a notas de estrategia comercial",
    emailLabel: "Email corporativo",
    newsletterPlaceholder: FOOTER_CONTENT.newsletterPlaceholder,
    newsletterButton: FOOTER_CONTENT.newsletterButton,
    subscribedMessage:
      "Suscripción registrada. Recibirás próximos análisis sobre Revenue Growth.",
    rightsReserved: "Todos los derechos reservados.",
    columns: FOOTER_CONTENT.columns.map((col) => ({
      heading: col.heading,
      links: [...col.links],
    })),
  },
};

const EN_BLOG_POSTS: BlogPost[] = [
  {
    ...BLOG_POSTS[0],
    title:
      "True Omnichannel Execution: Coordinating D2C Ecommerce, Mercado Libre, and Retail Without Eroding Margin",
    excerpt:
      "Why companies managing webstores, marketplaces, and retail locations in silos stall their commercial profitability—and how to unify them.",
    readTime: "Executive read · 5 min",
    coverAlt: "Omnichannel commercial architecture — Ronan Lavorato",
    verifiedMetricBadge: "Ecommerce · Mercado Libre · Retail",
    sections: [
      {
        heading: "The Hidden Margin Cost of Disconnected Channels",
        paragraphs: [
          "In many growing companies, Mercado Libre, the direct ecommerce store, and inside sales or physical retail compete for the same inventory with conflicting pricing policies and zero customer continuity.",
          "The typical outcome is top-line volume growth paired with net margin erosion, as marketplace fees, fulfillment friction, and misattributed ad spend absorb operating profit.",
        ],
      },
      {
        heading: "Margin-Driven Multichannel Architecture",
        paragraphs: [
          "Every sales channel plays a distinct strategic role. Marketplaces capture high-intent demand and velocity; direct channels build customer data ownership, repeat purchase, and contribution margin.",
          "Unifying catalog governance, channel-adjusted pricing, inventory allocation, and post-purchase retention turns isolated channels into a coordinated commercial engine.",
        ],
      },
    ],
  },
  {
    ...BLOG_POSTS[1],
    title:
      "From Individual Effort to Conversion Systems: Scaling Commercial Teams Predictably",
    excerpt:
      "Operational lessons from training 1,000+ sales reps and closers and leading over 2,000 commercial coaching sessions.",
    readTime: "Executive read · 6 min",
    coverAlt: "Sales conversion and team performance — Ronan Lavorato",
    verifiedMetricBadge: "1,000+ closers trained · 2,000+ coaching sessions",
    sections: [
      {
        heading: "Why Increasing Ad Spend Never Fixes a Broken Funnel",
        paragraphs: [
          "When revenue plateaus, leadership often pushes for higher media budgets. Yet auditing CRM pipelines and sales conversations reveals that the steepest drop-offs happen in response speed, lead qualification, and structured follow-up.",
          "Without clear stage criteria and commercial KPIs, doubling lead volume merely multiplies operational leakage and inflates acquisition cost.",
        ],
      },
      {
        heading: "Process, CRM Governance, Buyer Psychology, and Coaching",
        paragraphs: [
          "Scaling a sales organization requires four synchronized pillars: clean CRM stages, objective qualification rules, messaging grounded in real buyer decision psychology, and consistent call/deal auditing.",
          "Data-backed coaching across contact rate, qualified meetings, proposal velocity, and close rate removes founder dependency and builds repeatable performance.",
        ],
      },
    ],
  },
  {
    ...BLOG_POSTS[2],
    title:
      "Retention, Repurchase, and Market Expansion: The Equation Behind Profitable Growth",
    excerpt:
      "How to pair disciplined customer acquisition with automated LTV cycles and structured international market entry.",
    readTime: "Executive read · 6 min",
    coverAlt: "Retention, LTV, and international expansion — Ronan Lavorato",
    verifiedMetricBadge: "15+ international markets · +3M USD revenue generated",
    sections: [
      {
        heading: "Repurchase as the Engine of Margin and Scale",
        paragraphs: [
          "As paid acquisition costs rise across competitive verticals, businesses relying solely on first-order margin hit a hard ceiling on growth.",
          "Deploying lifecycle segmentation, replenishment triggers, dormant-account reactivation, and structured cross-selling expands LTV and funds stronger market capture.",
        ],
      },
      {
        heading: "What to Validate Before Entering a New Country",
        paragraphs: [
          "Cross-border expansion demands far more than translating ad copy: it requires validating local unit economics, payment methods, fulfillment, buyer trust signals, and unified KPI governance.",
          "A disciplined commercial operation in your core market provides the blueprint required to open new territories without losing operational control.",
        ],
      },
    ],
  },
];

const EN_DICTIONARY: SiteDictionary = {
  themeToggle: {
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
  },
  navigation: {
    primaryLinks: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/#servicios" },
      { label: "Cases", href: "/#casos" },
      { label: "About Ronan", href: "/#sobre-ronan" },
    ],
    pagesLabel: "Explore",
    pagesMenu: [
      { label: "Home (10 sections)", href: "/" },
      { label: "Services & Methodology", href: "/features" },
      { label: "Engagement Models", href: "/pricing" },
      { label: "Cases & Insights", href: "/blog" },
      { label: "About Ronan Lavorato", href: "/about" },
      { label: "Strategic Evaluation", href: "/contact" },
    ],
    cta: {
      label: "Evaluate growth",
      href: "/#evaluacion",
    },
    openMenu: "Open menu",
    closeMenu: "Close menu",
    primaryNavAria: "Primary navigation",
    allPagesAria: "Site sections and pages",
    mobileNavAria: "Mobile navigation",
    homeAria: "Home — Ronan Lavorato",
  },
  hero: {
    kicker: "Ronan Lavorato | Revenue Growth & Commercial Strategy",
    headlinePrefix: "Commercial direction and execution to",
    headlineItalic: "scale",
    headlineSuffix: "your revenue",
    subtitle:
      "I help established companies ($100K+ revenue) identify growth opportunities, optimize commercial operations, and scale revenue through acquisition, conversion, repurchase, and omnichannel execution.",
    primaryCta: {
      label: "Evaluate growth opportunities",
      href: "/#evaluacion",
    },
    secondaryCta: {
      label: "Analyze my commercial operation",
      href: "/#servicios",
    },
    backdropImage: HERO_CONTENT.backdropImage,
    backdropAlt: "Clear blue sky backdrop behind Ronan Lavorato value proposition",
    leftCard: {
      kicker: "Revenue Levers",
      title: "Full commercial system",
      items: [
        "Qualified acquisition & CAC control",
        "Funnel conversion & sales closing",
        "Retention, repurchase & LTV",
        "Omnichannel & Mercado Libre",
      ],
    },
    centerCard: {
      role: "Revenue Growth & Commercial Strategy",
      scope: "15+ markets · Commercial Direction & Scaling",
    },
    rightCard: {
      kicker: "Target Companies",
      title: "Active operations",
      highlight: "USD 100K+",
      items: [
        "Founders, CEOs, COOs & Sales Directors",
        "Ecommerce, Retail, EdTech, B2C & B2B",
        "Focused on net revenue and profitability",
      ],
    },
  },
  metrics: {
    kicker: "Verified Track Record",
    headlinePrefix: "Commercial experience backed by",
    headlineItalic: "real-world",
    headlineSuffix: "execution",
    subtitle:
      "Verifiable figures built across international market entries, sales force development, and direct commercial execution in ecommerce, retail, EdTech, and B2C.",
    sectorPills: [
      "Ecommerce & D2C",
      "Mercado Libre & Marketplaces",
      "Retail & Omnichannel",
      "EdTech",
      "B2C & B2B Operations",
    ],
    stats: [
      {
        id: "international-markets",
        value: 15,
        prefix: "+",
        label: "International markets",
        context:
          "Direct operational experience opening, adapting, and managing commercial execution across 15+ markets.",
      },
      {
        id: "direct-revenue",
        value: 3,
        prefix: "+",
        suffix: "M USD",
        label: "Revenue generated",
        context:
          "Over USD 3 million generated across commercial operations, sales execution, and revenue scaling.",
      },
      {
        id: "trained-closers",
        value: 1000,
        prefix: "+",
        label: "Sales reps & closers trained",
        context:
          "Commercial professionals trained in consultative selling, qualification, objection handling, and closing.",
      },
      {
        id: "coaching-sessions",
        value: 2000,
        prefix: "+",
        label: "Commercial coaching sessions",
        context:
          "Hands-on pipeline reviews, call audits, KPI tracking, and individual sales performance coaching.",
      },
    ],
  },
  problems: {
    kicker: "Proven Operational Results",
    headlinePrefix: "Verified impact across",
    headlineItalic: "revenue,",
    headlineSuffix: "teams, and market expansion",
    subtitle:
      "Real executive interventions driving billing growth, marketplace launches, commercial team development, and AI-powered retention.",
    backdropImage: PROBLEMS_CONTENT.backdropImage,
    backdropAlt: "Atmospheric sky backdrop behind verified company results",
    cta: {
      label: "Evaluate growth opportunities",
      href: "/#evaluacion",
    },
    items: [
      {
        id: "lqmtm",
        company: "Lo Que Mastica Tu Mascota",
        sector: "Pet Shop Chain · +17 Stores · Retail",
        visualType: "lqmtm",
        featured: true,
        image: "/images/cases/lqmtm-logo.png",
        backdropPhoto: "/images/cases/lqmtm-warehouse.jpg",
        imageAlt:
          "Large pet food distribution warehouse — Lo Que Mastica Tu Mascota",
        metrics: [
          "700M to 1,000M in 3 months",
          "$0 → $50M Mercado Libre",
        ],
        description:
          "From a local business to an integrated sales ecosystem across +17 stores.",
        kpis: [
          {
            value: "700Mill to 1000Mill",
            label: "in 3 months",
          },
          {
            value: "$0 → $50M",
            label: "Mercado Libre built from scratch in 40 days",
            brand: "mercadolibre",
          },
          {
            value: "+17",
            label: "Retail stores connected to an omnichannel strategy",
          },
          {
            value: "360°",
            label: "From first purchase to repeat purchase",
          },
        ],
        headline: "From a local business to an integrated sales ecosystem.",
        paragraphs: [
          "Commercial expansion from La Plata into Greater Buenos Aires (AMBA) and new markets—connecting physical stores, Meta Ads, Odoo, and Mercado Libre under one unified growth strategy.",
          "Developed an acquisition and retention system integrating consumption data, buying behavior, and replenishment cycles to turn isolated purchases into recurring customers.",
        ],
        pillarsLine: "Acquisition · Conversion · Retention · Repurchase",
        stackTags: [
          "Mercado Libre",
          "Meta Ads",
          "Odoo",
          "BI & Analytics",
        ],
      },
      {
        id: "kodland",
        company: "Kodland",
        sector: "International EdTech · LATAM & Spain",
        visualType: "kodland",
        bentoPrimary: true,
        reachBadge: "Scope: +10 international markets",
        expertiseLabel: "Technologies & Expertise",
        image: "/images/cases/kodland.png",
        imageAlt: "Kodland — International EdTech across LATAM & Spain",
        metrics: [
          "+$45K USD by month 2",
          "+30 people led",
        ],
        description:
          "Commercial leadership and international expansion across 10+ markets.",
        kpis: [
          {
            value: "+$45K USD",
            label: "Monthly revenue reached in the second month",
          },
          {
            value: "+30",
            label: "Team members led",
          },
          {
            value: "+1,000",
            label: "Commercial coaching sessions",
          },
        ],
        headline: "Commercial leadership and international expansion.",
        paragraphs: [
          "Sales team development, training of team leads and sales reps, onboarding optimization, and conversion strategies. Commercial operation across 10+ countries integrating CRM, objection handling, and payment gateways.",
        ],
        stackTags: [
          "Kommo CRM",
          "Sales Coaching",
          "Objection Handling",
          "Payment Gateways",
          "KPI Management",
          "Sales Training",
        ],
      },
      {
        id: "rocket-tech-school",
        company: "Rocket Tech School",
        sector: "EdTech · Market Expansion & B2B",
        visualType: "rts",
        image: "/images/cases/rts-logo.png",
        secondaryImage: "/images/cases/rts-hero.png",
        imageAlt: "Rocket Tech School — International Tech Academy",
        metrics: [
          "7 countries opened",
          "B2B Structure & Core Team",
        ],
        description:
          "Opened and launched commercial operations across 7 countries, restructured the B2B commercial organization, and recruited the foundational core team.",
      },
      {
        id: "algonova",
        company: "Algonova",
        sector: "EdTech · Retention, Processes & AI",
        visualType: "algonova",
        image: "/images/cases/algonova.webp",
        secondaryImage: "/images/cases/algonova-logo.svg",
        imageAlt: "Algonova — International Education Platform",
        metrics: [
          "2x retention revenue",
          "Automation, AI & KPIs",
        ],
        description:
          "Doubled retention billing through workflow automation and AI integration, restructuring commercial KPIs and establishing a leaner, higher-efficiency operating process.",
      },
    ],
  },
  services: {
    kicker: "Intervention Areas",
    headlinePrefix: "Five integrated pillars of",
    headlineItalic: "Revenue Growth",
    headlineSuffix: "and commercial strategy",
    subtitle:
      "Executive intervention across the full revenue lifecycle: from qualified demand capture to funnel conversion, repeat purchase, omnichannel coordination, and market expansion.",
    capabilitiesLabel: "Core capabilities",
    cta: {
      label: "Request a strategic evaluation",
      href: "/#evaluacion",
    },
    items: [
      {
        id: "acquisition",
        number: "01",
        kicker: "01 · Acquisition",
        title: "Revenue Growth & Acquisition",
        summary: "Profitable customer acquisition and demand growth.",
        capabilities: [
          "B2B & B2C acquisition strategy.",
          "Performance and paid channels.",
          "CAC optimization.",
        ],
      },
      {
        id: "conversion",
        number: "02",
        kicker: "02 · Conversion",
        title: "Conversion & Sales Performance",
        summary: "Funnel optimization and commercial team performance.",
        capabilities: [
          "Funnel audits and drop-off points.",
          "Commercial processes and CRM.",
          "Team conversion and productivity.",
        ],
      },
      {
        id: "retention",
        number: "03",
        kicker: "03 · Retention & LTV",
        title: "Retention, Loyalty & Repurchase",
        summary:
          "Systems to increase repeat purchase, frequency, and customer value.",
        capabilities: [
          "Retention and loyalty strategies.",
          "Automated repurchase cycles.",
          "Segmentation, LTV, and cross-selling.",
        ],
      },
      {
        id: "omnichannel",
        number: "04",
        kicker: "04 · Omnichannel",
        title: "Omnichannel & Ecommerce",
        summary: "Channel integration and digital commerce growth.",
        capabilities: [
          "Direct ecommerce and marketplaces.",
          "Online and offline integration.",
          "Checkout optimization.",
        ],
      },
      {
        id: "expansion",
        number: "05",
        kicker: "05 · Strategy & Expansion",
        title: "Commercial Strategy & Market Expansion",
        summary: "Commercial structuring and market expansion.",
        capabilities: [
          "New market opening.",
          "Commercial structure design.",
          "Team direction and development.",
        ],
      },
    ],
  },
  methodology: {
    kicker: "Methodology & Execution Stack",
    headlinePrefix: "From commercial diagnosis to",
    headlineItalic: "measurable",
    headlineSuffix: "operational execution",
    subtitle:
      "I do not deliver static slide decks detached from daily operations. I work across data, processes, channels, and teams to install real execution capacity.",
    deliverablePrefix: "Outcome:",
    steps: [
      {
        id: "diagnosis",
        number: "01.",
        title: "Commercial Diagnosis",
        description:
          "Audit of revenue streams, margins, conversion funnel, CAC, repeat purchase behavior, active channels, and sales team execution.",
        deliverable: "Clear map of bottlenecks and margin leaks.",
      },
      {
        id: "opportunities",
        number: "02.",
        title: "Opportunity Prioritization",
        description:
          "Selection of immediate and structural growth levers ranked by expected financial impact, resources, and operational readiness.",
        deliverable: "Executive roadmap with targets and KPIs.",
      },
      {
        id: "implementation",
        number: "03.",
        title: "Operational Implementation",
        description:
          "Hands-on deployment across acquisition, CRM, sales processes, retention flows, ecommerce/marketplaces, and team training.",
        deliverable: "Processes, channels, and dashboards live in production.",
      },
      {
        id: "optimization",
        number: "04.",
        title: "Continuous Optimization",
        description:
          "Ongoing tracking of conversion, CAC, LTV, and channel profitability to correct deviations and scale predictably.",
        deliverable: "Scalable, KPI-driven commercial operation.",
      },
    ],
    techStack: {
      kicker: "Applied Commercial Capability",
      title: "Technologies & infrastructure to analyze, automate, and scale",
      subtitle:
        "Core technical and commercial pillars used to cross-analyze data, scale high-volume channels, and maximize full-lifecycle profitability.",
      categories: [
        {
          id: "analytics",
          category: "Business Intelligence & Data",
          role: "Database analysis, KPI design, and cross-referencing operational metrics to uncover hidden patterns and build new commercial strategies.",
          tools: ["Databases", "KPIs", "Data Cross-Analysis"],
        },
        {
          id: "ecommerce",
          category: "Mercado Libre · Commercial Scale",
          role: "End-to-end marketplace growth—scaling operations from initial launch past 100M+ in billing.",
          tools: ["Mercado Libre", "0 to +100M", "Catalog Margin"],
        },
        {
          id: "advertising",
          category: "Meta Ads & Mercado Ads",
          role: "Performance advertising specialist across Meta Ads and Mercado Ads focused on profitable capture and measurable ROAS.",
          tools: ["Meta Ads", "Mercado Ads", "Performance & ROAS"],
        },
        {
          id: "retention",
          category: "Retention, Repurchase & Full Lifecycle",
          role: "Specialist in recurring products and end-to-end commercial lifecycle mastery to extract maximum profitability per customer.",
          tools: ["Recurring Repurchase", "Full Lifecycle", "Maximum LTV"],
        },
        {
          id: "funnel",
          category: "Sales Funnel Specialist",
          role: "Full-funnel commercial architecture, auditing, and optimization—from first touchpoint through closing and repeat purchase.",
          tools: ["Full Funnel", "Sales Funnel", "End-to-End Conversion"],
        },
        {
          id: "mindset",
          category: "More than technology, I work on human limitations.",
          role: "Tools organize and accelerate, but no software fixes a lack of conviction, process, or leadership. When a business stalls, the ceiling is rarely technical—it lies in how you decide and execute.",
          tools: ["Evaluate my operation →"],
          isChallengeCard: true,
        },
      ],
    },
  },
  expansion: {
    kicker: "International Expansion",
    headlinePrefix: "Experience opening and managing",
    headlineItalic: "15+ international",
    headlineSuffix: "markets",
    subtitle:
      "Scaling beyond your home market requires adapting value positioning, acquisition channels, pricing, payment methods, and sales execution to local buyer realities.",
    backdropImage: EXPANSION_CONTENT.backdropImage,
    backdropAlt: "Clear horizon representing international market expansion",
    mapCard: {
      badge: "International operational reach",
      statValue: "+15",
      statLabel: "international markets operated",
      corridorsLabel: "Latin America, North America & Europe",
      regions: [
        { name: "LATAM", detail: "Commercial development, ecommerce, and teams." },
        { name: "North America", detail: "Acquisition, sales, and marketplaces." },
        {
          name: "Europe",
          detail: "Remote B2B, EdTech, and digital business operations.",
        },
      ],
    },
    pillars: [
      {
        id: "market-entry",
        number: "01",
        title: "Market Entry & Validation",
        description:
          "Assessment of demand, competitive pricing, local unit economics, and channel selection to enter new territories with controlled risk.",
      },
      {
        id: "local-ops",
        number: "02",
        title: "Channel & Team Deployment",
        description:
          "Launch of local paid acquisition, ecommerce or regional marketplaces, and training of sales reps adapted to local buying behavior.",
      },
      {
        id: "regional-governance",
        number: "03",
        title: "Multi-Market KPI Governance",
        description:
          "Unified tracking of conversion, CAC, LTV, and contribution margin by country for executive-level commercial control.",
      },
    ],
    cta: {
      label: "Evaluate growth opportunities",
      href: "/#evaluacion",
    },
  },
  cases: {
    kicker: "Cases & Applied Experience",
    headlinePrefix: "Execution fronts and",
    headlineItalic: "results",
    headlineSuffix: "across real operations",
    subtitle:
      "Commercial fronts led across ecommerce, Mercado Libre, acquisition, sales team development, and market expansion—structured to incorporate auditable client metrics.",
    filterAllLabel: "All fronts",
    areaLabels: {
      "Ecommerce & Mercado Libre": "Ecommerce & Mercado Libre",
      "Equipos & Conversión": "Sales Teams & Conversion",
      "Adquisición & Expansión": "Acquisition & Expansion",
    },
    contextLabel: "Operational context",
    interventionLabel: "Commercial intervention",
    evidenceLabel: "Backed indicator / Evidence",
    readAnalysisLabel: "Read executive breakdown",
    items: [
      {
        id: "case-meli-ecommerce",
        slug: "optimizacion-omnicanal-ecommerce-y-mercado-libre",
        area: "Ecommerce & Mercado Libre",
        tag: "Omnichannel · Ecommerce & Mercado Libre",
        title: "Commercial Professionalization Across Ecommerce & Mercado Libre",
        context:
          "Retail and online operations with active catalogs facing compressed margins, pricing/inventory friction, and sub-optimal listing conversion.",
        intervention:
          "Catalog architecture restructuring, margin-led pricing governance, listing conversion optimization, webstore alignment, and paid acquisition.",
        evidenceNote: "Applied in Retail & Ecommerce · Ready for specific verified client KPIs",
        verifiedHighlight: "Multichannel commercial strategy & conversion optimization",
      },
      {
        id: "case-sales-teams",
        slug: "desarrollo-y-performance-de-equipos-comerciales",
        area: "Equipos & Conversión",
        tag: "Consultative Sales · Inside Sales & Closers",
        title: "Sales Process Structuring & High-Performance Closer Training",
        context:
          "High-lead-volume EdTech and B2C/B2B operations where close rates relied on individual reps without standardized playbooks or CRM discipline.",
        intervention:
          "Design of commercial playbooks, CRM funnel auditing, objection-handling and closing training, and KPI-driven coaching cadences.",
        evidenceNote: "Backed by verifiable direct track record",
        verifiedHighlight: "1,000+ reps & closers trained · 2,000+ coaching sessions",
      },
      {
        id: "case-acquisition-expansion",
        slug: "adquisicion-rentable-recompra-y-apertura-de-mercados",
        area: "Adquisición & Expansión",
        tag: "Revenue Growth · Acquisition, LTV & Markets",
        title: "Acquisition Scaling, Repurchase Cycles & Regional Market Entry",
        context:
          "Growing operations seeking to break revenue plateaus, expand customer lifetime value (LTV), and open new international markets profitably.",
        intervention:
          "Integration of Meta/Google Ads capture, automated retention and reactivation flows, and commercial rollout across new countries.",
        evidenceNote: "Backed by verifiable direct track record",
        verifiedHighlight: "15+ international markets · +3M USD in revenue generated",
      },
    ],
  },
  socialProof: {
    kicker: "Social Proof & Validation",
    headlinePrefix: "LinkedIn recommendations and",
    headlineItalic: "executive",
    headlineSuffix: "validation",
    subtitle:
      "Components structured to display real, verifiable LinkedIn recommendations from founders, executives, and commercial teams—zero fabricated testimonials.",
    items: [
      {
        id: "sp-ceo",
        badge: "LinkedIn · Executive Leadership",
        profileType: "Founders & CEOs ($100K+ Companies)",
        focusArea: "Commercial Strategy & Revenue Scaling",
        summary:
          "Slot prepared for verifiable LinkedIn recommendation covering business diagnosis, commercial structuring, and revenue growth.",
        statusLabel: "Verifiable validation · Ready for direct LinkedIn source",
        isPlaceholder: true,
      },
      {
        id: "sp-commercial",
        badge: "LinkedIn · Commercial Operations",
        profileType: "Commercial Directors & Sales Leaders",
        focusArea: "Funnel Conversion, CRM & Team Performance",
        summary:
          "Slot prepared for real testimonial covering pipeline architecture, close-rate lift, and sales training (1,000+ reps trained).",
        statusLabel: "Verifiable validation · Ready for direct LinkedIn source",
        isPlaceholder: true,
      },
      {
        id: "sp-ecommerce",
        badge: "LinkedIn · Ecommerce & Retail",
        profileType: "Ecommerce & Omnichannel Managers",
        focusArea: "Mercado Libre, Webstore & Retention (LTV)",
        summary:
          "Slot prepared for professional validation covering online/offline channel coordination, catalog profitability, and repeat purchase.",
        statusLabel: "Verifiable validation · Ready for direct LinkedIn source",
        isPlaceholder: true,
      },
      {
        id: "sp-expansion",
        badge: "LinkedIn · Regional Expansion",
        profileType: "COOs & Operations Directors",
        focusArea: "International Market Entry (15+ countries)",
        summary:
          "Slot prepared for direct reference covering cross-border rollout, process adaptation, and multi-market commercial scalability.",
        statusLabel: "Verifiable validation · Ready for direct LinkedIn source",
        isPlaceholder: true,
      },
    ],
  },
  aboutRonan: {
    kicker: "About Ronan Lavorato",
    headlinePrefix: "Commercial strategy, data, technology, and",
    headlineItalic: "hands-on",
    headlineSuffix: "execution",
    portraitImage: ABOUT_RONAN_CONTENT.portraitImage,
    portraitAlt: "Ronan Lavorato — Revenue Growth & Commercial Strategy",
    leadParagraph:
      "I specialize in Commercial Direction and Revenue Growth. I partner with founders, CEOs, and commercial leaders of active companies to remove growth bottlenecks, professionalize sales operations, and scale revenue profitably.",
    secondParagraph:
      "Unlike ad agencies focused solely on traffic or traditional consultants who hand over slide decks without executing, I work across the entire commercial engine: acquisition, conversion, retention, omnichannel operations, and team leadership across 15+ markets.",
    primaryCta: {
      label: "Evaluate growth opportunities",
      href: "/#evaluacion",
    },
    secondaryCta: {
      label: "Explore service areas",
      href: "/#servicios",
    },
    pillars: [
      {
        number: "01.",
        title: "P&L-driven commercial direction",
        description:
          "Every decision across channels, pricing, media, or sales headcount is evaluated by its impact on net revenue, contribution margin, CAC, and LTV.",
      },
      {
        number: "02.",
        title: "Applied consumer psychology",
        description:
          "Deep understanding of buying triggers, objections, and repeat-purchase habits to lift conversion across both consultative sales and ecommerce.",
      },
      {
        number: "03.",
        title: "Data, technology & AI for execution",
        description:
          "Practical deployment of BI, CRM, workflow automation, and AI to give leadership real-time visibility and operational speed.",
      },
      {
        number: "04.",
        title: "Proven sales team leadership",
        description:
          "Over 1,000 sales reps and closers trained and 2,000+ coaching sessions focused on measurable closing performance.",
      },
    ],
  },
  finalCta: {
    kicker: "B2B Strategic Evaluation",
    headlinePrefix: "Evaluate the",
    headlineItalic: "growth",
    headlineSuffix: "opportunities in your commercial operation",
    subtitle:
      "Designed for active companies ($100,000+ reference revenue or actively scaling) seeking higher billing, stronger commercial profitability, and operational scalability.",
    backdropImage: FINAL_CTA_CONTENT.backdropImage,
    backdropAlt: "Clear horizon backdrop for strategic commercial evaluation",
    forWhomHeading: "What we cover in the initial evaluation",
    qualificationBullets: [
      "Initial assessment of acquisition, funnel conversion, repurchase, and active channels.",
      "Identification of primary margin leaks and commercial bottlenecks.",
      "Clear definition of viability, priority levers, and intervention format.",
    ],
    referenceNote:
      "Focused exclusively on established operations seeking measurable growth across revenue, conversion, retention, or market expansion.",
  },
  engagement: {
    kicker: "Engagement Models",
    headlinePrefix: "Commercial intervention",
    headlineItalic: "formats",
    subtitle:
      "Scope is defined following an initial strategic evaluation based on operational maturity, active sales channels, and revenue targets.",
    recommendedBadge: "Core Engagement",
    scopeHeading: "Primary scope",
    models: [
      {
        id: "diagnostic",
        name: "Revenue Audit & Commercial Roadmap",
        kicker: "Executive Diagnosis",
        audience: "Companies needing immediate clarity on pipeline leaks and commercial priorities.",
        description:
          "Comprehensive audit of funnel stages, channels, acquisition metrics, conversion, repeat purchase, and sales team execution.",
        deliverables: [
          "Audit of acquisition, CAC, conversion rates, and LTV",
          "Review of CRM, closing processes, and channels (Ecommerce / MeLi / B2B)",
          "Prioritized map of revenue and margin opportunities",
          "Executive action plan with KPIs and immediate wins",
        ],
        ctaLabel: "Request a strategic evaluation",
        ctaHref: "/contact?plan=diagnostic",
      },
      {
        id: "growth-direction",
        name: "Commercial Direction & Revenue Growth",
        kicker: "Full-Cycle Intervention",
        audience: "Active companies ($100K+) ready to scale revenue and professionalize operations.",
        description:
          "Executive partnership and hands-on implementation across acquisition, conversion, retention, omnichannel, and sales leadership.",
        highlighted: true,
        deliverables: [
          "Design and execution of acquisition and funnel conversion strategy",
          "Deployment of retention, loyalty, and repurchase systems",
          "Omnichannel coordination (Ecommerce, Mercado Libre, Retail, Inside Sales)",
          "Sales rep/closer training and live executive KPI dashboards",
        ],
        ctaLabel: "Evaluate growth opportunities",
        ctaHref: "/contact?plan=growth-direction",
      },
      {
        id: "market-expansion",
        name: "Commercial Structuring & Market Expansion",
        kicker: "Regional Scale",
        audience: "Established businesses preparing to enter new markets or scale commercial units.",
        description:
          "Development of repeatable commercial architecture, cross-border market entry, and sales leadership structures.",
        deliverables: [
          "Commercial validation and new-market entry strategy",
          "Structuring of commercial operations, processes, and playbooks",
          "Development of sales managers, closers, and performance culture",
          "Unified multi-market KPI governance and commercial tooling",
        ],
        ctaLabel: "Analyze my commercial operation",
        ctaHref: "/contact?plan=market-expansion",
      },
    ],
    faqHeadingPrefix: "Frequently asked",
    faqHeadingItalic: "questions",
    faqs: [
      {
        question: "What type of companies do you work with?",
        answer:
          "I partner primarily with founders, CEOs, COOs, and commercial directors of active businesses ($100,000+ reference revenue) across ecommerce, retail, EdTech, B2C, and B2B operations looking to scale revenue and commercial profitability.",
      },
      {
        question: "How does your work differ from a marketing agency or traditional consultant?",
        answer:
          "Agencies typically focus on traffic or ad spend without owning lead conversion, closing, margin, or repeat purchase. Traditional consultants deliver static slide decks. My work integrates commercial strategy, data, technology, buyer psychology, and direct operational execution.",
      },
      {
        question: "How does the initial strategic evaluation work?",
        answer:
          "Based on your qualification form responses, I review your revenue context, active sales channels, and primary bottleneck to hold a focused executive conversation on high-impact growth opportunities.",
      },
      {
        question: "Do you work across both digital channels (Ecommerce / Mercado Libre) and sales teams?",
        answer:
          "Yes. Connecting paid acquisition, direct ecommerce, and Mercado Libre with consultative sales processes, CRM, closers, and retention/LTV strategies under unified commercial direction is one of my core differentiators.",
      },
    ],
  },
  blog: {
    kicker: "Commercial Insights & Cases",
    headlinePrefix: "Execution frameworks and",
    headlineItalic: "cases",
    subtitle:
      "Direct executive perspectives on acquisition, sales team conversion, retention/LTV, Mercado Libre operations, and market expansion.",
    readMoreLabel: "Read full breakdown",
    backToAllLabel: "Back to all insights",
    moreFromPrefix: "More insights by",
    filterAria: "Filter insights by commercial pillar",
    categoryLabels: {
      All: "All",
      "Acquisition & Funnel": "Acquisition & Conversion",
      "Retention & LTV": "Retention & LTV",
      "Omnichannel & Expansion": "Omnichannel & Expansion",
    },
    posts: EN_BLOG_POSTS,
  },
  contact: {
    kicker: "Business Qualification",
    headlinePrefix: "Request a",
    headlineItalic: "strategic",
    headlineSuffix: "evaluation of your operation",
    subtitle:
      "Share key operational details about your business to evaluate growth opportunities across revenue, commercial profitability, and scalability.",
    form: {
      fullName: "Name *",
      fullNamePlaceholder: "e.g. Martin Gomez",
      role: "Role / Title *",
      rolePlaceholder: "CEO, Founder, COO, Commercial Director...",
      workEmail: "Corporate email *",
      workEmailPlaceholder: "martin@company.com",
      company: "Company *",
      companyPlaceholder: "Company name",
      website: "Website",
      websitePlaceholder: "https://company.com",
      industry: "Industry *",
      industryPlaceholder: "Select industry",
      industryOptions: [
        { value: "ecommerce-d2c", label: "Ecommerce / D2C" },
        { value: "retail-omnichannel", label: "Retail / Omnichannel" },
        { value: "b2b-services", label: "B2B / Corporate Services" },
        { value: "edtech", label: "EdTech / Education" },
        { value: "consumer-brands", label: "Consumer Brands" },
        { value: "tech-saas", label: "Technology / Software" },
        { value: "other", label: "Other industry" },
      ],
      monthlyRevenue: "Approximate monthly revenue *",
      monthlyRevenuePlaceholder: "Select current range",
      revenueOptions: [
        { value: "under-10k", label: "Under USD 10,000 / month" },
        { value: "10k-25k", label: "USD 10,000 – USD 25,000 / month ($120K–$300K/yr)" },
        { value: "25k-80k", label: "USD 25,000 – USD 80,000 / month" },
        { value: "80k-250k", label: "USD 80,000 – USD 250,000 / month" },
        { value: "over-250k", label: "Over USD 250,000 / month" },
      ],
      channels: "Current sales channels *",
      channelOptions: [
        { value: "ecommerce", label: "Direct Ecommerce" },
        { value: "mercadolibre", label: "Mercado Libre / Marketplaces" },
        { value: "sales-team", label: "Sales Team / Closers" },
        { value: "retail", label: "Physical Retail / Stores" },
        { value: "b2b-direct", label: "B2B Direct Sales" },
        { value: "paid-media", label: "Paid Media (Meta / Google)" },
      ],
      challenge: "Main commercial challenge *",
      challengePlaceholder:
        "Briefly describe your primary commercial bottleneck (stalled revenue, low funnel conversion, weak repurchase, disconnected channels, or team scaling)...",
      submitLabel: "Evaluate growth opportunities",
      receivedTitle: "Evaluation request received",
      receivedPrefix: "Thank you,",
      receivedMiddle:
        ". I will review your operational context and follow up at",
      receivedSuffix: "to coordinate an executive conversation.",
      sendAnother: "Submit another request",
      errors: {
        nameRequired: "Please enter your full name.",
        roleRequired: "Please enter your role or title.",
        emailRequired: "Please enter your corporate email.",
        emailInvalid: "Please enter a valid corporate email.",
        companyRequired: "Please enter your company name.",
        industryRequired: "Please select your industry.",
        revenueRequired: "Please select an approximate monthly revenue range.",
        channelsRequired: "Please select at least one current sales channel.",
        messageShort:
          "Please briefly describe your main commercial challenge (at least 10 characters).",
      },
    },
  },
  licensing: {
    kicker: "Content Architecture",
    headlinePrefix: "Modular structure and",
    headlineItalic: "evidence",
    intro:
      "All verifiable metrics, service pillars, case structures, and LinkedIn recommendation slots live in typed TypeScript modules so new evidence can be added cleanly.",
    backHomeLabel: "Back to Home",
    cards: [
      {
        title: "01. Positioning, Services & Metrics",
        beforeCode:
          "Update verified track-record metrics, service areas, and engagement models in ",
        code: "src/data/site-content.ts",
        afterCode: " and bilingual dictionaries in src/data/translations.ts.",
      },
      {
        title: "02. Verified Cases & LinkedIn Recommendations",
        beforeCode:
          "Add audited client case metrics and real LinkedIn quotes inside ",
        code: "SOCIAL_PROOF_CONTENT / CASES_CONTENT",
        afterCode: " while keeping the visual grid and marquee intact.",
      },
      {
        title: "03. Personal Photography & Visual Assets",
        beforeCode:
          "Executive portrait photography and atmospheric backgrounds are served locally from ",
        code: "public/images/",
        afterCode: ".",
      },
    ],
  },
  footer: {
    newsletterTitle:
      "Receive executive notes on Revenue Growth and commercial strategy",
    newsletterAria: "Commercial strategy dispatch subscription",
    emailLabel: "Corporate email",
    newsletterPlaceholder: "Your corporate email",
    newsletterButton: "Subscribe",
    subscribedMessage:
      "Subscription registered. You will receive upcoming Revenue Growth insights.",
    rightsReserved: "All rights reserved.",
    columns: [
      {
        heading: "Intervention Areas",
        links: [
          { label: "Revenue Growth & Acquisition", href: "/#servicios" },
          { label: "Conversion & Sales Performance", href: "/#servicios" },
          { label: "Retention, Loyalty & Repurchase", href: "/#servicios" },
          { label: "Omnichannel & Ecommerce", href: "/#servicios" },
          { label: "Market Expansion", href: "/#expansion" },
        ],
      },
      {
        heading: "Navigation",
        links: [
          { label: "Track Record", href: "/#metricas" },
          { label: "Methodology & Stack", href: "/#metodologia" },
          { label: "Cases & Experience", href: "/#casos" },
          { label: "About Ronan Lavorato", href: "/#sobre-ronan" },
          { label: "Engagement Models", href: "/pricing" },
        ],
      },
      {
        heading: "Commercial Action",
        links: [
          { label: "Evaluate growth opportunities", href: "/#evaluacion" },
          { label: "Request strategic evaluation", href: "/contact" },
          { label: "Insights & Cases", href: "/blog" },
          { label: "Full Profile", href: "/about" },
        ],
      },
    ],
  },
};

const DICTIONARIES: Record<Locale, SiteDictionary> = {
  es: ES_DICTIONARY,
  en: EN_DICTIONARY,
};

export function getDictionary(locale: Locale): SiteDictionary {
  return DICTIONARIES[locale];
}
