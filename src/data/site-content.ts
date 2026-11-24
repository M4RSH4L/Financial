export interface NavLinkItem {
  label: string;
  href: string;
}

export interface StatMetric {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  context: string;
}

export interface ProblemItem {
  id: string;
  title: string;
  description: string;
  icon: "trendingDown" | "filter" | "unlink" | "repeat" | "gauge" | "users";
}

export interface ServiceAreaItem {
  id: string;
  number: string;
  kicker: string;
  title: string;
  summary: string;
  capabilities: string[];
}

export interface MethodologyStepItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface TechStackCategory {
  id:
    | "analytics"
    | "crm"
    | "advertising"
    | "ecommerce"
    | "ai"
    | "infrastructure";
  category: string;
  role: string;
  tools: string[];
}

export interface ExpansionPillar {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface CaseExperienceItem {
  id: string;
  slug: string;
  area: "Ecommerce & Mercado Libre" | "Equipos & Conversión" | "Adquisición & Expansión";
  tag: string;
  title: string;
  context: string;
  intervention: string;
  evidenceNote: string;
  verifiedHighlight: string;
}

export interface SocialValidationItem {
  id: string;
  badge: string;
  profileType: string;
  focusArea: string;
  summary: string;
  statusLabel: string;
  isPlaceholder?: boolean;
  linkedinUrl?: string;
}

export interface EngagementModel {
  id: string;
  name: string;
  kicker: string;
  audience: string;
  description: string;
  highlighted?: boolean;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: "Ronan Lavorato",
  tagline: "Revenue Growth & Commercial Strategy",
  legalName: "Ronan Lavorato",
  defaultTitle: "Ronan Lavorato | Revenue Growth & Commercial Strategy",
  titleTemplate: "%s | Ronan Lavorato",
  defaultDescription:
    "Dirección comercial y Revenue Growth para empresas en operación (+USD 100K). Adquisición, conversión, retención, recompra, ecommerce omnicanal y expansión de mercados.",
  keywords: [
    "Ronan Lavorato",
    "Revenue Growth",
    "Commercial Strategy",
    "Dirección Comercial",
    "Estrategia Comercial B2B",
    "Optimización de Conversión",
    "Retención y LTV",
    "Omnicanalidad y Ecommerce",
    "Mercado Libre",
    "Expansión de Mercados",
  ],
  locale: "es_AR",
  scopeLabel: "Operación internacional · +15 mercados",
  targetSegmentLabel: "Empresas en operación (USD 100K+)",
  sectorsLabel: "Ecommerce · Retail · EdTech · B2C & B2B",
  portraitImage: "/images/about-portrait.jpg",
  ogImage: "/images/about-portrait.jpg",
} as const;

export const NAVIGATION = {
  primaryLinks: [
    { label: "Inicio", href: "/" },
    { label: "Servicios", href: "/#servicios" },
    { label: "Casos", href: "/#casos" },
    { label: "Sobre Ronan", href: "/#sobre-ronan" },
  ] satisfies NavLinkItem[],
  pagesMenu: [
    { label: "Inicio (10 secciones)", href: "/" },
    { label: "Servicios y Metodología", href: "/features" },
    { label: "Modelos de Trabajo", href: "/pricing" },
    { label: "Casos y Análisis", href: "/blog" },
    { label: "Sobre Ronan Lavorato", href: "/about" },
    { label: "Evaluación Estratégica", href: "/contact" },
  ] satisfies NavLinkItem[],
  cta: {
    label: "Evaluar crecimiento",
    href: "/#evaluacion",
  },
} as const;

export const HERO_CONTENT = {
  kicker: "Ronan Lavorato | Revenue Growth & Commercial Strategy",
  headlinePrefix: "Dirección y ejecución comercial para",
  headlineItalic: "escalar",
  headlineSuffix: "tu facturación",
  subtitle:
    "Ayudo a empresas en operación (USD 100K+) a identificar oportunidades de crecimiento, optimizar su estructura comercial y escalar ingresos mediante adquisición, conversión, recompra y operaciones omnicanal.",
  primaryCta: {
    label: "Evaluar oportunidades de crecimiento",
    href: "/#evaluacion",
  },
  secondaryCta: {
    label: "Analizar mi operación comercial",
    href: "/#servicios",
  },
  backdropImage: "/images/hero-sky.jpg",
  backdropAlt: "Cielo despejado detrás de la propuesta comercial de Ronan Lavorato",
} as const;

export const METRICS_CONTENT = {
  kicker: "Indicadores de trayectoria",
  headlinePrefix: "Experiencia respaldada por",
  headlineItalic: "ejecución",
  headlineSuffix: "comercial verificable",
  subtitle:
    "Cifras reales construidas liderando aperturas de mercado, formación de fuerzas de ventas y operaciones directas en ecommerce, retail, EdTech y B2C.",
  sectorPills: [
    "Ecommerce & D2C",
    "Mercado Libre & Marketplaces",
    "Retail & Omnicanalidad",
    "EdTech",
    "Operaciones B2C & B2B",
  ],
  stats: [
    {
      id: "international-markets",
      value: 15,
      prefix: "+",
      label: "Mercados internacionales",
      context:
        "Experiencia directa en apertura, adaptación comercial y desarrollo de operaciones en más de 15 mercados.",
    },
    {
      id: "direct-revenue",
      value: 400,
      prefix: "+USD ",
      suffix: "K",
      label: "Facturación directa generada",
      context:
        "Ingresos generados directamente en gestión y cierres comerciales propios (sin mezclar facturación administrada de clientes).",
    },
    {
      id: "trained-closers",
      value: 1000,
      prefix: "+",
      label: "Vendedores y closers capacitados",
      context:
        "Profesionales entrenados en procesos de venta consultiva, calificación, manejo de objeciones y cierre.",
    },
    {
      id: "coaching-sessions",
      value: 2000,
      prefix: "+",
      label: "Sesiones de coaching comercial",
      context:
        "Auditorías operativas de ventas, seguimiento de indicadores y acompañamiento directo de performance.",
    },
  ] satisfies StatMetric[],
} as const;

export const PROBLEMS_CONTENT = {
  kicker: "Problemas empresariales",
  headlinePrefix: "Fricciones que frenan la",
  headlineItalic: "facturación",
  headlineSuffix: "y erosionan el margen",
  subtitle:
    "Incluso empresas con tracción comercial y producto validado pierden rentabilidad cuando su operación crece sin arquitectura comercial unificada.",
  backdropImage: "/images/hero-sky.jpg",
  backdropAlt: "Fondo atmosférico de la sección de problemas comerciales",
  cta: {
    label: "Analizar mi operación comercial",
    href: "/#evaluacion",
  },
  items: [
    {
      id: "stagnant-revenue",
      title: "Estancamiento de facturación",
      description:
        "Ventas amesetadas sin previsibilidad mensual ni palancas claras para abrir nuevos tramos de ingresos rentables.",
      icon: "trendingDown",
    },
    {
      id: "low-conversion",
      title: "Baja conversión en el embudo",
      description:
        "Inversión en captación que genera consultas u oportunidades, pero se diluye por falta de proceso comercial, velocidad de respuesta o seguimiento.",
      icon: "filter",
    },
    {
      id: "disconnected-channels",
      title: "Canales desconectados",
      description:
        "Ecommerce propio, Mercado Libre, puntos físicos y equipo de ventas operando en silos sin estrategia coordinada de precios, stock ni cliente.",
      icon: "unlink",
    },
    {
      id: "lack-of-repurchase",
      title: "Falta de recompra y bajo LTV",
      description:
        "Dependencia constante de adquirir clientes nuevos porque no existen ciclos activos de retención, fidelización ni aumento de frecuencia.",
      icon: "repeat",
    },
    {
      id: "commercial-inefficiency",
      title: "Ineficiencia comercial y de CAC",
      description:
        "Costos de adquisición crecientes, descuentos desordenados y decisiones tomadas sin visibilidad real sobre rentabilidad por canal.",
      icon: "gauge",
    },
    {
      id: "team-scaling",
      title: "Dificultades para escalar equipos",
      description:
        "Resultados atados al fundador o a vendedores aislados, sin procesos estandarizados, KPIs claros ni estructura de liderazgo.",
      icon: "users",
    },
  ] satisfies ProblemItem[],
} as const;

export const SERVICES_CONTENT = {
  kicker: "Áreas de intervención",
  headlinePrefix: "Cinco palancas integradas de",
  headlineItalic: "Revenue Growth",
  headlineSuffix: "y dirección comercial",
  subtitle:
    "Intervención ejecutiva sobre todo el ciclo de ingresos: desde la generación de demanda cualificada hasta la conversión, la recompra y la expansión de mercados.",
  cta: {
    label: "Solicitar una evaluación estratégica",
    href: "/#evaluacion",
  },
  items: [
    {
      id: "acquisition",
      number: "01",
      kicker: "01 · Adquisición",
      title: "Revenue Growth & Acquisition",
      summary: "Adquisición rentable y crecimiento de demanda.",
      capabilities: [
        "Estrategia de adquisición B2B y B2C.",
        "Performance y canales pagos.",
        "Optimización del CAC.",
      ],
    },
    {
      id: "conversion",
      number: "02",
      kicker: "02 · Conversión",
      title: "Conversion & Sales Performance",
      summary: "Optimización del embudo y rendimiento comercial.",
      capabilities: [
        "Auditoría de funnels y puntos de fuga.",
        "Procesos comerciales y CRM.",
        "Conversión y productividad de equipos.",
      ],
    },
    {
      id: "retention",
      number: "03",
      kicker: "03 · Retención y LTV",
      title: "Retention, Loyalty & Repurchase",
      summary:
        "Sistemas para aumentar recompra, frecuencia y valor del cliente.",
      capabilities: [
        "Estrategias de retención y fidelización.",
        "Automatización de recompra.",
        "Segmentación, LTV y cross-selling.",
      ],
    },
    {
      id: "omnichannel",
      number: "04",
      kicker: "04 · Omnicanalidad",
      title: "Omnichannel & Ecommerce",
      summary: "Integración de canales y crecimiento del comercio digital.",
      capabilities: [
        "Ecommerce propio y marketplaces.",
        "Integración online y offline.",
        "Optimización del checkout.",
      ],
    },
    {
      id: "expansion",
      number: "05",
      kicker: "05 · Estrategia y Expansión",
      title: "Commercial Strategy & Market Expansion",
      summary: "Estructuración comercial y expansión de mercados.",
      capabilities: [
        "Apertura de nuevos mercados.",
        "Diseño de estructuras comerciales.",
        "Dirección y desarrollo de equipos.",
      ],
    },
  ] satisfies ServiceAreaItem[],
} as const;

export const METHODOLOGY_CONTENT = {
  kicker: "Metodología y herramientas",
  headlinePrefix: "Del diagnóstico comercial a la",
  headlineItalic: "implementación",
  headlineSuffix: "orientada a resultados",
  subtitle:
    "No entrego diagnósticos teóricos desconectados de la realidad operativa. Trabajo sobre datos, procesos, canales y equipos para instalar capacidad real de ejecución.",
  steps: [
    {
      id: "diagnosis",
      number: "01.",
      title: "Diagnóstico comercial",
      description:
        "Relevamiento de facturación, márgenes, embudo de conversión, costos de adquisición, tasa de recompra, canales activos y desempeño del equipo.",
      deliverable: "Mapa claro de cuellos de botella y pérdidas de margen.",
    },
    {
      id: "opportunities",
      number: "02.",
      title: "Identificación de oportunidades",
      description:
        "Priorización de palancas de impacto rápido y estructural según retorno esperado, recursos disponibles y madurez operativa de la empresa.",
      deliverable: "Hoja de ruta ejecutiva con objetivos e indicadores.",
    },
    {
      id: "implementation",
      number: "03.",
      title: "Implementación operativa",
      description:
        "Ejecución coordinada sobre adquisición, CRM, procesos de venta, ciclos de retención, ecommerce/marketplaces y entrenamiento de equipos.",
      deliverable: "Procesos, canales y tableros funcionando en operación.",
    },
    {
      id: "optimization",
      number: "04.",
      title: "Optimización continua",
      description:
        "Seguimiento periódico de conversión, CAC, LTV y facturación por canal para corregir desvíos, sostener rentabilidad y escalar con control.",
      deliverable: "Operación previsible y escalable para dirección.",
    },
  ] satisfies MethodologyStepItem[],
  techStack: {
    kicker: "Capacidad técnica aplicada al negocio",
    title: "Tecnologías e infraestructura para analizar, automatizar y escalar",
    subtitle:
      "Herramientas que utilizo para integrar datos, acelerar implementaciones y profesionalizar la gestión comercial — al servicio de la facturación, no como fin en sí mismo.",
    categories: [
      {
        id: "analytics",
        category: "Analytics & BI",
        role: "Modelado de embudos, cohortes, tableros ejecutivos y rentabilidad.",
        tools: ["Google Sheets", "Looker Studio", "Análisis de datos comerciales"],
      },
      {
        id: "crm",
        category: "CRM & Commercial Operations",
        role: "Trazabilidad de pipeline, seguimiento de vendedores y procesos.",
        tools: ["Odoo", "Sistemas CRM", "Gestión de operaciones comerciales"],
      },
      {
        id: "advertising",
        category: "Advertising & Acquisition",
        role: "Captación de demanda cualificada y control de CAC / ROAS.",
        tools: ["Meta Ads", "Google Ads"],
      },
      {
        id: "ecommerce",
        category: "Ecommerce & Marketplaces",
        role: "Operación transaccional, catálogo, conversión y reputación.",
        tools: ["Mercado Libre", "Plataformas Ecommerce"],
      },
      {
        id: "ai",
        category: "AI & Automation",
        role: "Automatización de flujos, análisis comercial y productividad.",
        tools: ["Gemini", "Claude", "ChatGPT", "Automatización de procesos"],
      },
      {
        id: "infrastructure",
        category: "Development & Infrastructure",
        role: "Desarrollo de activos comerciales rápidos, integraciones y datos.",
        tools: ["Next.js", "React", "Vercel", "Supabase", "Railway"],
      },
    ] satisfies TechStackCategory[],
  },
} as const;

export const EXPANSION_CONTENT = {
  kicker: "Expansión internacional",
  headlinePrefix: "Experiencia abriendo y gestionando",
  headlineItalic: "+15 mercados",
  headlineSuffix: "internacionales",
  subtitle:
    "Escalar fuera del mercado local exige adaptar propuesta comercial, canales de adquisición, medios de cobro, precios y ejecución de equipos a la realidad de cada plaza.",
  backdropImage: "/images/pricing-meadow.jpg",
  backdropAlt: "Horizonte despejado representando alcance comercial internacional",
  mapCard: {
    badge: "Alcance operativo internacional",
    statValue: "+15",
    statLabel: "mercados internacionales operados",
    corridorsLabel: "América Latina, Norteamérica y Europa",
    regions: [
      { name: "LATAM", detail: "Desarrollo comercial, ecommerce y equipos." },
      { name: "Norteamérica", detail: "Adquisición, ventas y marketplaces." },
      {
        name: "Europa",
        detail: "Operaciones remotas B2B, EdTech y negocios digitales.",
      },
    ],
  },
  pillars: [
    {
      id: "market-entry",
      number: "01",
      title: "Apertura y validación comercial",
      description:
        "Análisis de demanda, estructura competitiva, adecuación de precios, unit economics y selección de canales de entrada con riesgo controlado.",
    },
    {
      id: "local-ops",
      number: "02",
      title: "Despliegue de canales y equipos",
      description:
        "Puesta en marcha de adquisición local, ecommerce o marketplaces regionales y formación de equipos comerciales adaptados a la idiosincrasia de compra.",
    },
    {
      id: "regional-governance",
      number: "03",
      title: "Gestión multi-mercado y KPIs",
      description:
        "Consolidación de indicadores de conversión, CAC, LTV y rentabilidad por país para dirigir el crecimiento desde una visión ejecutiva unificada.",
    },
  ] satisfies ExpansionPillar[],
  cta: {
    label: "Evaluar oportunidades de crecimiento",
    href: "/#evaluacion",
  },
} as const;

export const CASES_CONTENT = {
  kicker: "Casos y experiencia aplicada",
  headlinePrefix: "Áreas de ejecución y",
  headlineItalic: "resultados",
  headlineSuffix: "en operaciones reales",
  subtitle:
    "Frentes comerciales intervenidos en ecommerce, Mercado Libre, adquisición, formación de closers y expansión regional. Estructura preparada para detallar indicadores auditables de cada proyecto.",
  filterAllLabel: "Todos los frentes",
  items: [
    {
      id: "case-meli-ecommerce",
      slug: "optimizacion-omnicanal-ecommerce-y-mercado-libre",
      area: "Ecommerce & Mercado Libre",
      tag: "Omnicanalidad · Ecommerce & Mercado Libre",
      title: "Profesionalización comercial en Ecommerce y Mercado Libre",
      context:
        "Operaciones de retail y venta online con catálogo activo pero márgenes presionados, desconexión de stock/precios y baja conversión por publicación.",
      intervention:
        "Ordenamiento de arquitectura de catálogo, estrategia de precios y margen, mejora de conversión en fichas, integración con tienda propia y pauta de adquisición.",
      evidenceNote: "Experiencia aplicada en Retail y Ecommerce · Espacio listo para métricas específicas de cliente",
      verifiedHighlight: "Estrategia comercial multicanal y optimización de conversión",
    },
    {
      id: "case-sales-teams",
      slug: "desarrollo-y-performance-de-equipos-comerciales",
      area: "Equipos & Conversión",
      tag: "Ventas Consultivas · Inside Sales & Closers",
      title: "Estructuración de procesos y entrenamiento de equipos de cierre",
      context:
        "Empresas con alto volumen de leads en EdTech y B2C/B2B donde la tasa de cierre dependía de vendedores individuales sin proceso estandarizado.",
      intervention:
        "Diseño de playbooks comerciales, auditoría de embudo en CRM, entrenamiento intensivo en objeciones/cierre y sesiones continuas de coaching por indicadores.",
      evidenceNote: "Respaldado por trayectoria directa verificable",
      verifiedHighlight: "+1.000 vendedores y closers capacitados · +2.000 sesiones de coaching",
    },
    {
      id: "case-acquisition-expansion",
      slug: "adquisicion-rentable-recompra-y-apertura-de-mercados",
      area: "Adquisición & Expansión",
      tag: "Revenue Growth · Adquisición, LTV y Mercados",
      title: "Escalamiento de adquisición, ciclos de recompra y apertura regional",
      context:
        "Operaciones buscando superar mesetas de facturación, diversificar mercados y aumentar el valor de vida del cliente (LTV) sin disparar el CAC.",
      intervention:
        "Integración de campañas de captación (Meta/Google Ads), flujos de retención y reactivación de cartera, y despliegue comercial en nuevos países.",
      evidenceNote: "Respaldado por trayectoria directa verificable",
      verifiedHighlight: "+15 mercados internacionales · +USD 400K en facturación directa generada",
    },
  ] satisfies CaseExperienceItem[],
} as const;

export const SOCIAL_PROOF_CONTENT = {
  kicker: "Proof social y validación",
  headlinePrefix: "Recomendaciones de LinkedIn y",
  headlineItalic: "respaldo",
  headlineSuffix: "profesional",
  subtitle:
    "Componentes preparados para integrar recomendaciones reales verificables en LinkedIn de directivos, clientes y equipos liderados — sin testimonios ficticios.",
  items: [
    {
      id: "sp-ceo",
      badge: "LinkedIn · Dirección General",
      profileType: "Founders & CEOs (Empresas USD 100K+)",
      focusArea: "Estrategia Comercial & Escalamiento de Facturación",
      summary:
        "Espacio reservado para recomendación verificable en LinkedIn sobre diagnóstico de negocio, ordenamiento comercial y crecimiento de ingresos.",
      statusLabel: "Validación verificable · Pendiente de vinculación directa",
      isPlaceholder: true,
    },
    {
      id: "sp-commercial",
      badge: "LinkedIn · Operaciones Comerciales",
      profileType: "Directores Comerciales & Líderes de Ventas",
      focusArea: "Conversión, CRM & Performance de Equipos",
      summary:
        "Espacio reservado para testimonio real sobre estructuración de embudos, mejora de tasa de cierre y formación de equipos (+1.000 vendedores capacitados).",
      statusLabel: "Validación verificable · Pendiente de vinculación directa",
      isPlaceholder: true,
    },
    {
      id: "sp-ecommerce",
      badge: "LinkedIn · Ecommerce & Retail",
      profileType: "Gerentes de Ecommerce & Omnicanalidad",
      focusArea: "Mercado Libre, Tienda Propia & Retención (LTV)",
      summary:
        "Espacio reservado para validación profesional sobre integración de canales online/offline, rentabilidad de catálogo y ciclos de recompra.",
      statusLabel: "Validación verificable · Pendiente de vinculación directa",
      isPlaceholder: true,
    },
    {
      id: "sp-expansion",
      badge: "LinkedIn · Expansión Regional",
      profileType: "COOs & Directores de Operaciones",
      focusArea: "Apertura de Mercados Internacionales (+15 países)",
      summary:
        "Espacio reservado para referencia directa sobre apertura comercial, adaptación de procesos y escalabilidad operativa en nuevos mercados.",
      statusLabel: "Validación verificable · Pendiente de vinculación directa",
      isPlaceholder: true,
    },
  ] satisfies SocialValidationItem[],
} as const;

export const ABOUT_RONAN_CONTENT = {
  kicker: "Sobre Ronan Lavorato",
  headlinePrefix: "Estrategia comercial, datos, tecnología y",
  headlineItalic: "ejecución",
  headlineSuffix: "directa",
  portraitImage: "/images/about-portrait.jpg",
  portraitAlt:
    "Ronan Lavorato — Revenue Growth & Commercial Strategy",
  leadParagraph:
    "Soy especialista en Dirección Comercial y Revenue Growth. Trabajo junto a founders, CEOs y directores comerciales de empresas en operación para destrabar cuellos de botella, profesionalizar su estructura de ventas y escalar su facturación con rentabilidad.",
  secondParagraph:
    "A diferencia de una agencia enfocada únicamente en pauta o de una consultoría tradicional que entrega presentaciones sin involucrarse en el terreno, intervengo sobre el sistema comercial completo: adquisición, conversión, retención, omnicanalidad y liderazgo de equipos en más de 15 mercados.",
  pillars: [
    {
      number: "01.",
      title: "Dirección comercial orientada a P&L",
      description:
        "Cada decisión sobre canales, precios, pauta o equipo se evalúa por su impacto real en facturación neta, margen de contribución, CAC y LTV.",
    },
    {
      number: "02.",
      title: "Psicología del consumidor aplicada",
      description:
        "Comprensión profunda de los disparadores de decisión, objeciones y hábitos de recompra para elevar la conversión tanto en venta asistida como en ecommerce.",
    },
    {
      number: "03.",
      title: "Datos, tecnología e IA para ejecutar",
      description:
        "Uso práctico de BI, CRM, automatizaciones e inteligencia artificial para dar visibilidad en tiempo real a dirección y velocidad operativa a los equipos.",
    },
    {
      number: "04.",
      title: "Capacidad comprobada formando equipos",
      description:
        "Más de 1.000 vendedores y closers capacitados y más de 2.000 sesiones de coaching comercial aplicadas a resultados concretos de cierre.",
    },
  ],
} as const;

export const FINAL_CTA_CONTENT = {
  kicker: "Evaluación estratégica B2B",
  headlinePrefix: "Evaluá las oportunidades de",
  headlineItalic: "crecimiento",
  headlineSuffix: "de tu operación comercial",
  subtitle:
    "Orientado a empresas en marcha (referencia de facturación USD 100.000+ anual o en escalamiento activo) que buscan aumentar facturación, mejorar rentabilidad comercial y ordenar su estructura para escalar.",
  backdropImage: "/images/pricing-meadow.jpg",
  backdropAlt: "Paisaje despejado en el cierre estratégico de evaluación comercial",
  qualificationBullets: [
    "Diagnóstico inicial sobre adquisición, conversión, recompra y canales actuales.",
    "Identificación de principales fugas de margen y cuellos de botella operativos.",
    "Definición clara de viabilidad, prioridades y modelo de intervención.",
  ],
} as const;

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "diagnostic",
    name: "Auditoría & Hoja de Ruta de Revenue",
    kicker: "Diagnóstico Ejecutivo",
    audience: "Empresas que necesitan claridad inmediata sobre fugas comerciales y prioridades.",
    description:
      "Evaluación integral del embudo, canales, métricas de adquisición, conversión, recompra y estructura del equipo comercial.",
    deliverables: [
      "Auditoría de adquisición, CAC, conversión y LTV",
      "Revisión de CRM, procesos de cierre y canales (Ecommerce / MeLi / B2B)",
      "Mapa priorizado de oportunidades de facturación y margen",
      "Plan de acción ejecutivo con KPIs y quick wins",
    ],
    ctaLabel: "Solicitar una evaluación estratégica",
    ctaHref: "/contact?plan=diagnostic",
  },
  {
    id: "growth-direction",
    name: "Dirección Comercial & Revenue Growth",
    kicker: "Intervención Integral",
    audience: "Empresas en operación (USD 100K+) listas para escalar ingresos y profesionalizar equipos.",
    description:
      "Acompañamiento ejecutivo e implementación directa sobre adquisición, conversión, retención, omnicanalidad y liderazgo comercial.",
    highlighted: true,
    deliverables: [
      "Diseño y ejecución de estrategia de adquisición y conversión",
      "Implementación de sistemas de retención, fidelización y recompra",
      "Coordinación omnicanal (Ecommerce, Mercado Libre, Retail, Inside Sales)",
      "Entrenamiento de vendedores/closers y tableros de KPIs en vivo",
    ],
    ctaLabel: "Evaluar oportunidades de crecimiento",
    ctaHref: "/contact?plan=growth-direction",
  },
  {
    id: "market-expansion",
    name: "Estructuración & Expansión de Mercados",
    kicker: "Escala Regional",
    audience: "Compañías consolidadas que proyectan abrir nuevas plazas o escalar unidades comerciales.",
    description:
      "Desarrollo de arquitectura comercial replicable, apertura de nuevos países y formación de líderes comerciales.",
    deliverables: [
      "Validación comercial y estrategia de entrada a nuevos mercados",
      "Estructuración de operaciones, procesos y playbooks comerciales",
      "Desarrollo de mandos medios, closers y cultura de performance",
      "Gobierno unificado de métricas e infraestructura comercial",
    ],
    ctaLabel: "Analizar mi operación comercial",
    ctaHref: "/contact?plan=market-expansion",
  },
];

export const PRICING_CONTENT = {
  kicker: "Modelos de intervención",
  headlinePrefix: "Formatos de trabajo adaptados a tu",
  headlineItalic: "operación",
  subtitle:
    "El alcance se define tras una evaluación estratégica según la madurez operativa, canales activos y objetivos de facturación de cada empresa.",
  backdropImage: "/images/pricing-meadow.jpg",
  backdropAlt: "Modelos de trabajo de Ronan Lavorato",
  annualDiscountPercent: 20,
  plans: [
    {
      id: "starter",
      name: ENGAGEMENT_MODELS[0].name,
      monthlyPrice: 100,
      description: ENGAGEMENT_MODELS[0].description,
      features: ENGAGEMENT_MODELS[0].deliverables,
      ctaLabel: ENGAGEMENT_MODELS[0].ctaLabel,
      ctaHref: ENGAGEMENT_MODELS[0].ctaHref,
    },
    {
      id: "growth",
      name: ENGAGEMENT_MODELS[1].name,
      monthlyPrice: 250,
      description: ENGAGEMENT_MODELS[1].description,
      highlighted: true,
      features: ENGAGEMENT_MODELS[1].deliverables,
      ctaLabel: ENGAGEMENT_MODELS[1].ctaLabel,
      ctaHref: ENGAGEMENT_MODELS[1].ctaHref,
    },
    {
      id: "scale",
      name: ENGAGEMENT_MODELS[2].name,
      monthlyPrice: 400,
      description: ENGAGEMENT_MODELS[2].description,
      features: ENGAGEMENT_MODELS[2].deliverables,
      ctaLabel: ENGAGEMENT_MODELS[2].ctaLabel,
      ctaHref: ENGAGEMENT_MODELS[2].ctaHref,
    },
  ],
} as const;

export const PRICING_FAQS: FaqItem[] = [
  {
    question: "¿Con qué perfil de empresas trabajás?",
    answer:
      "Trabajo principalmente con founders, CEOs, COOs y directores comerciales de empresas con operación en marcha (referencia de facturación desde USD 100.000) en ecommerce, retail, EdTech, B2C y operaciones B2B que buscan escalar ingresos y rentabilidad.",
  },
  {
    question: "¿En qué se diferencia tu intervención de una agencia de marketing o consultor tradicional?",
    answer:
      "Una agencia suele limitarse a gestionar pauta o tráfico sin intervenir en qué ocurre con los leads, el cierre, el margen o la recompra. Un consultor tradicional entrega diagnósticos estáticos. Mi trabajo integra estrategia comercial, datos, tecnología, psicología del consumidor e implementación directa con el equipo.",
  },
  {
    question: "¿Cómo funciona la primera evaluación estratégica?",
    answer:
      "A partir de la información enviada en el formulario de calificación, reviso el contexto de facturación, canales activos y desafío principal para tener una conversación ejecutiva enfocada en detectar cuellos de botella y evaluar si existe potencial real de impacto.",
  },
  {
    question: "¿Intervenís tanto en canales digitales (Ecommerce / Mercado Libre) como en equipos comerciales?",
    answer:
      "Sí. Uno de los mayores diferenciales es conectar la captación digital, el ecommerce y Mercado Libre con los procesos de venta asistida, CRM, closers y estrategias de retención/LTV bajo una misma dirección comercial.",
  },
];

export const FOOTER_CONTENT = {
  newsletterTitle: "Recibí análisis ejecutivos sobre Revenue Growth y estrategia comercial",
  newsletterPlaceholder: "Tu email corporativo",
  newsletterButton: "Suscribirme",
  columns: [
    {
      heading: "Áreas de Intervención",
      links: [
        { label: "Revenue Growth & Acquisition", href: "/#servicios" },
        { label: "Conversion & Sales Performance", href: "/#servicios" },
        { label: "Retention, Loyalty & Repurchase", href: "/#servicios" },
        { label: "Omnichannel & Ecommerce", href: "/#servicios" },
        { label: "Market Expansion", href: "/#expansion" },
      ],
    },
    {
      heading: "Navegación",
      links: [
        { label: "Indicadores", href: "/#metricas" },
        { label: "Metodología y Stack", href: "/#metodologia" },
        { label: "Casos y Experiencia", href: "/#casos" },
        { label: "Sobre Ronan Lavorato", href: "/#sobre-ronan" },
        { label: "Modelos de Trabajo", href: "/pricing" },
      ],
    },
    {
      heading: "Acción Comercial",
      links: [
        { label: "Evaluar oportunidades de crecimiento", href: "/#evaluacion" },
        { label: "Solicitar evaluación estratégica", href: "/contact" },
        { label: "Perspectiva y Casos", href: "/blog" },
        { label: "Trayectoria completa", href: "/about" },
      ],
    },
  ],
} as const;
