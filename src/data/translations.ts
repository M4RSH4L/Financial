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
  type CaseExperienceArea,
  type CaseExperienceItem,
  type DiagnosticPhaseItem,
  type EditorialRealityBlock,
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
    microcopy: string;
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
    closingNote: string;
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
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    discoverLabel: string;
    discoverHref: string;
    mobileQuoteLine1: string;
    mobileQuoteLine2: string;
    steps: MethodologyStepItem[];
    realities: {
      humanLimitation: EditorialRealityBlock;
      familyBusiness: EditorialRealityBlock;
    };
    process: {
      kicker: string;
      title: string;
      subtitle: string;
      outcomeLabel: string;
      phases: DiagnosticPhaseItem[];
    };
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
    areaLabels: Record<CaseExperienceArea, string>;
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
    closingConviction: string;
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
    microcopy: string;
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
      primaryChallenge: string;
      primaryChallengePlaceholder: string;
      primaryChallengeOptions: { value: string; label: string }[];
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
        primaryChallengeRequired: string;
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
    manifesto: {
      headlinePrefix: string;
      headlineItalic: string;
      body: string;
      signature: string;
      tagline: string;
    };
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
      kicker: "Áreas de intervención",
      title: "De la estrategia a la operación",
      items: [
        "Adquisición rentable de clientes",
        "Conversión y cierre comercial",
        "Retención, frecuencia y LTV",
        "Omnicanalidad y dirección",
      ],
    },
    centerCard: {
      role: "Revenue Growth & Commercial Strategy",
      scope: "+15 mercados · Dirección Comercial & Estrategia",
    },
    rightCard: {
      kicker: "Perfil empresarial",
      title: "Empresas en marcha",
      highlight: "USD 100K+",
      items: [
        "Founders, CEOs y Dir. Comerciales",
        "Estructuras listas para profesionalizar",
        "Foco en rentabilidad y control operativo",
      ],
    },
  },
  metrics: {
    kicker: METRICS_CONTENT.kicker,
    headlinePrefix: METRICS_CONTENT.headlinePrefix,
    headlineItalic: METRICS_CONTENT.headlineItalic,
    headlineSuffix: METRICS_CONTENT.headlineSuffix,
    subtitle: METRICS_CONTENT.subtitle,
    closingNote: METRICS_CONTENT.closingNote,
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
    headlineLine1: METHODOLOGY_CONTENT.headlineLine1,
    headlineLine2: METHODOLOGY_CONTENT.headlineLine2,
    subtitle: METHODOLOGY_CONTENT.subtitle,
    discoverLabel: METHODOLOGY_CONTENT.discoverLabel,
    discoverHref: METHODOLOGY_CONTENT.discoverHref,
    mobileQuoteLine1: METHODOLOGY_CONTENT.mobileQuoteLine1,
    mobileQuoteLine2: METHODOLOGY_CONTENT.mobileQuoteLine2,
    steps: [...METHODOLOGY_CONTENT.steps],
    realities: {
      humanLimitation: { ...METHODOLOGY_CONTENT.realities.humanLimitation },
      familyBusiness: { ...METHODOLOGY_CONTENT.realities.familyBusiness },
    },
    process: {
      kicker: METHODOLOGY_CONTENT.process.kicker,
      title: METHODOLOGY_CONTENT.process.title,
      subtitle: METHODOLOGY_CONTENT.process.subtitle,
      outcomeLabel: METHODOLOGY_CONTENT.process.outcomeLabel,
      phases: [...METHODOLOGY_CONTENT.process.phases],
    },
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
      "Ecommerce y omnicanalidad": "Ecommerce y omnicanalidad",
      "Equipos y conversión": "Equipos y conversión",
      "Adquisición y crecimiento": "Adquisición y crecimiento",
      "Retención y rentabilidad": "Retención y rentabilidad",
      "Expansión comercial": "Expansión comercial",
    },
    contextLabel: "El problema",
    interventionLabel: "La intervención",
    evidenceLabel: "El resultado",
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
    closingConviction: ABOUT_RONAN_CONTENT.closingConviction,
    primaryCta: {
      label: "Quiero evaluar mi negocio",
      href: "/#evaluacion",
    },
    secondaryCta: {
      label: "Conocer cómo trabajo",
      href: "/#metodologia",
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
    forWhomHeading: FINAL_CTA_CONTENT.forWhomHeading,
    qualificationBullets: [...FINAL_CTA_CONTENT.qualificationBullets],
    referenceNote: FINAL_CTA_CONTENT.referenceNote,
    microcopy: FINAL_CTA_CONTENT.microcopy,
  },
  engagement: {
    kicker: "Modelos de trabajo",
    headlinePrefix: "Formatos de intervención",
    headlineItalic: "comercial",
    subtitle:
      "Cada intervención se estructura a medida después de entender qué está frenando hoy la operación y dónde está el mayor potencial de impacto.",
    recommendedBadge: "Intervención principal",
    scopeHeading: "Alcance principal",
    models: [...ENGAGEMENT_MODELS],
    faqHeadingPrefix: "Preguntas",
    faqHeadingItalic: "frecuentes",
    faqs: [...PRICING_FAQS],
  },
  blog: {
    kicker: "Problemas reales · Decisiones comerciales",
    headlinePrefix: "Criterios de ejecución y",
    headlineItalic: "casos",
    subtitle:
      "Análisis directos sobre decisiones comerciales, conversión de equipos, retención, operación omnicanal y expansión de mercados.",
    readMoreLabel: "Leer análisis completo",
    backToAllLabel: "Volver a todos los análisis",
    moreFromPrefix: "Más análisis de",
    filterAria: "Filtrar análisis por eje comercial",
    categoryLabels: {
      All: "Todos",
      "Acquisition & Funnel": "Adquisición y Conversión",
      "Retention & LTV": "Retención y Rentabilidad",
      "Omnichannel & Expansion": "Omnicanalidad y Expansión",
    },
    posts: BLOG_POSTS,
  },
  contact: {
    kicker: "EL PRÓXIMO PASO",
    headlinePrefix:
      "Quizás tu negocio no necesita hacer más. Necesita entender qué está",
    headlineItalic: "haciendo mal.",
    headlineSuffix: "",
    subtitle:
      "Si tu empresa ya está en marcha, tiene clientes y quiere crecer, empecemos por identificar qué lo está limitando.",
    form: {
      fullName: "Nombre y apellido *",
      fullNamePlaceholder: "Ej. Martín Gómez",
      role: "Cargo *",
      rolePlaceholder: "Dueño, CEO, Founder, COO, Director Comercial...",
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
        { value: "retail-omnichannel", label: "Retail / Cadena Física" },
        { value: "family-enterprise", label: "Empresa Familiar / PyME en escala" },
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
        {
          value: "10k-25k",
          label: "USD 10.000 – USD 25.000 / mes (USD 120K–300K/año)",
        },
        { value: "25k-80k", label: "USD 25.000 – USD 80.000 / mes" },
        { value: "80k-250k", label: "USD 80.000 – USD 250.000 / mes" },
        { value: "over-250k", label: "Más de USD 250.000 / mes" },
      ],
      primaryChallenge: "Principal desafío del negocio *",
      primaryChallengePlaceholder: "Seleccionar foco principal",
      primaryChallengeOptions: [
        {
          value: "stalled-revenue",
          label: "Facturación estancada o pérdida de margen",
        },
        {
          value: "owner-dependency",
          label: "Dependencia excesiva de los dueños / falta de procesos",
        },
        {
          value: "low-conversion",
          label: "Baja conversión comercial o rendimiento del equipo",
        },
        {
          value: "low-retention",
          label: "Baja recompra, frecuencia o retención de clientes",
        },
        {
          value: "disconnected-channels",
          label: "Canales desconectados (Ecommerce, MeLi, tiendas)",
        },
        {
          value: "market-expansion",
          label: "Profesionalización o apertura de nuevos mercados",
        },
      ],
      channels: "Canales comerciales actuales *",
      channelOptions: [
        { value: "ecommerce", label: "Ecommerce propio" },
        { value: "mercadolibre", label: "Mercado Libre / Marketplaces" },
        { value: "sales-team", label: "Equipo comercial / Vendedores" },
        { value: "retail", label: "Tiendas físicas / Sucursales" },
        { value: "b2b-direct", label: "Venta directa B2B" },
        { value: "paid-media", label: "Publicidad paga (Meta / Google)" },
      ],
      challenge:
        "¿Qué sentís que hoy está frenando el crecimiento de tu empresa? *",
      challengePlaceholder: "Contame brevemente qué está pasando.",
      submitLabel: "Quiero evaluar mi negocio",
      receivedTitle: "Solicitud de evaluación registrada",
      receivedPrefix: "Gracias,",
      receivedMiddle:
        ". Voy a revisar el contexto de tu operación y escribirte a",
      receivedSuffix: "para coordinar nuestra primera conversación.",
      sendAnother: "Enviar otra solicitud",
      errors: {
        nameRequired: "Ingresá tu nombre y apellido.",
        roleRequired: "Indicá tu cargo en la empresa.",
        emailRequired: "Ingresá tu email corporativo.",
        emailInvalid: "Ingresá un email corporativo válido.",
        companyRequired: "Ingresá el nombre de tu empresa.",
        industryRequired: "Seleccioná la industria principal.",
        revenueRequired: "Seleccioná el rango de facturación mensual.",
        primaryChallengeRequired: "Seleccioná el principal desafío del negocio.",
        channelsRequired: "Seleccioná al menos un canal comercial activo.",
        messageShort:
          "Contame brevemente qué está pasando (mínimo 10 caracteres).",
      },
    },
  },
  licensing: {
    kicker: "Arquitectura de contenido",
    headlinePrefix: "Estructura modular y",
    headlineItalic: "evidencia",
    intro:
      "Todos los indicadores, áreas de intervención, casos y validaciones están centralizados en módulos TypeScript tipados para actualizar evidencia real sin alterar el diseño.",
    backHomeLabel: "Volver al inicio",
    cards: [
      {
        title: "01. Narrativa Estratégica y Métricas",
        beforeCode:
          "Actualizá indicadores verificables, áreas de intervención y modelos de trabajo en ",
        code: "src/data/site-content.ts",
        afterCode: " y su espejo bilingüe en src/data/translations.ts.",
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
          "La fotografía ejecutiva y activos de marcas reales se sirven localmente desde ",
        code: "public/images/",
        afterCode: ".",
      },
    ],
  },
  footer: {
    manifesto: { ...FOOTER_CONTENT.manifesto },
    newsletterTitle: FOOTER_CONTENT.newsletterTitle,
    newsletterAria: "Suscripción a notas de estrategia comercial",
    emailLabel: "Email corporativo",
    newsletterPlaceholder: FOOTER_CONTENT.newsletterPlaceholder,
    newsletterButton: FOOTER_CONTENT.newsletterButton,
    subscribedMessage:
      "Suscripción registrada. Recibirás próximos análisis sobre dirección comercial y crecimiento.",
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
    verifiedMetricBadge: "15+ international markets · +USD 3M revenue generated",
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
      { label: "Areas", href: "/#servicios" },
      { label: "Cases", href: "/#casos" },
      { label: "About Ronan", href: "/#sobre-ronan" },
    ],
    pagesLabel: "Explore",
    pagesMenu: [
      { label: "Home", href: "/" },
      { label: "Areas & Methodology", href: "/features" },
      { label: "Engagement Models", href: "/pricing" },
      { label: "Cases & Insights", href: "/blog" },
      { label: "About Ronan Lavorato", href: "/about" },
      { label: "Strategic Evaluation", href: "/contact" },
    ],
    cta: {
      label: "Evaluate my operation",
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
    kicker: "REVENUE GROWTH · COMMERCIAL DIRECTION · STRATEGY",
    headlinePrefix:
      "Your business doesn't always need to sell more. Sometimes it needs to",
    headlineItalic: "operate",
    headlineSuffix: "differently.",
    subtitle:
      "I partner with growing companies to identify what is holding back their operation, align their commercial structure, and turn opportunities into profitability. Because growth depends not only on how much you sell, but on how you decide and who takes ownership of making things happen.",
    primaryCta: {
      label: "Evaluate my operation",
      href: "/#evaluacion",
    },
    secondaryCta: {
      label: "See how I work",
      href: "/#metodologia",
    },
    microcopy:
      "For active businesses ready to take the next leap without losing control of their operation.",
    backdropImage: HERO_CONTENT.backdropImage,
    backdropAlt:
      "Clear blue sky backdrop behind Ronan Lavorato value proposition",
    leftCard: {
      kicker: "Intervention Areas",
      title: "From strategy to execution",
      items: [
        "Profitable customer acquisition",
        "Conversion & commercial closing",
        "Retention, frequency & LTV",
        "Omnichannel & leadership",
      ],
    },
    centerCard: {
      role: "Revenue Growth & Commercial Strategy",
      scope: "+15 markets · Commercial Direction & Strategy",
    },
    rightCard: {
      kicker: "Company Profile",
      title: "Active operations",
      highlight: "USD 100K+",
      items: [
        "Founders, CEOs & Commercial Directors",
        "Organizations ready to professionalize",
        "Focused on profitability & control",
      ],
    },
  },
  metrics: {
    kicker: "EXPERIENCE BACKED BY EXECUTION",
    headlinePrefix: "Results matter. Understanding",
    headlineItalic: "how they were built",
    headlineSuffix: "matters even more.",
    subtitle:
      "Experience building, leading, and scaling commercial operations across diverse markets and industries.",
    closingNote:
      "These aren't just numbers. They represent years working with people, processes, decisions, and real commercial targets.",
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
        label: "International markets developed",
        context:
          "Commercial operations opened, adapted, and managed across distinct local buyer realities.",
      },
      {
        id: "direct-revenue",
        value: 3,
        prefix: "+USD ",
        suffix: "M",
        label: "In revenue generated",
        context:
          "Results built across customer acquisition, conversion, retention, and direct commercial scaling.",
      },
      {
        id: "trained-closers",
        value: 1000,
        prefix: "+",
        label: "Sales reps & closers trained",
        context:
          "Commercial teams trained in sales processes, decision criteria, objection handling, and closing.",
      },
      {
        id: "coaching-sessions",
        value: 2000,
        prefix: "+",
        label: "Commercial coaching sessions",
        context:
          "Direct work with teams on real sales conversations, KPIs, and daily operational ownership.",
      },
    ],
  },
  problems: {
    kicker: "GROWTH IN REAL OPERATIONS",
    headlinePrefix: "Growth is proven in the",
    headlineItalic: "operation,",
    headlineSuffix: "not in a slide deck.",
    subtitle:
      "Every business has its own constraints. The work lies in finding them, intervening directly, and turning them into opportunities.",
    backdropImage: PROBLEMS_CONTENT.backdropImage,
    backdropAlt: "Atmospheric sky backdrop behind real operational results",
    cta: {
      label: "Evaluate my operation",
      href: "/#evaluacion",
    },
    items: [
      {
        id: "lqmtm",
        company: "Lo Que Mastica Tu Mascota",
        sector: "Retail · Ecommerce · Omnichannel · +17 stores",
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
          "Higher billing, new active channels, and a more integrated commercial operation.",
        kpis: [
          {
            value: "700Mill to 1000Mill",
            label: "Billing growth achieved in 3 months",
          },
          {
            value: "$0 → $50M",
            label: "Mercado Libre built from scratch in 40 days",
            brand: "mercadolibre",
          },
          {
            value: "+17",
            label: "Retail stores unified under an omnichannel strategy",
          },
          {
            value: "360°",
            label: "Acquisition, conversion, and repurchase system",
          },
        ],
        headline:
          "Higher revenue, new channels, and a unified commercial operation.",
        paragraphs: [
          "Built Mercado Libre from scratch, integrated physical stores with digital channels, and optimized commercial operations during expansion into Greater Buenos Aires.",
          "Designed a data-backed acquisition and repurchase engine around replenishment cycles to turn isolated transactions into recurring customers.",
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
        sector: "EdTech · Commercial Direction · International Expansion",
        visualType: "kodland",
        bentoPrimary: true,
        reachBadge: "Scope: +10 international markets",
        expertiseLabel: "Technologies & Expertise",
        image: "/images/cases/kodland.png",
        imageAlt: "Kodland — Commercial leadership across LATAM & Spain",
        metrics: [
          "+$45K USD by month 2",
          "+30 people led",
        ],
        description:
          "Commercial structure development and international revenue growth.",
        kpis: [
          {
            value: "+$45K USD",
            label: "Monthly revenue reached in the second month",
          },
          {
            value: "+30",
            label: "Commercial team members led",
          },
          {
            value: "+1,000",
            label: "Commercial coaching sessions delivered",
          },
        ],
        headline:
          "Commercial structure development and international growth.",
        paragraphs: [
          "Led 30+ team members, developed sales leaders and reps, and optimized sales processes across 10+ markets—integrating CRM workflows, objection handling, and payment gateways.",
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
        sector: "EdTech · Commercial Expansion · B2B Structure",
        visualType: "rts",
        image: "/images/cases/rts-logo.png",
        secondaryImage: "/images/cases/rts-hero.png",
        imageAlt: "Rocket Tech School — Multi-country expansion and B2B setup",
        metrics: [
          "7 countries opened",
          "B2B Structure & Core Team",
        ],
        description:
          "Opened commercial operations across 7 countries, restructured the B2B sales organization, and hired the foundational core team.",
      },
      {
        id: "algonova",
        company: "Algonova",
        sector: "EdTech · Retention · Automation",
        visualType: "algonova",
        image: "/images/cases/algonova.webp",
        secondaryImage: "/images/cases/algonova-logo.svg",
        imageAlt: "Algonova — Retention growth and AI automation",
        metrics: [
          "2x retention revenue",
          "Automation, AI & KPIs",
        ],
        description:
          "Doubled retention billing by restructuring KPIs, automating workflows, incorporating AI, and streamlining the customer lifecycle.",
      },
    ],
  },
  services: {
    kicker: "FIVE AREAS. ONE GROWTH STRATEGY.",
    headlinePrefix:
      "Not every business needs the same thing. Every business needs to know where it's losing",
    headlineItalic: "opportunities.",
    headlineSuffix: "",
    subtitle:
      "Direct executive intervention across the five areas that shape revenue, profitability, and controlled growth.",
    capabilitiesLabel: "Core capabilities",
    cta: {
      label: "Evaluate my operation",
      href: "/#evaluacion",
    },
    items: [
      {
        id: "acquisition",
        number: "01",
        kicker: "01 · Acquisition",
        title: "Attract better customers.",
        summary:
          "Generate qualified demand without turning commercial investment into an increasingly unsustainable expense.",
        capabilities: [
          "B2B & B2C acquisition strategy.",
          "Profitable paid media deployment.",
          "CAC control and optimization.",
        ],
      },
      {
        id: "conversion",
        number: "02",
        kicker: "02 · Conversion",
        title: "Turn opportunities into sales.",
        summary:
          "Pinpoint where prospects drop off, why deals stall, and what needs to change inside the sales team.",
        capabilities: [
          "Funnel leak diagnostics.",
          "Sales processes, follow-up, and CRM.",
          "Closing discipline and team output.",
        ],
      },
      {
        id: "retention",
        number: "03",
        kicker: "03 · Retention",
        title: "Make customers come back.",
        summary:
          "Build commercial relationships that lift purchase frequency and expand lifetime customer value.",
        capabilities: [
          "Loyalty and repurchase strategies.",
          "Customer lifecycle automation.",
          "Frequency, LTV, and cross-selling.",
        ],
      },
      {
        id: "omnichannel",
        number: "04",
        kicker: "04 · Omnichannel",
        title: "Sell beyond a single channel.",
        summary:
          "Connect ecommerce, marketplaces, sales teams, and physical stores so the business operates as one system.",
        capabilities: [
          "Direct ecommerce and Mercado Libre.",
          "Digital and physical channel alignment.",
          "Channel margin and buying experience.",
        ],
      },
      {
        id: "expansion",
        number: "05",
        kicker: "05 · Direction & Expansion",
        title: "Prepare the business to grow.",
        summary:
          "Develop teams, clarify accountability, and open new commercial markets without losing operational control.",
        capabilities: [
          "Structure and ownership design.",
          "Sales leader and team development.",
          "New market entry and rollout.",
        ],
      },
    ],
  },
  methodology: {
    kicker: "Solutions",
    headlineLine1: "Turning",
    headlineLine2: "strategy into growth",
    subtitle:
      "Partnering with brands and businesses to increase sales, optimize commercial processes, and scale operations.",
    discoverLabel: "Discover how",
    discoverHref: "/#evaluacion",
    mobileQuoteLine1: "It's not about adding more tools.",
    mobileQuoteLine2: "It's about moving the business forward.",
    steps: [
      {
        id: "attract",
        number: "01",
        title: "Attract better customers",
        mobileLine1: "Attract",
        mobileLine2: "better customers",
        description: "Profitable acquisition and demand generation.",
        icon: "users",
      },
      {
        id: "convert",
        number: "02",
        title: "Convert more sales",
        mobileLine1: "Convert",
        mobileLine2: "more sales",
        description: "Funnel optimization and commercial closing.",
        icon: "chart",
      },
      {
        id: "channels",
        number: "03",
        title: "Sell across more channels",
        mobileLine1: "Sell across",
        mobileLine2: "more channels",
        description: "Ecommerce, Mercado Libre, and omnichannel.",
        icon: "cart",
      },
      {
        id: "retain",
        number: "04",
        title: "Keep them coming back",
        mobileLine1: "Keep them",
        mobileLine2: "coming back",
        description: "Retention, loyalty, and repeat purchase.",
        icon: "heart",
      },
      {
        id: "operations",
        number: "05",
        title: "Align teams and processes",
        mobileLine1: "Align teams",
        mobileLine2: "and processes",
        description: "Commercial direction, CRM, and productivity.",
        icon: "team",
      },
      {
        id: "expand",
        number: "06",
        title: "Expand the business",
        mobileLine1: "Expand",
        mobileLine2: "the business",
        description: "New markets and revenue opportunities.",
        icon: "rocket",
      },
    ],
    realities: {
      humanLimitation: {
        kicker: "AN UNCOMFORTABLE TRUTH ABOUT GROWTH",
        title:
          "Your company may have a problem no software is going to solve.",
        body:
          "You can adopt a CRM, spend more on ads, and automate tasks. Yet if decisions keep dragging, nobody owns outcomes, and workflows depend on a single person, the operation will keep hitting its own ceiling.",
        highlight: "More than technology, I work on human limitations.",
        closing:
          "Technology amplifies what an organization is capable of doing. It also amplifies its disorder.",
        ctaLabel: "Let's review what's holding back your growth",
        ctaHref: "/#evaluacion",
      },
      familyBusiness: {
        kicker: "THE CHALLENGE OF PROFESSIONALIZING A BUSINESS",
        title:
          "A family business can bill like a large company while still operating like a small shop.",
        body:
          "When everyone does everything, shared responsibility becomes no one's responsibility—and owners become indispensable for every detail. Professionalizing means defining roles, processes, and leaders.",
        highlight:
          "You don't have to lose your family essence to become a professional company.",
        closing:
          "The goal isn't removing owners from the business. It's freeing them from being indispensable for every small decision.",
        ctaLabel: "Professionalize my operation",
        ctaHref: "/#evaluacion",
      },
    },
    process: {
      kicker: "FROM DIAGNOSIS TO EXECUTION",
      title: "First we understand what's happening. Then we decide what to change.",
      subtitle:
        "I don't arrive with a pre-packaged playbook or a tool checklist. Every operation has its own history, structure, and constraints.",
      outcomeLabel: "Outcome",
      phases: [
        {
          number: "01",
          title: "Listen & diagnose",
          description:
            "Understand how the business truly runs, who makes decisions, and where the primary bottlenecks emerge.",
          outcome: "Clear picture of reality.",
        },
        {
          number: "02",
          title: "Challenge & prioritize",
          description:
            "Identify outdated workflows, blurred accountability, and high-value opportunities currently left on the table.",
          outcome: "Concrete improvement priorities.",
        },
        {
          number: "03",
          title: "Design & implement",
          description:
            "Work across processes, channels, KPIs, teams, and tooling to translate decisions into disciplined execution.",
          outcome: "Ordered operation built to scale.",
        },
        {
          number: "04",
          title: "Measure & evolve",
          description:
            "Evaluate real outcomes, surface new constraints early, and adjust strategy based on operational truth.",
          outcome: "Growth with stronger control.",
        },
      ],
    },
    techStack: {
      kicker: "DATA, TECHNOLOGY & INFRASTRUCTURE",
      title:
        "Tools don't run companies. People who know how to use them do.",
      subtitle:
        "I deploy technology to give leadership clear visibility, remove operational friction, and strengthen execution speed.",
      categories: [
        {
          id: "analytics",
          category: "Business intelligence",
          role: "Understand what is truly happening behind the numbers through databases, KPIs, and cross-variable analysis.",
          tools: ["Databases", "KPIs", "Data Cross-Analysis"],
        },
        {
          id: "ecommerce",
          category: "Ecommerce & Mercado Libre",
          role: "Build digital sales channels that convert and remain profitable—scaling operations from scratch past 100M+.",
          tools: ["Mercado Libre", "0 to +100M", "Ecommerce"],
        },
        {
          id: "advertising",
          category: "Acquisition & performance",
          role: "Invest smarter across Meta Ads, Mercado Ads, and paid channels to attract qualified buyers and opportunities.",
          tools: ["Meta Ads", "Mercado Ads", "Performance"],
        },
        {
          id: "retention",
          category: "Automation, AI & retention",
          role: "Eliminate repetitive work, automate repurchase cycles, and free up team capacity for high-value decisions.",
          tools: ["Automation & AI", "Repurchase", "LTV"],
        },
        {
          id: "funnel",
          category: "CRM & commercial processes",
          role: "Bring discipline to end-to-end follow-up, pipeline management, and clear team accountability.",
          tools: ["CRM & Odoo", "Sales Funnel", "Processes"],
        },
        {
          id: "mindset",
          category:
            "The right tool makes a massive difference. First, we must know which problem we're solving.",
          role: "Before adding software, we align the decisions, processes, and owners that turn tooling into real profitability.",
          tools: ["Evaluate my operation →"],
          isChallengeCard: true,
        },
      ],
    },
  },
  expansion: {
    kicker: "MULTI-MARKET EXPERIENCE",
    headlinePrefix: "What works in one market doesn't necessarily",
    headlineItalic: "work",
    headlineSuffix: "in another.",
    subtitle:
      "Expanding isn't simply selling in another country. It means understanding how people buy, what they value, how they pay, and how the operation must respond across 15+ markets.",
    backdropImage: EXPANSION_CONTENT.backdropImage,
    backdropAlt: "Clear horizon representing international market expansion",
    mapCard: {
      badge: "International operational reach",
      statValue: "+15",
      statLabel: "international markets operated",
      corridorsLabel: "LATAM · North America · Europe",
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
        title: "Entry strategy",
        description:
          "Demand validation, pricing architecture, unit economics, and channel selection before committing overhead.",
      },
      {
        id: "local-ops",
        number: "02",
        title: "Commercial adaptation",
        description:
          "Tailoring positioning, payment methods, buyer trust signals, and sales execution to local reality.",
      },
      {
        id: "regional-governance",
        number: "03",
        title: "Execution capacity",
        description:
          "Deploying teams, channels, and clear KPI governance to expand regionally without losing operational control.",
      },
    ],
    cta: {
      label: "Evaluate expansion opportunities",
      href: "/#evaluacion",
    },
  },
  cases: {
    kicker: "REAL PROBLEMS. CONCRETE INTERVENTIONS.",
    headlinePrefix:
      "No two operations are alike. Neither should two",
    headlineItalic: "diagnoses",
    headlineSuffix: "be.",
    subtitle:
      "Every case is examined through three lenses: what was happening inside the operation, which decisions or structures changed, and what measurable outcome followed.",
    filterAllLabel: "All categories",
    areaLabels: {
      "Ecommerce y omnicanalidad": "Ecommerce & omnichannel",
      "Equipos y conversión": "Teams & conversion",
      "Adquisición y crecimiento": "Acquisition & growth",
      "Retención y rentabilidad": "Retention & profitability",
      "Expansión comercial": "Commercial expansion",
    },
    contextLabel: "The problem",
    interventionLabel: "The intervention",
    evidenceLabel: "The outcome",
    readAnalysisLabel: "Read executive breakdown",
    items: [
      {
        id: "case-meli-ecommerce",
        slug: "optimizacion-omnicanal-ecommerce-y-mercado-libre",
        area: "Ecommerce y omnicanalidad",
        tag: "Ecommerce & omnichannel",
        title: "Unifying physical retail stores, digital channels, and Mercado Libre",
        context:
          "Siloed retail stores, untapped marketplace demand, and isolated purchases with no structured repurchase path.",
        intervention:
          "Built Mercado Libre from scratch, coordinated commercial execution across +17 stores, and deployed replenishment tracking.",
        evidenceNote: "Lo Que Mastica Tu Mascota · Retail & Omnichannel",
        verifiedHighlight:
          "From $700M to $1,000M in 3 months and $50M on Mercado Libre in 40 days.",
      },
      {
        id: "case-sales-teams",
        slug: "desarrollo-y-performance-de-equipos-comerciales",
        area: "Equipos y conversión",
        tag: "Teams & conversion",
        title: "Sales leadership structure, closing discipline, and funnel conversion",
        context:
          "High lead volume where conversion relied on individual effort without standardized processes or team leadership.",
        intervention:
          "Developed team leads and reps, redesigned onboarding, enforced CRM follow-up, and led +1,000 coaching sessions.",
        evidenceNote: "Kodland · Operations across +10 markets",
        verifiedHighlight:
          "+USD 45K monthly revenue by month two and +30 team members led.",
      },
      {
        id: "case-retention-profit",
        slug: "adquisicion-rentable-recompra-y-apertura-de-mercados",
        area: "Retención y rentabilidad",
        tag: "Retention & profitability",
        title: "Retention lifecycle redesign, KPI restructuring, and operational efficiency",
        context:
          "Manual friction and misaligned metrics limiting renewals, customer lifetime value, and team capacity.",
        intervention:
          "Restructured retention KPIs, simplified the operating workflow, and deployed automation and AI across the cycle.",
        evidenceNote: "Algonova · Retention & Operations",
        verifiedHighlight:
          "Doubled (2x) retention billing while expanding operational efficiency.",
      },
      {
        id: "case-acquisition-growth",
        slug: "adquisicion-rentable-recompra-y-apertura-de-mercados",
        area: "Adquisición y crecimiento",
        tag: "Acquisition & growth",
        title: "Profitable demand generation connected to closing and repurchase",
        context:
          "Rising ad spend generating top-of-funnel volume while losing profitability through pipeline leaks and weak follow-up.",
        intervention:
          "Connected paid acquisition directly to lead qualification, funnel conversion, and customer reactivation.",
        evidenceNote: "B2C & B2B Operations · Verified track record",
        verifiedHighlight:
          "+USD 3M in revenue generated with disciplined CAC and margin control.",
      },
      {
        id: "case-market-expansion",
        slug: "optimizacion-omnicanal-ecommerce-y-mercado-libre",
        area: "Expansión comercial",
        tag: "Commercial expansion",
        title: "Multi-country market entry and B2B commercial restructuring",
        context:
          "Need to expand into new international markets without an aligned B2B commercial structure or regional core team.",
        intervention:
          "Reorganized the B2B commercial architecture, defined regional processes, and hired the core leadership team.",
        evidenceNote: "Rocket Tech School · International Expansion",
        verifiedHighlight:
          "Commercial rollout across 7 countries with a structured regional team.",
      },
    ],
  },
  socialProof: {
    kicker: "PROFESSIONAL VALIDATION",
    headlinePrefix: "Credibility built across real",
    headlineItalic: "operations",
    headlineSuffix: "and teams.",
    subtitle:
      "Components structured to display verifiable LinkedIn recommendations from founders, executives, and commercial teams—zero fabricated quotes.",
    items: [
      {
        id: "sp-ceo",
        badge: "LinkedIn · Executive Leadership",
        profileType: "Founders & CEOs (Active Operations)",
        focusArea: "Commercial Alignment & Revenue Growth",
        summary:
          "Slot prepared for verifiable LinkedIn recommendation covering operational diagnosis, executive decisions, and profitable growth.",
        statusLabel: "Verifiable validation · Ready for direct LinkedIn source",
        isPlaceholder: true,
      },
      {
        id: "sp-commercial",
        badge: "LinkedIn · Commercial Direction",
        profileType: "Commercial Directors & Sales Leaders",
        focusArea: "Conversion, Processes & Team Development",
        summary:
          "Slot prepared for real testimonial covering team structuring, conversion lift, and sales training (1,000+ reps trained).",
        statusLabel: "Verifiable validation · Ready for direct LinkedIn source",
        isPlaceholder: true,
      },
      {
        id: "sp-ecommerce",
        badge: "LinkedIn · Ecommerce & Retail",
        profileType: "Ecommerce & Omnichannel Heads",
        focusArea: "Mercado Libre, Physical Stores & Repurchase",
        summary:
          "Slot prepared for professional validation covering omnichannel integration, commercial margin, and customer recurrence.",
        statusLabel: "Verifiable validation · Ready for direct LinkedIn source",
        isPlaceholder: true,
      },
      {
        id: "sp-expansion",
        badge: "LinkedIn · International Expansion",
        profileType: "COOs & Operations Directors",
        focusArea: "Multi-Market Rollout (15+ countries)",
        summary:
          "Slot prepared for direct reference covering commercial adaptation, organizational professionalization, and new market entry.",
        statusLabel: "Verifiable validation · Ready for direct LinkedIn source",
        isPlaceholder: true,
      },
    ],
  },
  aboutRonan: {
    kicker: "ABOUT RONAN LAVORATO",
    headlinePrefix:
      "I focus on understanding why a business fails to achieve",
    headlineItalic: "what it could.",
    headlineSuffix: "",
    portraitImage: ABOUT_RONAN_CONTENT.portraitImage,
    portraitAlt: "Ronan Lavorato — Revenue Growth & Commercial Strategy",
    leadParagraph:
      "My work combines commercial direction, Revenue Growth, technology, and consumer psychology. Across my career I have built sales teams, opened international markets, scaled digital channels, and restructured commercial operations.",
    secondParagraph:
      "One pattern repeats in nearly every company: results never depend on strategy alone—they depend on the people who carry it out. Rather than universal templates, I work from the reality of how decisions are made, where time is lost, and why known problems persist.",
    closingConviction:
      "My goal isn't for a company to depend on me to run better. It's helping it build the capability to do so on its own.",
    primaryCta: {
      label: "Evaluate my business",
      href: "/#evaluacion",
    },
    secondaryCta: {
      label: "See how I work",
      href: "/#metodologia",
    },
    pillars: [
      {
        number: "01.",
        title: "Commercial direction & business judgment",
        description:
          "Holistic reading of billing, margin, channels, and structure to intervene where outcomes actually move.",
      },
      {
        number: "02.",
        title: "Psychology & human decision-making",
        description:
          "Understanding how customers decide to buy and which internal habits slow down or accelerate teams.",
      },
      {
        number: "03.",
        title: "Purpose-built data & technology",
        description:
          "Using KPIs, CRM, automation, and AI to create clarity and speed—never complexity for its own sake.",
      },
      {
        number: "04.",
        title: "Installed capability inside the team",
        description:
          "Over 1,000 sales reps trained and structures designed to perform without relying on a single person.",
      },
    ],
  },
  finalCta: {
    kicker: "THE NEXT STEP",
    headlinePrefix:
      "Perhaps your business doesn't need to do more. It needs to understand what it's",
    headlineItalic: "doing wrong.",
    headlineSuffix: "",
    subtitle:
      "If your company is already up and running, has customers, generates revenue, and wants to grow, we can start by uncovering what is limiting that growth. You don't need every problem mapped out—finding them is part of the work.",
    backdropImage: FINAL_CTA_CONTENT.backdropImage,
    backdropAlt: "Clear horizon backdrop for strategic commercial evaluation",
    forWhomHeading: "In an initial evaluation we will review",
    qualificationBullets: [
      "How commercial opportunities are generated and converted.",
      "How dependent the operation is on its owners and key people.",
      "Where accountability, process, and execution gaps exist.",
      "Which profitability and growth opportunities remain untapped.",
      "Which changes carry the highest potential impact.",
    ],
    referenceNote:
      "I won't promise everything is fine or tell you what you want to hear. We will work on what is actually happening.",
    microcopy:
      "For active companies willing to review their structure and act on their highest-value improvement opportunities.",
  },
  engagement: {
    kicker: "Engagement Models",
    headlinePrefix: "Commercial intervention",
    headlineItalic: "formats",
    subtitle:
      "Scope is defined after understanding what is currently holding back the operation and where the highest-impact changes lie.",
    recommendedBadge: "Core Engagement",
    scopeHeading: "Primary scope",
    models: [
      {
        id: "diagnostic",
        name: "Commercial Diagnosis & Priorities",
        kicker: "Initial Evaluation",
        audience:
          "Active businesses needing clear answers on what is stalling their commercial growth.",
        description:
          "Deep review of decision bottlenecks, processes, sales funnel, active channels, and owner dependency to define what to change first.",
        deliverables: [
          "Diagnosis across acquisition, conversion, retention, and channels",
          "Map of human, operational, and commercial bottlenecks",
          "Concrete prioritization of profitability opportunities",
          "Executive roadmap with clear owners and KPIs",
        ],
        ctaLabel: "Evaluate my business",
        ctaHref: "/contact?plan=diagnostic",
      },
      {
        id: "growth-direction",
        name: "Commercial Direction & Revenue Growth",
        kicker: "Full-Cycle Intervention",
        audience:
          "Growing operations ready to align their commercial structure and turn opportunities into profit.",
        description:
          "Hands-on partnership implementing improvements across teams, processes, acquisition, conversion, repurchase, and omnichannel.",
        highlighted: true,
        deliverables: [
          "Professionalization of processes, roles, and accountability",
          "Execution across acquisition, funnel conversion, and repurchase",
          "Omnichannel coordination (Ecommerce, Mercado Libre, Retail, Sales)",
          "Leader/rep coaching and live operational KPI governance",
        ],
        ctaLabel: "Evaluate my operation",
        ctaHref: "/contact?plan=growth-direction",
      },
      {
        id: "market-expansion",
        name: "Professionalization & Market Expansion",
        kicker: "Scale & New Markets",
        audience:
          "Family enterprises or scaling companies needing to grow without everything relying on the owners.",
        description:
          "Design of autonomous commercial structures, middle-management development, and disciplined entry into new markets.",
        deliverables: [
          "Reduction of day-to-day founder and owner dependency",
          "Commercial validation and new-market entry strategy",
          "Sales team structuring and unified KPI governance",
          "Adaptation of channels, positioning, and processes per country",
        ],
        ctaLabel: "Professionalize my operation",
        ctaHref: "/contact?plan=market-expansion",
      },
    ],
    faqHeadingPrefix: "Frequently asked",
    faqHeadingItalic: "questions",
    faqs: [
      {
        question: "What type of companies do you work with?",
        answer:
          "I work with active businesses—founders, CEOs, family-business owners, and commercial directors—that already have customers and revenue ($100K+ reference) and want to align their operation for the next leap without losing control.",
      },
      {
        question: "Why do you say you work more on human limitations than on technology?",
        answer:
          "Because adding a CRM, paid media, or automation to an organization where decisions stall and nobody owns outcomes only amplifies disorder. First we clarify judgment, ownership, and processes; then we use technology to scale.",
      },
      {
        question: "Do I need every problem identified before requesting an evaluation?",
        answer:
          "No. By sharing your core operational context and what you feel is holding the business back today, we uncover the real leaks and prioritize highest-impact changes together.",
      },
      {
        question: "Do you intervene across both sales teams and digital channels?",
        answer:
          "Yes. I work across the complete commercial system: acquisition, direct ecommerce, and Mercado Libre alongside sales teams, retention, role professionalization, and market expansion.",
      },
    ],
  },
  blog: {
    kicker: "Real Problems · Commercial Decisions",
    headlinePrefix: "Execution frameworks and",
    headlineItalic: "cases",
    subtitle:
      "Direct executive perspectives on commercial decisions, sales team conversion, retention, omnichannel operations, and market expansion.",
    readMoreLabel: "Read full breakdown",
    backToAllLabel: "Back to all insights",
    moreFromPrefix: "More insights by",
    filterAria: "Filter insights by commercial pillar",
    categoryLabels: {
      All: "All",
      "Acquisition & Funnel": "Acquisition & Conversion",
      "Retention & LTV": "Retention & Profitability",
      "Omnichannel & Expansion": "Omnichannel & Expansion",
    },
    posts: EN_BLOG_POSTS,
  },
  contact: {
    kicker: "THE NEXT STEP",
    headlinePrefix:
      "Perhaps your business doesn't need to do more. It needs to understand what it's",
    headlineItalic: "doing wrong.",
    headlineSuffix: "",
    subtitle:
      "If your company is active, has customers, and wants to grow, let's start by identifying what is holding it back.",
    form: {
      fullName: "Full name *",
      fullNamePlaceholder: "e.g. Martin Gomez",
      role: "Role / Title *",
      rolePlaceholder: "Owner, CEO, Founder, COO, Commercial Director...",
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
        { value: "retail-omnichannel", label: "Retail / Store Chain" },
        { value: "family-enterprise", label: "Family Enterprise / Scaling SMB" },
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
        {
          value: "10k-25k",
          label: "USD 10,000 – USD 25,000 / month ($120K–$300K/yr)",
        },
        { value: "25k-80k", label: "USD 25,000 – USD 80,000 / month" },
        { value: "80k-250k", label: "USD 80,000 – USD 250,000 / month" },
        { value: "over-250k", label: "Over USD 250,000 / month" },
      ],
      primaryChallenge: "Primary business challenge *",
      primaryChallengePlaceholder: "Select primary focus",
      primaryChallengeOptions: [
        {
          value: "stalled-revenue",
          label: "Stalled revenue or margin erosion",
        },
        {
          value: "owner-dependency",
          label: "Excessive owner dependency / lack of processes",
        },
        {
          value: "low-conversion",
          label: "Low funnel conversion or sales team output",
        },
        {
          value: "low-retention",
          label: "Weak repeat purchase, frequency, or retention",
        },
        {
          value: "disconnected-channels",
          label: "Disconnected channels (Ecommerce, MeLi, stores)",
        },
        {
          value: "market-expansion",
          label: "Professionalization or new market expansion",
        },
      ],
      channels: "Current commercial channels *",
      channelOptions: [
        { value: "ecommerce", label: "Direct Ecommerce" },
        { value: "mercadolibre", label: "Mercado Libre / Marketplaces" },
        { value: "sales-team", label: "Sales Team / Closers" },
        { value: "retail", label: "Physical Retail / Stores" },
        { value: "b2b-direct", label: "B2B Direct Sales" },
        { value: "paid-media", label: "Paid Media (Meta / Google)" },
      ],
      challenge:
        "What do you feel is holding back your company's growth right now? *",
      challengePlaceholder: "Briefly tell me what's happening.",
      submitLabel: "Evaluate my business",
      receivedTitle: "Evaluation request received",
      receivedPrefix: "Thank you,",
      receivedMiddle:
        ". I will review your operational context and follow up at",
      receivedSuffix: "to coordinate our initial conversation.",
      sendAnother: "Submit another request",
      errors: {
        nameRequired: "Please enter your full name.",
        roleRequired: "Please enter your role or title.",
        emailRequired: "Please enter your corporate email.",
        emailInvalid: "Please enter a valid corporate email.",
        companyRequired: "Please enter your company name.",
        industryRequired: "Please select your industry.",
        revenueRequired: "Please select an approximate monthly revenue range.",
        primaryChallengeRequired: "Please select your primary business challenge.",
        channelsRequired: "Please select at least one current sales channel.",
        messageShort:
          "Please briefly share what is happening (at least 10 characters).",
      },
    },
  },
  licensing: {
    kicker: "Content Architecture",
    headlinePrefix: "Modular structure and",
    headlineItalic: "evidence",
    intro:
      "All verifiable metrics, intervention areas, case breakdowns, and LinkedIn validation slots live in typed TypeScript modules so new evidence can be added cleanly.",
    backHomeLabel: "Back to Home",
    cards: [
      {
        title: "01. Strategic Narrative & Metrics",
        beforeCode:
          "Update verified track-record metrics, intervention areas, and engagement models in ",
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
        title: "03. Personal Photography & Brand Assets",
        beforeCode:
          "Executive portrait photography and brand visuals are served locally from ",
        code: "public/images/",
        afterCode: ".",
      },
    ],
  },
  footer: {
    manifesto: {
      headlinePrefix:
        "Growing also means accepting that some things have to",
      headlineItalic: "change.",
      body:
        "Not everything that brought you here will take you to the next level. Sometimes the biggest leap isn't adding something new—it's having the courage to revisit what has always been done the same way.",
      signature: "Growth Sepia — Revenue Growth & Commercial Strategy.",
      tagline: "Fewer assumptions. Better decisions. Real growth.",
    },
    newsletterTitle:
      "Receive executive reflections on commercial direction, decisions, and real growth",
    newsletterAria: "Commercial strategy dispatch subscription",
    emailLabel: "Corporate email",
    newsletterPlaceholder: "Your corporate email",
    newsletterButton: "Subscribe",
    subscribedMessage:
      "Subscription registered. You will receive upcoming insights on commercial strategy and growth.",
    rightsReserved: "All rights reserved.",
    columns: [
      {
        heading: "Intervention Areas",
        links: [
          { label: "01. Acquisition", href: "/#servicios" },
          { label: "02. Conversion", href: "/#servicios" },
          { label: "03. Retention", href: "/#servicios" },
          { label: "04. Omnichannel", href: "/#servicios" },
          { label: "05. Direction & Expansion", href: "/#servicios" },
        ],
      },
      {
        heading: "Journey",
        links: [
          { label: "Track Record", href: "/#metricas" },
          { label: "How I Work", href: "/#metodologia" },
          { label: "Multi-Market Reach", href: "/#expansion" },
          { label: "Cases & Reasoning", href: "/#casos" },
          { label: "About Ronan Lavorato", href: "/#sobre-ronan" },
        ],
      },
      {
        heading: "Next Step",
        links: [
          { label: "Evaluate my business", href: "/#evaluacion" },
          { label: "Strategic evaluation", href: "/contact" },
          { label: "Engagement models", href: "/pricing" },
          { label: "Insights & cases", href: "/blog" },
        ],
      },
    ],
  },
};

export function getDictionary(locale: Locale): SiteDictionary {
  return locale === "en" ? EN_DICTIONARY : ES_DICTIONARY;
}
