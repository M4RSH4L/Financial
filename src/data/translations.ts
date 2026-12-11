import type { Locale } from "@/src/lib/i18n";
import { BLOG_POSTS, type BlogPost } from "./blog-posts";
import {
  ABOUT_RONAN_CONTENT,
  DIFFERENTIAL_CONTENT,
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
  type DiagnosticPhaseItem,
  type EditorialRealityBlock,
  type EngagementModel,
  type ExpansionPillar,
  type FaqItem,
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
    headlineLine1: string;
    headlineLine2: string;
    subtitle: string;
    discoverLabel: string;
    discoverHref: string;
    expandMobileLabel: string;
    collapseMobileLabel: string;
    areaCtaLabel: string;
    mobileQuoteLine1: string;
    mobileQuoteLine2: string;
    items: ServiceAreaItem[];
  };
  differential: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    cards: {
      strategicLens: EditorialRealityBlock;
      humanLens: EditorialRealityBlock;
    };
  };
  methodology: {
    kicker: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subtitle: string;
    outcomeLabel: string;
    phases: DiagnosticPhaseItem[];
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
    homeAria: "Inicio — Growth Sepia",
  },
  hero: {
    ...HERO_CONTENT,
    primaryCta: { ...HERO_CONTENT.primaryCta },
    secondaryCta: { ...HERO_CONTENT.secondaryCta },
    leftCard: {
      kicker: "Mirada diagnóstica",
      title: "Variables de crecimiento",
      items: [
        "Estrategia, posicionamiento y precios",
        "Adquisición, conversión y retención",
        "Canales, ecommerce y Mercado Libre",
        "Equipos, liderazgo y operaciones",
      ],
    },
    centerCard: {
      role: "Ronan Lavorato · Revenue Growth & Strategy",
      scope: "+15 mercados · Estrategia Comercial & Ejecución",
    },
    rightCard: {
      kicker: "Perfil empresarial",
      title: "Empresas en operación",
      highlight: "USD 100K+",
      items: [
        "Dueños, founders, CEOs y directores",
        "Foco en facturación y rentabilidad real",
        "Intervención sin recetas prearmadas",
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
    headlineLine1: SERVICES_CONTENT.headlineLine1,
    headlineLine2: SERVICES_CONTENT.headlineLine2,
    subtitle: SERVICES_CONTENT.subtitle,
    discoverLabel: SERVICES_CONTENT.discoverLabel,
    discoverHref: SERVICES_CONTENT.discoverHref,
    expandMobileLabel: SERVICES_CONTENT.expandMobileLabel,
    collapseMobileLabel: SERVICES_CONTENT.collapseMobileLabel,
    areaCtaLabel: SERVICES_CONTENT.areaCtaLabel,
    mobileQuoteLine1: SERVICES_CONTENT.mobileQuoteLine1,
    mobileQuoteLine2: SERVICES_CONTENT.mobileQuoteLine2,
    items: SERVICES_CONTENT.items.map((item) => ({
      ...item,
      capabilities: [...item.capabilities],
    })),
  },
  differential: {
    kicker: DIFFERENTIAL_CONTENT.kicker,
    headlinePrefix: DIFFERENTIAL_CONTENT.headlinePrefix,
    headlineItalic: DIFFERENTIAL_CONTENT.headlineItalic,
    headlineSuffix: DIFFERENTIAL_CONTENT.headlineSuffix,
    subtitle: DIFFERENTIAL_CONTENT.subtitle,
    cards: {
      strategicLens: { ...DIFFERENTIAL_CONTENT.cards.strategicLens },
      humanLens: { ...DIFFERENTIAL_CONTENT.cards.humanLens },
    },
  },
  methodology: {
    kicker: METHODOLOGY_CONTENT.kicker,
    headlinePrefix: METHODOLOGY_CONTENT.headlinePrefix,
    headlineItalic: METHODOLOGY_CONTENT.headlineItalic,
    headlineSuffix: METHODOLOGY_CONTENT.headlineSuffix,
    subtitle: METHODOLOGY_CONTENT.subtitle,
    outcomeLabel: METHODOLOGY_CONTENT.outcomeLabel,
    phases: [...METHODOLOGY_CONTENT.phases],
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
      label: "Solicitar evaluación estratégica",
      href: "/#evaluacion",
    },
    secondaryCta: {
      label: "Ver metodología",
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
    kicker: "Modelos de intervención",
    headlinePrefix: "Formatos de trabajo",
    headlineItalic: "estratégico",
    subtitle:
      "El alcance se define después de diagnosticar con precisión dónde están las limitaciones y oportunidades reales de tu operación.",
    recommendedBadge: "Intervención integral",
    scopeHeading: "Alcance principal",
    models: [...ENGAGEMENT_MODELS],
    faqHeadingPrefix: "Preguntas",
    faqHeadingItalic: "frecuentes",
    faqs: [...PRICING_FAQS],
  },
  blog: {
    kicker: "Perspectiva estratégica · Growth Sepia",
    headlinePrefix: "Análisis comercial y",
    headlineItalic: "decisiones",
    subtitle:
      "Criterios ejecutivos sobre estrategia comercial, rentabilidad multicanal, conversión de equipos y retención.",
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
    kicker: "EVALUACIÓN ESTRATÉGICA",
    headlinePrefix: "Empecemos por entender dónde está hoy tu mayor",
    headlineItalic: "oportunidad",
    headlineSuffix: "de crecimiento.",
    subtitle:
      "Compartí los datos clave de tu operación para evaluar tus oportunidades de facturación, rentabilidad y capacidad de ejecución.",
    form: {
      fullName: "Nombre y apellido *",
      fullNamePlaceholder: "Ej. Martín Gómez",
      role: "Cargo *",
      rolePlaceholder: "Dueño, Founder, CEO, COO, Director Comercial...",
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
        { value: "b2b-services", label: "B2B / Servicios Corporativos" },
        { value: "consumer-brands", label: "Consumo / Marcas Propias" },
        { value: "family-enterprise", label: "Empresa Familiar / PyME en escala" },
        { value: "edtech", label: "EdTech / Educación" },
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
      primaryChallenge: "Principal foco a evaluar *",
      primaryChallengePlaceholder: "Seleccionar foco principal",
      primaryChallengeOptions: [
        {
          value: "strategy-pricing-margin",
          label: "Estrategia comercial, posicionamiento, precios o rentabilidad",
        },
        {
          value: "acquisition-demand",
          label: "Adquisición de clientes y generación de demanda",
        },
        {
          value: "conversion-sales",
          label: "Conversión comercial, embudo y desempeño de ventas",
        },
        {
          value: "retention-ltv",
          label: "Retención, frecuencia de recompra y valor del cliente",
        },
        {
          value: "channels-omnichannel",
          label: "Canales digitales, Mercado Libre e integración omnicanal",
        },
        {
          value: "structure-leadership-scale",
          label: "Estructura operativa, liderazgo o expansión de mercados",
        },
      ],
      channels: "Canales comerciales activos *",
      channelOptions: [
        { value: "ecommerce", label: "Ecommerce propio" },
        { value: "mercadolibre", label: "Mercado Libre / Marketplaces" },
        { value: "sales-team", label: "Equipo comercial / Vendedores" },
        { value: "retail", label: "Tiendas físicas / Sucursales" },
        { value: "b2b-direct", label: "Venta directa B2B" },
        { value: "paid-media", label: "Adquisición paga (Meta / Google)" },
      ],
      challenge:
        "¿Qué sentís que hoy está limitando el crecimiento o la rentabilidad de tu empresa? *",
      challengePlaceholder: "Contanos brevemente el contexto actual de tu operación.",
      submitLabel: "Solicitar evaluación estratégica",
      receivedTitle: "Solicitud de evaluación recibida",
      receivedPrefix: "Gracias,",
      receivedMiddle:
        ". Revisaremos el contexto comercial de tu operación y nos pondremos en contacto a",
      receivedSuffix: "para coordinar la evaluación inicial.",
      sendAnother: "Enviar otra consulta",
      errors: {
        nameRequired: "Ingresá tu nombre y apellido.",
        roleRequired: "Indicá tu cargo en la empresa.",
        emailRequired: "Ingresá tu email corporativo.",
        emailInvalid: "Ingresá un email corporativo válido.",
        companyRequired: "Ingresá el nombre de tu empresa.",
        industryRequired: "Seleccioná la industria principal.",
        revenueRequired: "Seleccioná el rango de facturación mensual.",
        primaryChallengeRequired: "Seleccioná el principal foco a evaluar.",
        channelsRequired: "Seleccioná al menos un canal comercial activo.",
        messageShort:
          "Describí brevemente la situación actual (mínimo 10 caracteres).",
      },
    },
  },
  licensing: {
    kicker: "Arquitectura comercial",
    headlinePrefix: "Sistema modular y",
    headlineItalic: "evidencia",
    intro:
      "Los 8 bloques de conversión, métricas verificables, casos reales y áreas orbitales están centralizados en módulos TypeScript tipados.",
    backHomeLabel: "Volver al inicio",
    cards: [
      {
        title: "01. Arquitectura de 8 Bloques y Selector Orbital",
        beforeCode:
          "Actualizá posicionamiento, casos verificables y las 5 áreas orbitales en ",
        code: "src/data/site-content.ts",
        afterCode: " y su espejo bilingüe en src/data/translations.ts.",
      },
      {
        title: "02. Resultados y Validaciones Verificables",
        beforeCode:
          "Incorporá métricas auditadas y referencias reales en ",
        code: "PROBLEMS_CONTENT / SOCIAL_PROOF_CONTENT",
        afterCode: " manteniendo intacta la jerarquía visual.",
      },
      {
        title: "03. Activos Visuales y Fotografía Ejecutiva",
        beforeCode:
          "Los retratos y recursos gráficos de casos reales se sirven desde ",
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
      "Suscripción registrada. Recibirás próximos análisis de Growth Sepia.",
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
    coverAlt: "Omnichannel commercial architecture — Growth Sepia",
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
      "Operational lessons from training 1,000+ sales reps and leaders and delivering over 2,000 commercial coaching sessions.",
    readTime: "Executive read · 6 min",
    coverAlt: "Sales conversion and team performance — Growth Sepia",
    verifiedMetricBadge: "1,000+ reps trained · 2,000+ coaching sessions",
    sections: [
      {
        heading: "Why Increasing Ad Spend Never Fixes a Broken Funnel",
        paragraphs: [
          "When revenue plateaus, leadership often pushes for higher media budgets. Yet auditing CRM pipelines and sales conversations reveals that the steepest drop-offs happen in pricing friction, response speed, lead qualification, and follow-up.",
          "Without clear stage criteria and commercial KPIs, doubling lead volume merely multiplies operational leakage and inflates acquisition cost.",
        ],
      },
      {
        heading: "Process, CRM Governance, Buyer Psychology, and Coaching",
        paragraphs: [
          "Scaling a sales organization requires four synchronized pillars: clean CRM stages, objective qualification rules, messaging grounded in real buyer decision psychology, and consistent deal auditing.",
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
    coverAlt: "Retention, LTV, and international expansion — Growth Sepia",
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
      { label: "Results", href: "/#resultados" },
      { label: "Areas", href: "/#areas" },
      { label: "Methodology", href: "/#metodologia" },
      { label: "About", href: "/#sobre-mi" },
    ],
    pagesLabel: "Explore",
    pagesMenu: [
      { label: "Home", href: "/" },
      { label: "Results & Cases", href: "/#resultados" },
      { label: "Areas & Methodology", href: "/features" },
      { label: "Engagement Models", href: "/pricing" },
      { label: "Insights & Analysis", href: "/blog" },
      { label: "About Ronan Lavorato", href: "/about" },
      { label: "Strategic Evaluation", href: "/contact" },
    ],
    cta: {
      label: "Strategic evaluation",
      href: "/#evaluacion",
    },
    openMenu: "Open menu",
    closeMenu: "Close menu",
    primaryNavAria: "Primary navigation",
    allPagesAria: "Site sections and pages",
    mobileNavAria: "Mobile navigation",
    homeAria: "Home — Growth Sepia",
  },
  hero: {
    kicker: "GROWTH SEPIA · REVENUE GROWTH & COMMERCIAL STRATEGY",
    headlinePrefix: "We identify what holds your company back and build the",
    headlineItalic: "strategy",
    headlineSuffix: "for profitable growth.",
    subtitle:
      "We help business owners, founders, and executives of active companies uncover real growth opportunities, resolve bottlenecks—across strategy, pricing, channels, or operations—and strengthen execution capacity.",
    primaryCta: {
      label: "Request strategic evaluation",
      href: "/#evaluacion",
    },
    secondaryCta: {
      label: "View verified results",
      href: "/#resultados",
    },
    microcopy:
      "Objective diagnosis with no pre-packaged templates · For active companies (USD 100K+ reference).",
    backdropImage: HERO_CONTENT.backdropImage,
    backdropAlt:
      "Clear blue sky backdrop behind Growth Sepia strategic proposition",
    leftCard: {
      kicker: "Diagnostic Scope",
      title: "Growth levers",
      items: [
        "Strategy, positioning & pricing",
        "Acquisition, conversion & retention",
        "Channels, ecommerce & Mercado Libre",
        "Teams, leadership & operations",
      ],
    },
    centerCard: {
      role: "Ronan Lavorato · Revenue Growth & Strategy",
      scope: "+15 markets · Commercial Strategy & Execution",
    },
    rightCard: {
      kicker: "Company Profile",
      title: "Active operations",
      highlight: "USD 100K+",
      items: [
        "Owners, founders, CEOs & directors",
        "Focused on net revenue & profitability",
        "Zero pre-assumed diagnoses",
      ],
    },
  },
  metrics: {
    kicker: "VERIFIED RESULTS",
    headlinePrefix: "Growth is proven in the",
    headlineItalic: "operation,",
    headlineSuffix: "not in a slide deck.",
    subtitle:
      "Verifiable indicators and real operational cases leading commercial strategy, channel launches, team development, and profitability improvements.",
    closingNote:
      "Results built by intervening across strategy, channels, processes, and decisions inside active businesses.",
    sectorPills: [
      "Retail & Omnichannel",
      "Ecommerce & Mercado Libre",
      "International EdTech",
      "B2C & B2B Operations",
    ],
    stats: [
      {
        id: "international-markets",
        value: 15,
        prefix: "+",
        label: "International markets",
        context:
          "Commercial operations opened, adapted, and managed across Latin America, North America, and Europe.",
      },
      {
        id: "direct-revenue",
        value: 3,
        prefix: "+USD ",
        suffix: "M",
        label: "In revenue generated",
        context:
          "Revenue driven across commercial strategy, acquisition, conversion, retention, and new channels.",
      },
      {
        id: "trained-closers",
        value: 1000,
        prefix: "+",
        label: "Sales reps & leaders trained",
        context:
          "Teams developed in commercial processes, negotiation judgment, and closing effectiveness.",
      },
      {
        id: "coaching-sessions",
        value: 2000,
        prefix: "+",
        label: "Commercial coaching sessions",
        context:
          "Direct execution audits, conversion improvement, and business KPI governance.",
      },
    ],
  },
  problems: {
    kicker: "REAL OPERATIONAL CASES",
    headlinePrefix: "Concrete interventions impacting",
    headlineItalic: "revenue",
    headlineSuffix: "and structure.",
    subtitle:
      "Each company faced a distinct constraint: channel launch, sales leadership structure, multi-country rollout, or retention efficiency.",
    backdropImage: PROBLEMS_CONTENT.backdropImage,
    backdropAlt: "Atmospheric sky backdrop behind real operational results",
    cta: {
      label: "Evaluate my company's potential",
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
          "Revenue acceleration, Mercado Libre launch from scratch, and omnichannel integration across +17 stores.",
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
            label: "Connected acquisition, conversion, and repurchase system",
          },
        ],
        headline:
          "From a local chain to a coordinated omnichannel ecosystem.",
        paragraphs: [
          "Commercial expansion into Greater Buenos Aires integrating retail stores, pricing, inventory, paid media, and a ground-up Mercado Libre launch.",
          "Built a consumption-backed acquisition and replenishment engine turning isolated transactions into recurring customers.",
        ],
        pillarsLine: "Strategy · Channels · Acquisition · Repurchase",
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
        expertiseLabel: "Management & Execution",
        image: "/images/cases/kodland.png",
        imageAlt: "Kodland — Commercial leadership across LATAM & Spain",
        metrics: [
          "+$45K USD by month 2",
          "+30 people led",
        ],
        description:
          "Team structuring, commercial leadership, and conversion across 10+ countries.",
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
          "Commercial structure, leader training, and multi-market scale.",
        paragraphs: [
          "Built sales teams, restructured onboarding, and lifted conversion across 10+ countries integrating CRM workflows, objection handling, and local payment gateways.",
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
        sector: "EdTech · Expansion & B2B Structure",
        visualType: "rts",
        image: "/images/cases/rts-logo.png",
        secondaryImage: "/images/cases/rts-hero.png",
        imageAlt: "Rocket Tech School — 7-country expansion and B2B structure",
        metrics: [
          "7 countries opened",
          "B2B Structure & Core Team",
        ],
        description:
          "Launched commercial operations across 7 countries, reorganized the B2B sales structure, and hired the regional core team.",
      },
      {
        id: "algonova",
        company: "Algonova",
        sector: "EdTech · Retention, Profitability & AI",
        visualType: "algonova",
        image: "/images/cases/algonova.webp",
        secondaryImage: "/images/cases/algonova-logo.svg",
        imageAlt: "Algonova — 2x retention billing growth",
        metrics: [
          "2x retention revenue",
          "Automation, AI & KPIs",
        ],
        description:
          "Doubled retention billing by restructuring KPIs, simplifying workflows, and deploying AI-assisted lifecycle automation.",
      },
    ],
  },
  services: {
    kicker: "INTERVENTION AREAS",
    headlineLine1: "Five fronts where real",
    headlineLine2: "growth is decided",
    subtitle:
      "Select each area to explore what we diagnose and intervene based on what your operation genuinely needs to unlock.",
    discoverLabel: "Request strategic evaluation",
    discoverHref: "/#evaluacion",
    expandMobileLabel: "View intervention scope",
    collapseMobileLabel: "Hide scope",
    areaCtaLabel: "Evaluate this area in my company",
    mobileQuoteLine1: "We never pre-assume the problem.",
    mobileQuoteLine2: "We diagnose where the highest return lies.",
    items: [
      {
        id: "acquisition",
        number: "01",
        kicker: "01 · Acquisition & Demand",
        title: "Acquisition & positioning",
        shortSubtitle: "Qualified demand and profitable capture.",
        mobileLine1: "Acquisition &",
        mobileLine2: "positioning",
        icon: "users",
        summary:
          "We align market positioning, value proposition, and commercial spend to attract stronger opportunities without eroding margin.",
        diagnosticFocus:
          "We examine customer acquisition cost, lead quality, segmentation, and alignment between offer, pricing, and capture channels.",
        capabilities: [
          "Commercial positioning and B2B / B2C capture strategy.",
          "Paid channel efficiency and qualified demand generation.",
          "CAC governance measured against contribution margin.",
        ],
      },
      {
        id: "conversion",
        number: "02",
        kicker: "02 · Conversion & Pricing",
        title: "Conversion & sales effectiveness",
        shortSubtitle: "Pricing, offer, and deal closing.",
        mobileLine1: "Conversion &",
        mobileLine2: "sales",
        icon: "chart",
        summary:
          "We optimize how opportunities convert into revenue by reviewing pricing architecture, commercial process, and team execution.",
        diagnosticFocus:
          "We uncover pipeline leaks, product or pricing friction, response latency, and real closing performance.",
        capabilities: [
          "Sales funnel, pricing architecture, and offer diagnostics.",
          "Follow-up discipline, qualification criteria, and CRM structure.",
          "Sales team training, leadership, and closing productivity.",
        ],
      },
      {
        id: "retention",
        number: "03",
        kicker: "03 · Retention & Profitability",
        title: "Retention, repurchase & LTV",
        shortSubtitle: "Higher lifetime value and net margin.",
        mobileLine1: "Retention &",
        mobileLine2: "profitability",
        icon: "heart",
        summary:
          "We build systems that increase purchase frequency, customer longevity, and net profitability across the full customer lifecycle.",
        diagnosticFocus:
          "We analyze repeat rates, churn drivers, cohort contribution margin, and cross-selling potential.",
        capabilities: [
          "Loyalty, purchase frequency, and replenishment systems.",
          "Dormant-account reactivation, cross-selling, and LTV lift.",
          "Intelligent post-purchase lifecycle automation.",
        ],
      },
      {
        id: "omnichannel",
        number: "04",
        kicker: "04 · Channels & Omnichannel",
        title: "Channels, ecommerce & marketplaces",
        shortSubtitle: "Coordinated digital and physical sales.",
        mobileLine1: "Channels &",
        mobileLine2: "omnichannel",
        icon: "cart",
        summary:
          "We coordinate direct ecommerce, Mercado Libre, consultative sales, and retail locations so channels compound profit rather than compete.",
        diagnosticFocus:
          "We review catalog mix, channel-specific pricing, inventory allocation, and checkout friction.",
        capabilities: [
          "Profitable scaling across direct ecommerce and Mercado Libre.",
          "Commercial coordination across retail stores, inside sales, and web.",
          "Catalog governance, channel margins, and checkout conversion.",
        ],
      },
      {
        id: "strategy-scale",
        number: "05",
        kicker: "05 · Strategy, Teams & Scale",
        title: "Direction, structure & expansion",
        shortSubtitle: "Organization built to scale markets.",
        mobileLine1: "Direction &",
        mobileLine2: "expansion",
        icon: "compass",
        summary:
          "We professionalize commercial leadership, clarify accountability, and prepare the operation to scale or enter new markets with control.",
        diagnosticFocus:
          "We evaluate organizational design, founder/key-person dependency, executive KPIs, and market expansion readiness.",
        capabilities: [
          "Commercial structure, roles, ownership, and KPI design.",
          "Operational professionalization and sales leadership development.",
          "Validated entry and rollout into new domestic or global markets.",
        ],
      },
    ],
  },
  differential: {
    kicker: "DIFFERENTIAL PERSPECTIVE",
    headlinePrefix:
      "A company may stall due to its strategy, its economics, or the",
    headlineItalic: "decisions",
    headlineSuffix: "no one is revisiting.",
    subtitle:
      "We never start from assumptions. A constraint may sit in pricing, product, positioning, or channels—as well as in how people decide and execute inside.",
    cards: {
      strategicLens: {
        kicker: "HOLISTIC STRATEGIC QUESTIONING",
        title:
          "Selling higher volume never fixes a flawed commercial model, pricing structure, or margin.",
        body:
          "Before pushing ad spend or adding tools, we question core business fundamentals: market positioning, product offer, pricing architecture, channel profitability, and commercial capital return.",
        highlight:
          "We diagnose objectively where the true constraint sits—and where the highest return lies.",
        closing:
          "Sometimes the leap comes from capturing new demand; other times, from fixing how you sell or how much margin remains.",
        ctaLabel: "Request an objective diagnosis",
        ctaHref: "/#evaluacion",
      },
      humanLens: {
        kicker: "CROSS-CUTTING HUMAN & DECISION LENS",
        title:
          "No strategy scales if every critical decision still depends on the exact same people.",
        body:
          "Understanding human dynamics doesn't replace commercial analysis—it makes strategy executable. We intervene when delayed decisions, blurred ownership, or under-professionalized structures hold back a sound plan.",
        highlight:
          "Technology and processes amplify an organization's capability—and they also amplify its disorder.",
        closing:
          "Clarifying roles, leadership, and decision criteria enables growth without losing operational control.",
        ctaLabel: "Review my commercial structure",
        ctaHref: "/#evaluacion",
      },
    },
  },
  methodology: {
    kicker: "METHODOLOGY",
    headlinePrefix: "Four stages to move from diagnosis to",
    headlineItalic: "execution",
    headlineSuffix: "with measurable results.",
    subtitle:
      "A direct, disciplined progression: first we understand the full business reality, and only then define where to intervene.",
    outcomeLabel: "Focus",
    phases: [
      {
        number: "01",
        title: "Understand",
        description:
          "Analyze the commercial model, economics, pricing, channels, positioning, team, and decision dynamics with zero prior assumptions.",
        outcome: "Objective reading of reality.",
      },
      {
        number: "02",
        title: "Identify",
        description:
          "Separate symptoms from root causes to pinpoint what constrains margin and which opportunities carry the strongest return.",
        outcome: "Clear, measurable priorities.",
      },
      {
        number: "03",
        title: "Intervene",
        description:
          "Execute concrete improvements across strategy, funnel, channels, processes, tooling, or leadership alongside the team.",
        outcome: "Hands-on operational execution.",
      },
      {
        number: "04",
        title: "Evolve",
        description:
          "Track revenue and profitability impact, refine execution, and leave lasting capability installed inside the organization.",
        outcome: "Autonomous, controlled scale.",
      },
    ],
    techStack: {
      kicker: "TECHNICAL CAPABILITY",
      title: "Analytical and technical backing in service of business decisions.",
      subtitle:
        "Working command of data, digital commerce, CRM, and automation to translate commercial strategy into measurable execution.",
      categories: [
        {
          id: "analytics",
          category: "Data & profitability",
          role: "KPI modeling, margin analysis, cohorts, and cross-variable data reading for evidence-led decisions.",
          tools: ["BI & KPIs", "Databases", "Unit Economics"],
        },
        {
          id: "ecommerce",
          category: "Ecommerce & Mercado Libre",
          role: "Catalog architecture, channel pricing, and proven marketplace scaling from 0 past +100M.",
          tools: ["Mercado Libre", "Ecommerce", "Catalog & Margin"],
        },
        {
          id: "advertising",
          category: "Acquisition & paid demand",
          role: "Media planning and performance deployment anchored to real commercial return.",
          tools: ["Meta Ads", "Google Ads", "Mercado Ads"],
        },
        {
          id: "funnel",
          category: "CRM & sales operations",
          role: "End-to-end pipeline traceability, follow-up governance, and team productivity.",
          tools: ["Odoo", "Kommo CRM", "Sales Funnel"],
        },
        {
          id: "retention",
          category: "Automation, AI & LTV",
          role: "Repurchase workflows, operational efficiency, and practical AI applied with business judgment.",
          tools: ["Automation", "Applied AI", "LTV Cycles"],
        },
        {
          id: "mindset",
          category:
            "Tools provide speed and visibility; commercial judgment defines where to deploy them.",
          role: "We integrate technology strictly when it resolves a real bottleneck and strengthens margin or control.",
          tools: ["Request strategic evaluation →"],
          isChallengeCard: true,
        },
      ],
    },
  },
  expansion: {
    kicker: "MULTI-MARKET REACH",
    headlinePrefix: "Operational experience across",
    headlineItalic: "+15 international",
    headlineSuffix: "markets.",
    subtitle:
      "Adapting commercial strategy, pricing, payment methods, channels, and teams to each country's local buying reality.",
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
        title: "Validation & strategy",
        description:
          "Demand assessment, competitive pricing, and unit economics before committing overhead.",
      },
      {
        id: "local-ops",
        number: "02",
        title: "Local adaptation",
        description:
          "Aligning positioning, payments, channels, and sales execution to local buyer behavior.",
      },
      {
        id: "regional-governance",
        number: "03",
        title: "Regional governance",
        description:
          "Unified KPI tracking and team leadership to grow across multiple territories with control.",
      },
    ],
    cta: {
      label: "Request strategic evaluation",
      href: "/#evaluacion",
    },
  },
  socialProof: {
    kicker: "PROFESSIONAL VALIDATION",
    headlinePrefix: "Credibility built across real",
    headlineItalic: "operations",
    headlineSuffix: "and teams.",
    subtitle:
      "Structured to link verifiable LinkedIn references from founders, executives, and commercial teams—zero fabricated testimonials.",
    items: [
      {
        id: "sp-ceo",
        badge: "LinkedIn · Executive Leadership",
        profileType: "Founders & CEOs (Active Operations)",
        focusArea: "Commercial Strategy & Profitability",
        summary:
          "Slot prepared for verifiable LinkedIn reference covering strategic diagnosis and revenue growth.",
        statusLabel: "Verifiable validation · Ready for direct LinkedIn source",
        isPlaceholder: true,
      },
      {
        id: "sp-commercial",
        badge: "LinkedIn · Commercial Direction",
        profileType: "Commercial Directors & Sales Leaders",
        focusArea: "Conversion, Processes & Teams",
        summary:
          "Slot prepared for real testimonial covering pipeline structuring and sales development (1,000+ reps trained).",
        statusLabel: "Verifiable validation · Ready for direct LinkedIn source",
        isPlaceholder: true,
      },
      {
        id: "sp-ecommerce",
        badge: "LinkedIn · Ecommerce & Retail",
        profileType: "Ecommerce & Omnichannel Heads",
        focusArea: "Mercado Libre, Physical Stores & Repurchase",
        summary:
          "Slot prepared for professional validation covering omnichannel coordination and customer recurrence.",
        statusLabel: "Verifiable validation · Ready for direct LinkedIn source",
        isPlaceholder: true,
      },
      {
        id: "sp-expansion",
        badge: "LinkedIn · International Expansion",
        profileType: "COOs & Operations Directors",
        focusArea: "Multi-Market Rollout (15+ countries)",
        summary:
          "Slot prepared for direct reference covering commercial adaptation and disciplined market entry.",
        statusLabel: "Verifiable validation · Ready for direct LinkedIn source",
        isPlaceholder: true,
      },
    ],
  },
  aboutRonan: {
    kicker: "ABOUT ME · RONAN LAVORATO",
    headlinePrefix: "Commercial direction and strategy grounded in the",
    headlineItalic: "reality",
    headlineSuffix: "of each operation.",
    portraitImage: ABOUT_RONAN_CONTENT.portraitImage,
    portraitAlt:
      "Ronan Lavorato — Founder of Growth Sepia, Revenue Growth & Commercial Strategy",
    leadParagraph:
      "I lead Growth Sepia combining commercial direction, growth strategy, data analysis, technology, and consumer psychology to partner with active companies ready to scale profitably.",
    secondParagraph:
      "After building operations, digital channels, and sales organizations across 15+ markets, one principle stands out: businesses rarely stall for lack of ideas—they stall when root constraints go undiagnosed or when structure falls short of execution.",
    closingConviction:
      "My goal is never to create long-term consulting dependency, but to help every company install the judgment, order, and capability to grow on its own.",
    primaryCta: {
      label: "Request strategic evaluation",
      href: "/#evaluacion",
    },
    secondaryCta: {
      label: "View methodology",
      href: "/#metodologia",
    },
    pillars: [
      {
        number: "01.",
        title: "Holistic business view",
        description:
          "Strategy, pricing, product, channels, and margin read as one commercial system.",
      },
      {
        number: "02.",
        title: "Human & buyer judgment",
        description:
          "Understanding how customers decide externally and how teams execute internally.",
      },
      {
        number: "03.",
        title: "Evidence over guesswork",
        description:
          "Data, KPIs, and tooling deployed to prioritize high-return decisions.",
      },
      {
        number: "04.",
        title: "Execution & autonomy",
        description:
          "Working alongside leadership to leave lasting processes and internal ownership.",
      },
    ],
  },
  finalCta: {
    kicker: "STRATEGIC EVALUATION",
    headlinePrefix: "Let's start by uncovering where your strongest growth",
    headlineItalic: "opportunity",
    headlineSuffix: "sits today.",
    subtitle:
      "If your company is active and looking to strengthen billing, commercial profitability, or execution capacity, the first step is a strategic evaluation of your real operational context.",
    backdropImage: FINAL_CTA_CONTENT.backdropImage,
    backdropAlt:
      "Clear horizon backdrop in Growth Sepia strategic evaluation block",
    forWhomHeading: "What we examine in the initial evaluation",
    qualificationBullets: [
      "Current commercial model, market positioning, pricing, and margin drivers.",
      "Demand generation, sales conversion, repeat purchase, and channel mix.",
      "Team structure, critical workflows, and operational dependency levels.",
      "Primary constraints—whether strategic, commercial, technical, or human.",
      "Highest-impact levers and practical implementation feasibility.",
    ],
    referenceNote:
      "No forced diagnoses or empty promises: we assess what is genuinely happening and whether we can deliver measurable impact.",
    microcopy:
      "Designed for business owners, founders, CEOs, and directors of active companies (USD 100K+ reference).",
  },
  engagement: {
    kicker: "Intervention Models",
    headlinePrefix: "Strategic working",
    headlineItalic: "formats",
    subtitle:
      "Scope is defined only after diagnosing where your operation's true constraints and highest-return opportunities sit.",
    recommendedBadge: "Active Partnership",
    scopeHeading: "Primary scope",
    models: [
      {
        id: "diagnostic",
        name: "Strategic Evaluation & Growth Roadmap",
        kicker: "Holistic Diagnosis",
        audience:
          "Companies seeking objective clarity on constraints and profitability levers.",
        description:
          "Deep review across strategy, pricing, funnel, channels, retention, and structure to establish high-return priorities.",
        deliverables: [
          "Commercial model, margin, pricing, and channel audit",
          "Acquisition, conversion, repurchase, and workflow diagnosis",
          "Identification of strategic and operational bottlenecks",
          "Prioritized intervention roadmap with owners and KPIs",
        ],
        ctaLabel: "Request strategic evaluation",
        ctaHref: "/contact?plan=diagnostic",
      },
      {
        id: "growth-direction",
        name: "Commercial Direction & Revenue Growth",
        kicker: "Hands-On Intervention",
        audience:
          "Active operations ready to execute improvements across revenue, margin, and teams.",
        description:
          "Executive partnership and direct implementation across commercial strategy, channels, conversion, retention, and leadership.",
        highlighted: true,
        deliverables: [
          "Design and execution of acquisition, pricing, and closing strategy",
          "Retention, purchase frequency, and LTV optimization",
          "Omnichannel integration (Ecommerce, Mercado Libre, Retail, B2B)",
          "Commercial leader coaching and executive KPI governance",
        ],
        ctaLabel: "Evaluate my operation",
        ctaHref: "/contact?plan=growth-direction",
      },
      {
        id: "market-expansion",
        name: "Commercial Structure & Expansion",
        kicker: "Scale & New Markets",
        audience:
          "Businesses looking to professionalize their organization or open new markets with control.",
        description:
          "Structuring autonomous processes, developing middle management, and rolling out into new territories.",
        deliverables: [
          "Role professionalization and reduced owner dependency",
          "Commercial validation and new-market entry strategy",
          "Repeatable commercial architecture and KPI governance",
          "Support in hiring and developing core commercial leaders",
        ],
        ctaLabel: "Discuss scaling",
        ctaHref: "/contact?plan=market-expansion",
      },
    ],
    faqHeadingPrefix: "Frequently asked",
    faqHeadingItalic: "questions",
    faqs: [
      {
        question: "What profile of companies does Growth Sepia work with?",
        answer:
          "We partner with owners, founders, CEOs, and directors of active businesses ($100K+ reference) across retail, ecommerce, EdTech, consumer brands, B2B services, and omnichannel operations seeking higher revenue, profitability, and execution capacity.",
      },
      {
        question: "Do you assume a specific type of problem upfront?",
        answer:
          "Never. A growth ceiling can originate in positioning, product, pricing, acquisition, conversion, retention, channel mix, or human structure. The initial evaluation exists specifically to diagnose the true root cause before prescribing action.",
      },
      {
        question: "How does Growth Sepia differ from an agency or traditional consultancy?",
        answer:
          "Agencies execute media or isolated tactics detached from margin and closing; traditional consultancies hand over slide decks without entering the operation. Growth Sepia connects commercial strategy, economics, tooling, and people through real execution.",
      },
      {
        question: "What is the first step to evaluate my business?",
        answer:
          "Complete the strategic evaluation form with your current operational context. We review your channels, scale, and primary focus to hold an executive conversation centered on concrete opportunities.",
      },
    ],
  },
  blog: {
    kicker: "Strategic Perspective · Growth Sepia",
    headlinePrefix: "Commercial analysis and",
    headlineItalic: "decisions",
    subtitle:
      "Executive frameworks across commercial strategy, multichannel profitability, team conversion, and customer retention.",
    readMoreLabel: "Read full breakdown",
    backToAllLabel: "Back to all insights",
    moreFromPrefix: "More insights from",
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
    kicker: "STRATEGIC EVALUATION",
    headlinePrefix: "Let's start by uncovering where your strongest growth",
    headlineItalic: "opportunity",
    headlineSuffix: "sits today.",
    subtitle:
      "Share key operational details about your business to evaluate revenue, profitability, and execution opportunities.",
    form: {
      fullName: "Full name *",
      fullNamePlaceholder: "e.g. Martin Gomez",
      role: "Role / Title *",
      rolePlaceholder: "Owner, Founder, CEO, COO, Commercial Director...",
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
        { value: "b2b-services", label: "B2B / Corporate Services" },
        { value: "consumer-brands", label: "Consumer Brands" },
        { value: "family-enterprise", label: "Family Enterprise / Scaling SMB" },
        { value: "edtech", label: "EdTech / Education" },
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
      primaryChallenge: "Primary focus to evaluate *",
      primaryChallengePlaceholder: "Select primary focus",
      primaryChallengeOptions: [
        {
          value: "strategy-pricing-margin",
          label: "Commercial strategy, positioning, pricing, or profitability",
        },
        {
          value: "acquisition-demand",
          label: "Customer acquisition and demand generation",
        },
        {
          value: "conversion-sales",
          label: "Sales conversion, funnel, and team performance",
        },
        {
          value: "retention-ltv",
          label: "Retention, repeat purchase frequency, and LTV",
        },
        {
          value: "channels-omnichannel",
          label: "Digital channels, Mercado Libre, and omnichannel",
        },
        {
          value: "structure-leadership-scale",
          label: "Operational structure, leadership, or market expansion",
        },
      ],
      channels: "Active commercial channels *",
      channelOptions: [
        { value: "ecommerce", label: "Direct Ecommerce" },
        { value: "mercadolibre", label: "Mercado Libre / Marketplaces" },
        { value: "sales-team", label: "Sales Team / Reps" },
        { value: "retail", label: "Physical Retail / Stores" },
        { value: "b2b-direct", label: "B2B Direct Sales" },
        { value: "paid-media", label: "Paid Acquisition (Meta / Google)" },
      ],
      challenge:
        "What do you feel is currently limiting your company's growth or profitability? *",
      challengePlaceholder: "Briefly share your current operational context.",
      submitLabel: "Request strategic evaluation",
      receivedTitle: "Evaluation request received",
      receivedPrefix: "Thank you,",
      receivedMiddle:
        ". We will review your operational context and reach out at",
      receivedSuffix: "to coordinate your initial evaluation.",
      sendAnother: "Submit another inquiry",
      errors: {
        nameRequired: "Please enter your full name.",
        roleRequired: "Please enter your role or title.",
        emailRequired: "Please enter your corporate email.",
        emailInvalid: "Please enter a valid corporate email.",
        companyRequired: "Please enter your company name.",
        industryRequired: "Please select your industry.",
        revenueRequired: "Please select an approximate monthly revenue range.",
        primaryChallengeRequired: "Please select a primary focus to evaluate.",
        channelsRequired: "Please select at least one active sales channel.",
        messageShort:
          "Please briefly describe your current situation (at least 10 characters).",
      },
    },
  },
  licensing: {
    kicker: "Commercial Architecture",
    headlinePrefix: "Modular system and",
    headlineItalic: "evidence",
    intro:
      "All 8 conversion blocks, verifiable metrics, operational cases, and 5 orbital areas are centralized in typed TypeScript modules.",
    backHomeLabel: "Back to Home",
    cards: [
      {
        title: "01. 8-Block Architecture & Orbital Selector",
        beforeCode:
          "Update positioning, verified cases, and the 5 orbital intervention areas in ",
        code: "src/data/site-content.ts",
        afterCode: " and bilingual dictionaries in src/data/translations.ts.",
      },
      {
        title: "02. Verified Results & Professional References",
        beforeCode:
          "Add audited client metrics and verified references inside ",
        code: "PROBLEMS_CONTENT / SOCIAL_PROOF_CONTENT",
        afterCode: " while keeping the visual hierarchy intact.",
      },
      {
        title: "03. Executive Photography & Brand Visuals",
        beforeCode:
          "Portraits and real company case visuals are served locally from ",
        code: "public/images/",
        afterCode: ".",
      },
    ],
  },
  footer: {
    manifesto: {
      headlinePrefix:
        "Growing requires knowing what to accelerate and what needs to",
      headlineItalic: "change.",
      body:
        "Not every ceiling breaks by doing more of the same. Pairing objective diagnosis, commercial strategy, and execution capacity turns opportunities into profitable growth.",
      signature: "Growth Sepia — Revenue Growth & Commercial Strategy.",
      tagline: "Fewer assumptions. Better decisions. Real growth.",
    },
    newsletterTitle:
      "Executive notes on commercial strategy, profitability, and growth decisions",
    newsletterAria: "Commercial strategy dispatch subscription",
    emailLabel: "Corporate email",
    newsletterPlaceholder: "Your corporate email",
    newsletterButton: "Subscribe",
    subscribedMessage:
      "Subscription registered. You will receive upcoming insights from Growth Sepia.",
    rightsReserved: "All rights reserved.",
    columns: [
      {
        heading: "Commercial Architecture",
        links: [
          { label: "Results & real cases", href: "/#resultados" },
          { label: "Intervention areas", href: "/#areas" },
          { label: "Differential perspective", href: "/#mirada" },
          { label: "Methodology", href: "/#metodologia" },
          { label: "Technical capability", href: "/#capacidad" },
        ],
      },
      {
        heading: "Practice & Insights",
        links: [
          { label: "About Ronan Lavorato", href: "/#sobre-mi" },
          { label: "International track record", href: "/about" },
          { label: "Engagement models", href: "/pricing" },
          { label: "Analysis & articles", href: "/blog" },
        ],
      },
      {
        heading: "Conversion",
        links: [
          { label: "Strategic evaluation", href: "/#evaluacion" },
          { label: "Direct form", href: "/contact" },
          { label: "Areas in detail", href: "/features" },
        ],
      },
    ],
  },
};

export function getDictionary(locale: Locale): SiteDictionary {
  return locale === "en" ? EN_DICTIONARY : ES_DICTIONARY;
}
