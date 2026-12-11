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

export interface CaseKpiStat {
  value: string;
  label: string;
  brand?: "mercadolibre";
}

export interface ProblemItem {
  id: string;
  company: string;
  sector: string;
  visualType: "lqmtm" | "kodland" | "rts" | "algonova";
  featured?: boolean;
  bentoPrimary?: boolean;
  reachBadge?: string;
  expertiseLabel?: string;
  image: string;
  backdropPhoto?: string;
  secondaryImage?: string;
  imageAlt: string;
  metrics: string[];
  description: string;
  kpis?: CaseKpiStat[];
  headline?: string;
  paragraphs?: string[];
  pillarsLine?: string;
  stackTags?: string[];
}

export interface ServiceAreaItem {
  id: string;
  number: string;
  kicker: string;
  title: string;
  shortSubtitle: string;
  mobileLine1: string;
  mobileLine2: string;
  icon: "users" | "chart" | "heart" | "cart" | "compass";
  summary: string;
  diagnosticFocus: string;
  capabilities: string[];
}

export interface EditorialRealityBlock {
  kicker: string;
  title: string;
  body: string;
  highlight: string;
  closing: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface DiagnosticPhaseItem {
  number: string;
  title: string;
  description: string;
  outcome: string;
}

export interface TechStackCategory {
  id:
    | "analytics"
    | "ecommerce"
    | "advertising"
    | "retention"
    | "funnel"
    | "mindset";
  category: string;
  role: string;
  tools: string[];
  isChallengeCard?: boolean;
}

export interface ExpansionPillar {
  id: string;
  number: string;
  title: string;
  description: string;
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
  brandName: "Growth Sepia",
  founderName: "Ronan Lavorato",
  tagline: "Revenue Growth & Commercial Strategy",
  legalName: "Growth Sepia · Ronan Lavorato",
  defaultTitle: "Growth Sepia | Ronan Lavorato — Revenue Growth & Commercial Strategy",
  titleTemplate: "%s | Growth Sepia",
  defaultDescription:
    "Growth Sepia ayuda a empresas en operación a identificar oportunidades de crecimiento, entender sus limitaciones y desarrollar estrategias comerciales que mejoren facturación, rentabilidad y capacidad de ejecución.",
  keywords: [
    "Growth Sepia",
    "Ronan Lavorato",
    "Revenue Growth",
    "Commercial Strategy",
    "Estrategia Comercial",
    "Dirección Comercial",
    "Rentabilidad Comercial",
    "Optimización de Conversión",
    "Retención y LTV",
    "Omnicanalidad y Ecommerce",
    "Mercado Libre",
    "Evaluación Estratégica",
  ],
  locale: "es_AR",
  scopeLabel: "Experiencia internacional · +15 mercados",
  targetSegmentLabel: "Empresas en operación (USD 100K+)",
  sectorsLabel: "Ecommerce · Retail · EdTech · B2C & B2B",
  portraitImage: "/images/about-portrait.jpg",
  ogImage: "/images/about-portrait.jpg",
} as const;

export const NAVIGATION = {
  primaryLinks: [
    { label: "Resultados", href: "/#resultados" },
    { label: "Áreas", href: "/#areas" },
    { label: "Metodología", href: "/#metodologia" },
    { label: "Sobre mí", href: "/#sobre-mi" },
  ] satisfies NavLinkItem[],
  pagesMenu: [
    { label: "Inicio", href: "/" },
    { label: "Resultados y Casos", href: "/#resultados" },
    { label: "Áreas y Metodología", href: "/features" },
    { label: "Modelos de Trabajo", href: "/pricing" },
    { label: "Análisis y Perspectiva", href: "/blog" },
    { label: "Sobre Ronan Lavorato", href: "/about" },
    { label: "Evaluación Estratégica", href: "/contact" },
  ] satisfies NavLinkItem[],
  cta: {
    label: "Evaluación estratégica",
    href: "/#evaluacion",
  },
} as const;

export const HERO_CONTENT = {
  kicker: "GROWTH SEPIA · REVENUE GROWTH & COMMERCIAL STRATEGY",
  headlinePrefix: "Identificamos qué frena a tu empresa y construimos la",
  headlineItalic: "estrategia",
  headlineSuffix: "para crecer con rentabilidad.",
  subtitle:
    "Ayudamos a dueños, founders y directores de empresas en operación a detectar oportunidades reales de crecimiento, resolver sus cuellos de botella —comerciales, estratégicos u operativos— y fortalecer su capacidad de ejecución.",
  primaryCta: {
    label: "Solicitar evaluación estratégica",
    href: "/#evaluacion",
  },
  secondaryCta: {
    label: "Ver resultados reales",
    href: "/#resultados",
  },
  microcopy:
    "Diagnóstico riguroso sin recetas prearmadas · Para empresas en marcha (referencia USD 100K+).",
  backdropImage: "/images/hero-sky.jpg",
  backdropAlt: "Cielo despejado detrás de la propuesta estratégica de Growth Sepia",
} as const;

export const METRICS_CONTENT = {
  kicker: "RESULTADOS VERIFICABLES",
  headlinePrefix: "El crecimiento se demuestra en la",
  headlineItalic: "operación,",
  headlineSuffix: "no en una presentación.",
  subtitle:
    "Indicadores y casos reales liderando estrategia comercial, expansión de canales, formación de equipos y mejora de rentabilidad en distintos mercados.",
  closingNote:
    "Resultados construidos interviniendo estrategia, canales, procesos y decisiones en operaciones reales.",
  sectorPills: [
    "Retail & Omnicanalidad",
    "Ecommerce & Mercado Libre",
    "EdTech Internacional",
    "Operaciones B2C & B2B",
  ],
  stats: [
    {
      id: "international-markets",
      value: 15,
      prefix: "+",
      label: "Mercados internacionales",
      context:
        "Operaciones comerciales abiertas, adaptadas y gestionadas en América Latina, Norteamérica y Europa.",
    },
    {
      id: "direct-revenue",
      value: 3,
      prefix: "+USD ",
      suffix: "M",
      label: "En facturación generada",
      context:
        "Ingresos impulsados mediante estrategia comercial, adquisición, conversión, retención y nuevos canales.",
    },
    {
      id: "trained-closers",
      value: 1000,
      prefix: "+",
      label: "Vendedores y líderes formados",
      context:
        "Equipos desarrollados en procesos comerciales, criterio de negociación y efectividad de cierre.",
    },
    {
      id: "coaching-sessions",
      value: 2000,
      prefix: "+",
      label: "Sesiones de coaching comercial",
      context:
        "Auditoría directa de ejecución, mejora de conversión y seguimiento por indicadores de negocio.",
    },
  ] satisfies StatMetric[],
} as const;

export const PROBLEMS_CONTENT = {
  kicker: "CASOS EN OPERACIONES REALES",
  headlinePrefix: "Intervenciones concretas con impacto en",
  headlineItalic: "facturación",
  headlineSuffix: "y estructura.",
  subtitle:
    "Cada empresa presentaba una restricción distinta: apertura de canales, estructura de equipos, expansión internacional o eficiencia de retención.",
  backdropImage: "/images/hero-sky.jpg",
  backdropAlt: "Fondo atmosférico de la sección de resultados y casos reales",
  cta: {
    label: "Evaluar el potencial de mi empresa",
    href: "/#evaluacion",
  },
  items: [
    {
      id: "lqmtm",
      company: "Lo Que Mastica Tu Mascota",
      sector: "Retail · Ecommerce · Omnicanalidad · +17 sucursales",
      visualType: "lqmtm",
      featured: true,
      image: "/images/cases/lqmtm-logo.png",
      backdropPhoto: "/images/cases/lqmtm-warehouse.jpg",
      imageAlt:
        "Centro logístico con pallets de alimento balanceado — Lo Que Mastica Tu Mascota",
      metrics: [
        "700Mill a 1000Mill en 3 meses",
        "$0 → $50M Mercado Libre",
      ],
      description:
        "Crecimiento de facturación, apertura de Mercado Libre e integración omnicanal de +17 sucursales.",
      kpis: [
        {
          value: "700Mill a 1000Mill",
          label: "De facturación alcanzada en 3 meses",
        },
        {
          value: "$0 → $50M",
          label: "Mercado Libre desarrollado desde cero en 40 días",
          brand: "mercadolibre",
        },
        {
          value: "+17",
          label: "Sucursales integradas bajo una estrategia omnicanal",
        },
        {
          value: "360°",
          label: "Sistema conectado de adquisición, conversión y recompra",
        },
      ],
      headline: "De un negocio local a un ecosistema comercial omnicanal.",
      paragraphs: [
        "Expansión comercial hacia AMBA integrando tiendas físicas, precios, stock, pauta digital y apertura desde cero de Mercado Libre bajo una misma dirección.",
        "Diseño de un sistema de adquisición y reposición apoyado en datos de consumo para transformar compras aisladas en clientes recurrentes.",
      ],
      pillarsLine: "Estrategia · Canales · Adquisición · Recompra",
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
      sector: "EdTech Internacional · LATAM & España",
      visualType: "kodland",
      bentoPrimary: true,
      reachBadge: "Alcance: +10 mercados internacionales",
      expertiseLabel: "Gestión & Ejecución",
      image: "/images/cases/kodland.png",
      imageAlt: "Kodland — Dirección comercial y expansión en LATAM y España",
      metrics: [
        "+$45K USD mes 2",
        "+30 personas lideradas",
      ],
      description:
        "Desarrollo de equipos, liderazgo comercial y conversión en más de 10 países.",
      kpis: [
        {
          value: "+$45K USD",
          label: "Revenue mensual alcanzado en el segundo mes",
        },
        {
          value: "+30",
          label: "Personas lideradas en equipos comerciales",
        },
        {
          value: "+1.000",
          label: "Sesiones de coaching comercial ejecutadas",
        },
      ],
      headline: "Estructura comercial, formación de líderes y escala multimercado.",
      paragraphs: [
        "Desarrollo de equipos de ventas, reestructuración de onboarding y mejora de conversión operando en más de 10 mercados con seguimiento por CRM, objeciones y medios de pago locales.",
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
      sector: "EdTech · Expansión & Estructura B2B",
      visualType: "rts",
      image: "/images/cases/rts-logo.png",
      secondaryImage: "/images/cases/rts-hero.png",
      imageAlt: "Rocket Tech School — Expansión en 7 países y estructura B2B",
      metrics: [
        "Apertura en 7 países",
        "Estructura B2B & Core Team",
      ],
      description:
        "Apertura comercial en 7 países, reordenamiento de la estructura B2B y contratación directa del core team regional.",
    },
    {
      id: "algonova",
      company: "Algonova",
      sector: "EdTech · Retención, Rentabilidad & IA",
      visualType: "algonova",
      image: "/images/cases/algonova.webp",
      secondaryImage: "/images/cases/algonova-logo.svg",
      imageAlt: "Algonova — Duplicación de facturación en retención",
      metrics: [
        "2x facturación en retención",
        "Automatización, IA & KPIs",
      ],
      description:
        "Duplicación de la facturación del área de retención reestructurando indicadores, simplificando procesos e integrando automatización con IA.",
    },
  ] satisfies ProblemItem[],
} as const;

export const SERVICES_CONTENT = {
  kicker: "ÁREAS DE INTERVENCIÓN",
  headlineLine1: "Cinco frentes donde se define",
  headlineLine2: "el crecimiento real",
  subtitle:
    "Seleccioná cada área para explorar qué analizamos e intervenimos según lo que tu operación realmente necesite destrabar.",
  discoverLabel: "Solicitar evaluación estratégica",
  discoverHref: "/#evaluacion",
  expandMobileLabel: "Ver alcance de intervención",
  collapseMobileLabel: "Ocultar alcance",
  areaCtaLabel: "Evaluar esta área en mi empresa",
  mobileQuoteLine1: "No asumimos el problema de antemano.",
  mobileQuoteLine2: "Diagnosticamos dónde está el mayor retorno.",
  items: [
    {
      id: "acquisition",
      number: "01",
      kicker: "01 · Adquisición y Demanda",
      title: "Adquisición y posicionamiento",
      shortSubtitle: "Demanda calificada y captación rentable.",
      mobileLine1: "Adquisición y",
      mobileLine2: "posicionamiento",
      icon: "users",
      summary:
        "Alineamos posicionamiento comercial, propuesta de valor e inversión para atraer mejores oportunidades sin erosionar el margen.",
      diagnosticFocus:
        "Evaluamos costo de adquisición, calidad de demanda, segmentación y coherencia entre oferta, mercado y canales de captación.",
      capabilities: [
        "Posicionamiento comercial y estrategia de captación B2B / B2C.",
        "Eficiencia de inversión en canales pagos y generación de demanda.",
        "Control del costo de adquisición (CAC) frente al margen real.",
      ],
    },
    {
      id: "conversion",
      number: "02",
      kicker: "02 · Conversión y Precios",
      title: "Conversión y efectividad comercial",
      shortSubtitle: "Precios, propuesta y cierre de ventas.",
      mobileLine1: "Conversión y",
      mobileLine2: "ventas",
      icon: "chart",
      summary:
        "Optimizamos cómo cada oportunidad avanza hacia la venta revisando arquitectura de precios, proceso comercial y ejecución del equipo.",
      diagnosticFocus:
        "Detectamos fugas en el embudo, fricciones de precios o producto, tiempos de respuesta y desempeño real de cierre.",
      capabilities: [
        "Auditoría de embudo comercial, arquitectura de precios y propuesta.",
        "Ordenamiento de seguimiento, criterios de calificación y CRM.",
        "Entrenamiento, liderazgo y productividad de equipos de venta.",
      ],
    },
    {
      id: "retention",
      number: "03",
      kicker: "03 · Retención y Rentabilidad",
      title: "Retención, recompra y LTV",
      shortSubtitle: "Más valor y margen sobre cada cliente.",
      mobileLine1: "Retención y",
      mobileLine2: "rentabilidad",
      icon: "heart",
      summary:
        "Desarrollamos sistemas para aumentar frecuencia de compra, permanencia y rentabilidad neta a lo largo de todo el ciclo del cliente.",
      diagnosticFocus:
        "Analizamos recurrencia, pérdida de clientes, margen de contribución por cohorte y oportunidades de venta cruzada.",
      capabilities: [
        "Estrategias de fidelización, frecuencia y ciclos de reposición.",
        "Reactivación de cartera inactiva, cross-selling y mejora de LTV.",
        "Automatización inteligente del seguimiento postventa.",
      ],
    },
    {
      id: "omnichannel",
      number: "04",
      kicker: "04 · Canales y Omnicanalidad",
      title: "Canales, ecommerce y marketplaces",
      shortSubtitle: "Operación coordinada online y física.",
      mobileLine1: "Canales y",
      mobileLine2: "omnicanalidad",
      icon: "cart",
      summary:
        "Integramos ecommerce propio, Mercado Libre, venta asistida y puntos físicos para que los canales sumen rentabilidad en vez de competir.",
      diagnosticFocus:
        "Revisamos mezcla de catálogo, política de precios por canal, disponibilidad de inventario y experiencia de compra.",
      capabilities: [
        "Escalamiento rentable en ecommerce propio y Mercado Libre.",
        "Coordinación comercial entre tiendas físicas, venta directa y digital.",
        "Gobierno de catálogo, márgenes por canal y conversión en checkout.",
      ],
    },
    {
      id: "strategy-scale",
      number: "05",
      kicker: "05 · Estrategia, Equipos y Escala",
      title: "Dirección, estructura y expansión",
      shortSubtitle: "Organización lista para escalar mercados.",
      mobileLine1: "Dirección y",
      mobileLine2: "expansión",
      icon: "compass",
      summary:
        "Profesionalizamos la estructura comercial, desarrollamos líderes y preparamos la operación para crecer o abrir nuevos mercados con control.",
      diagnosticFocus:
        "Evaluamos diseño organizacional, dependencia de personas clave, indicadores de dirección y viabilidad de expansión.",
      capabilities: [
        "Diseño de estructura comercial, roles, responsables e indicadores.",
        "Profesionalización de operaciones en crecimiento y dirección de equipos.",
        "Validación y apertura ordenada de nuevos mercados nacionales o externos.",
      ],
    },
  ] satisfies ServiceAreaItem[],
} as const;

export const DIFFERENTIAL_CONTENT = {
  kicker: "MIRADA DIFERENCIAL",
  headlinePrefix:
    "Un negocio puede frenarse por su estrategia, sus números o las",
  headlineItalic: "decisiones",
  headlineSuffix: "que nadie está revisando.",
  subtitle:
    "No partimos de supuestos. Una limitación puede estar en precios, producto, posicionamiento o canales, y también en cómo se decide y ejecuta puertas adentro.",
  cards: {
    strategicLens: {
      kicker: "CUESTIONAMIENTO ESTRATÉGICO INTEGRAL",
      title:
        "Vender más volumen no resuelve un problema de modelo comercial, precios o margen.",
      body:
        "Antes de empujar más inversión o sumar herramientas, cuestionamos las variables reales del negocio: posicionamiento frente al mercado, propuesta de producto, estructura de precios, rentabilidad por canal y eficiencia del capital comercial.",
      highlight:
        "Diagnosticamos sin preconceptos dónde está la verdadera restricción y dónde está la mayor oportunidad.",
      closing:
        "A veces el salto está en capturar nueva demanda; otras, en corregir cómo se vende o cuánto margen queda.",
      ctaLabel: "Solicitar un diagnóstico objetivo",
      ctaHref: "/#evaluacion",
    } satisfies EditorialRealityBlock,
    humanLens: {
      kicker: "MIRADA TRANSVERSAL SOBRE PERSONAS Y DECISIONES",
      title:
        "Ninguna estrategia se sostiene si la estructura depende siempre de las mismas personas.",
      body:
        "La mirada sobre las personas no reemplaza al análisis comercial: lo vuelve ejecutable. Intervenimos cuando decisiones postergadas, responsabilidades difusas o estructuras que crecieron sin profesionalizarse frenan una estrategia válida.",
      highlight:
        "La tecnología y los procesos amplifican la capacidad de una empresa, pero también amplifican su desorden.",
      closing:
        "Ordenar roles, liderazgo y criterio de decisión permite crecer sin perder el control de la operación.",
      ctaLabel: "Revisar mi estructura comercial",
      ctaHref: "/#evaluacion",
    } satisfies EditorialRealityBlock,
  },
} as const;

export const METHODOLOGY_CONTENT = {
  kicker: "METODOLOGÍA",
  headlinePrefix: "Cuatro etapas para pasar del diagnóstico a la",
  headlineItalic: "ejecución",
  headlineSuffix: "con resultados.",
  subtitle:
    "Un recorrido directo y riguroso: primero comprendemos la realidad completa de la empresa y recién después definimos qué intervenir.",
  outcomeLabel: "Foco",
  phases: [
    {
      number: "01",
      title: "Entender",
      description:
        "Analizamos el modelo comercial, números, precios, canales, posicionamiento, equipo y dinámica real de decisión sin asumir respuestas previas.",
      outcome: "Lectura objetiva del negocio.",
    },
    {
      number: "02",
      title: "Identificar",
      description:
        "Separamos síntomas de causas raíz para detectar qué limitaciones frenan el margen y qué oportunidades tienen mayor retorno.",
      outcome: "Prioridades claras y medibles.",
    },
    {
      number: "03",
      title: "Intervenir",
      description:
        "Ejecutamos cambios concretos sobre estrategia, embudo, canales, procesos, herramientas o liderazgo junto a la operación.",
      outcome: "Implementación real en terreno.",
    },
    {
      number: "04",
      title: "Evolucionar",
      description:
        "Medimos impacto en facturación y rentabilidad, ajustamos desvíos y dejamos capacidad instalada dentro del equipo.",
      outcome: "Escala con autonomía y control.",
    },
  ] satisfies DiagnosticPhaseItem[],
  techStack: {
    kicker: "CAPACIDAD TÉCNICA",
    title: "Respaldo técnico y analítico al servicio de las decisiones.",
    subtitle:
      "Conocimiento práctico en datos, canales digitales, CRM y automatización para traducir estrategia comercial en ejecución medible.",
    categories: [
      {
        id: "analytics",
        category: "Datos y rentabilidad",
        role: "Modelado de KPIs, lectura de márgenes, cohortes y cruce de datos para decidir con evidencia.",
        tools: ["BI & KPIs", "Bases de Datos", "Unit Economics"],
      },
      {
        id: "ecommerce",
        category: "Ecommerce y Mercado Libre",
        role: "Arquitectura de catálogo, precios por canal y escalamiento probado de 0 a +100M.",
        tools: ["Mercado Libre", "Ecommerce", "Catálogo & Margen"],
      },
      {
        id: "advertising",
        category: "Adquisición y demanda paga",
        role: "Planificación y optimización de inversión orientada a retorno real sobre ventas.",
        tools: ["Meta Ads", "Google Ads", "Mercado Ads"],
      },
      {
        id: "funnel",
        category: "CRM y procesos de venta",
        role: "Trazabilidad de punta a punta del embudo comercial, seguimiento y gestión de equipos.",
        tools: ["Odoo", "Kommo CRM", "Sales Funnel"],
      },
      {
        id: "retention",
        category: "Automatización, IA y LTV",
        role: "Sistemas de recompra, eficiencia operativa e inteligencia artificial aplicada con criterio.",
        tools: ["Automatización", "IA Aplicada", "Ciclos de LTV"],
      },
      {
        id: "mindset",
        category:
          "Las herramientas dan velocidad y visibilidad; el criterio comercial define dónde usarlas.",
        role: "Integramos tecnología únicamente cuando resuelve una fricción real y mejora la rentabilidad o el control.",
        tools: ["Solicitar evaluación estratégica →"],
        isChallengeCard: true,
      },
    ] satisfies TechStackCategory[],
  },
} as const;

export const EXPANSION_CONTENT = {
  kicker: "ALCANCE MULTIMERCADO",
  headlinePrefix: "Experiencia operando en",
  headlineItalic: "+15 mercados",
  headlineSuffix: "internacionales.",
  subtitle:
    "Adaptación de estrategia comercial, precios, medios de pago, canales y equipos a la realidad operativa de cada país.",
  backdropImage: "/images/pricing-meadow.jpg",
  backdropAlt: "Horizonte despejado representando alcance comercial internacional",
  mapCard: {
    badge: "Alcance operativo internacional",
    statValue: "+15",
    statLabel: "mercados internacionales operados",
    corridorsLabel: "LATAM · Norteamérica · Europa",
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
      title: "Validación y estrategia",
      description:
        "Evaluación de demanda, estructura competitiva, precios y rentabilidad unitaria antes de escalar.",
    },
    {
      id: "local-ops",
      number: "02",
      title: "Adaptación local",
      description:
        "Ajuste de propuesta, pagos, canales y proceso de venta al comportamiento real de compra.",
    },
    {
      id: "regional-governance",
      number: "03",
      title: "Gobierno regional",
      description:
        "Indicadores unificados y desarrollo de equipos para crecer en múltiples plazas con control.",
    },
  ] satisfies ExpansionPillar[],
  cta: {
    label: "Solicitar evaluación estratégica",
    href: "/#evaluacion",
  },
} as const;

export const SOCIAL_PROOF_CONTENT = {
  kicker: "RESPALDO PROFESIONAL",
  headlinePrefix: "Validación construida en",
  headlineItalic: "operaciones",
  headlineSuffix: "y equipos reales.",
  subtitle:
    "Estructura preparada para vincular referencias verificables en LinkedIn de fundadores, directores y equipos liderados.",
  items: [
    {
      id: "sp-ceo",
      badge: "LinkedIn · Dirección General",
      profileType: "Founders & CEOs (Empresas en operación)",
      focusArea: "Estrategia Comercial & Rentabilidad",
      summary:
        "Espacio reservado para referencia verificable en LinkedIn sobre diagnóstico estratégico y crecimiento de facturación.",
      statusLabel: "Validación verificable · Pendiente de vinculación directa",
      isPlaceholder: true,
    },
    {
      id: "sp-commercial",
      badge: "LinkedIn · Dirección Comercial",
      profileType: "Directores Comerciales & Líderes de Ventas",
      focusArea: "Conversión, Procesos & Equipos",
      summary:
        "Espacio reservado para testimonio real sobre estructuración de embudos y desarrollo de vendedores (+1.000 formados).",
      statusLabel: "Validación verificable · Pendiente de vinculación directa",
      isPlaceholder: true,
    },
    {
      id: "sp-ecommerce",
      badge: "LinkedIn · Ecommerce & Retail",
      profileType: "Responsables de Ecommerce & Omnicanalidad",
      focusArea: "Mercado Libre, Canales Físicos & Recompra",
      summary:
        "Espacio reservado para validación profesional sobre coordinación omnicanal y recurrencia de clientes.",
      statusLabel: "Validación verificable · Pendiente de vinculación directa",
      isPlaceholder: true,
    },
    {
      id: "sp-expansion",
      badge: "LinkedIn · Expansión Internacional",
      profileType: "COOs & Directores de Operaciones",
      focusArea: "Apertura de Mercados (+15 países)",
      summary:
        "Espacio reservado para referencia directa sobre adaptación comercial y apertura ordenada de nuevos mercados.",
      statusLabel: "Validación verificable · Pendiente de vinculación directa",
      isPlaceholder: true,
    },
  ] satisfies SocialValidationItem[],
} as const;

export const ABOUT_RONAN_CONTENT = {
  kicker: "SOBRE MÍ · RONAN LAVORATO",
  headlinePrefix: "Dirección comercial y estrategia pensadas desde la",
  headlineItalic: "realidad",
  headlineSuffix: "de cada operación.",
  portraitImage: "/images/about-portrait.jpg",
  portraitAlt: "Ronan Lavorato — Founder de Growth Sepia, Revenue Growth & Commercial Strategy",
  leadParagraph:
    "Lidero Growth Sepia combinando dirección comercial, estrategia de crecimiento, análisis de datos, tecnología y psicología del consumidor para acompañar a empresas que ya están en marcha y buscan escalar con rentabilidad.",
  secondParagraph:
    "Después de desarrollar operaciones, canales digitales y equipos comerciales en más de 15 mercados, sostengo una premisa simple: los negocios rara vez fallan por falta de ideas; fallan cuando no se diagnostica con rigor dónde está el cuello de botella o cuando falta estructura para ejecutar lo decidido.",
  closingConviction:
    "Mi objetivo no es generar dependencia de una consultoría eterna, sino ayudar a cada empresa a construir el criterio, el orden y la capacidad de crecer por sí misma.",
  pillars: [
    {
      number: "01.",
      title: "Visión integral de negocio",
      description:
        "Estrategia, precios, producto, canales y margen leídos como un solo sistema comercial.",
    },
    {
      number: "02.",
      title: "Criterio sobre personas y compra",
      description:
        "Comprensión de cómo decide el cliente afuera y cómo ejecutan los equipos adentro.",
    },
    {
      number: "03.",
      title: "Evidencia antes que intuición",
      description:
        "Datos, indicadores y tecnología aplicados para priorizar inversiones con retorno real.",
    },
    {
      number: "04.",
      title: "Ejecución y autonomía",
      description:
        "Trabajo directo junto a dirección para instalar procesos y liderazgo propio.",
    },
  ],
} as const;

export const FINAL_CTA_CONTENT = {
  kicker: "EVALUACIÓN ESTRATÉGICA",
  headlinePrefix: "Empecemos por entender dónde está hoy tu mayor",
  headlineItalic: "oportunidad",
  headlineSuffix: "de crecimiento.",
  subtitle:
    "Si tu empresa está en operación y querés mejorar facturación, rentabilidad o capacidad de ejecución, el primer paso es una evaluación estratégica sobre tu situación real.",
  backdropImage: "/images/pricing-meadow.jpg",
  backdropAlt: "Paisaje despejado en el bloque de evaluación estratégica de Growth Sepia",
  forWhomHeading: "Qué revisamos en la evaluación inicial",
  qualificationBullets: [
    "Modelo comercial actual, posicionamiento, precios y fuentes de margen.",
    "Generación de demanda, conversión de ventas, recompra y mezcla de canales.",
    "Estructura del equipo, procesos críticos y nivel de dependencia operativa.",
    "Restricciones principales —estratégicas, comerciales, técnicas o humanas—.",
    "Palancas concretas con mayor impacto y factibilidad de implementación.",
  ],
  referenceNote:
    "Sin diagnósticos forzados ni promesas vacías: analizamos qué está ocurriendo realmente y si podemos generar un impacto medible.",
  microcopy:
    "Orientado a dueños, founders, CEOs y directores de empresas en marcha (referencia USD 100K+).",
} as const;

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "diagnostic",
    name: "Evaluación & Hoja de Ruta Estratégica",
    kicker: "Diagnóstico Integral",
    audience:
      "Empresas que necesitan claridad objetiva sobre sus restricciones y oportunidades de rentabilidad.",
    description:
      "Análisis profundo de estrategia, precios, embudo, canales, retención y estructura para definir prioridades con retorno claro.",
    deliverables: [
      "Auditoría de modelo comercial, márgenes, precios y canales",
      "Diagnóstico de adquisición, conversión, recompra y procesos",
      "Identificación de cuellos de botella estratégicos y operativos",
      "Plan de intervención priorizado con indicadores y responsables",
    ],
    ctaLabel: "Solicitar evaluación estratégica",
    ctaHref: "/contact?plan=diagnostic",
  },
  {
    id: "growth-direction",
    name: "Dirección Comercial & Revenue Growth",
    kicker: "Intervención Activa",
    audience:
      "Empresas en operación listas para ejecutar mejoras en facturación, margen y equipos.",
    description:
      "Acompañamiento ejecutivo e implementación directa sobre estrategia comercial, canales, conversión, retención y liderazgo.",
    highlighted: true,
    deliverables: [
      "Diseño y ejecución de estrategia de adquisición, precios y cierre",
      "Optimización de retención, frecuencia de compra y LTV",
      "Integración omnicanal (Ecommerce, Mercado Libre, Retail, B2B)",
      "Desarrollo de líderes comerciales y tablero ejecutivo de KPIs",
    ],
    ctaLabel: "Evaluar mi operación",
    ctaHref: "/contact?plan=growth-direction",
  },
  {
    id: "market-expansion",
    name: "Estructura Comercial & Expansión",
    kicker: "Escala y Nuevos Mercados",
    audience:
      "Compañías que buscan profesionalizar su organización o abrir nuevas plazas con control.",
    description:
      "Estructuración de procesos autónomos, formación de mandos medios y despliegue comercial en nuevos mercados.",
    deliverables: [
      "Profesionalización de roles y reducción de dependencia de dueños",
      "Validación comercial y estrategia de entrada a nuevos mercados",
      "Diseño de arquitectura comercial replicable y gobierno de KPIs",
      "Acompañamiento en reclutamiento y formación de equipos clave",
    ],
    ctaLabel: "Conversar sobre escala",
    ctaHref: "/contact?plan=market-expansion",
  },
];

export const PRICING_CONTENT = {
  kicker: "Modelos de intervención",
  headlinePrefix: "Formatos de trabajo adaptados a cada",
  headlineItalic: "realidad",
  subtitle:
    "Definimos el formato únicamente después de evaluar la operación, entender el problema real y confirmar potencial concreto de impacto.",
  backdropImage: "/images/pricing-meadow.jpg",
  backdropAlt: "Modelos de intervención de Growth Sepia",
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
    question: "¿Con qué perfil de empresas trabaja Growth Sepia?",
    answer:
      "Trabajamos con dueños, founders, CEOs y directores de empresas en operación (referencia USD 100K+) en retail, ecommerce, EdTech, consumo, servicios B2B y negocios omnicanal que buscan escalar facturación, rentabilidad y capacidad de ejecución.",
  },
  {
    question: "¿Asumen un tipo de problema específico antes de empezar?",
    answer:
      "No. Un techo de crecimiento puede originarse en posicionamiento, producto, precios, adquisición, conversión, retención, mezcla de canales o estructura humana. La evaluación inicial existe justamente para diagnosticar la causa real antes de proponer intervenciones.",
  },
  {
    question: "¿En qué se diferencia de una agencia o una consultora tradicional?",
    answer:
      "Una agencia ejecuta pauta o piezas aisladas del margen y del cierre; una consultora tradicional entrega presentaciones sin intervenir la operación. Growth Sepia conecta estrategia comercial, números, tecnología y personas acompañando la ejecución real.",
  },
  {
    question: "¿Cómo es el primer paso para evaluar mi empresa?",
    answer:
      "Completás el formulario de evaluación estratégica con el contexto actual de tu negocio. Revisamos tus canales, escala y desafío principal para tener una primera conversación ejecutiva enfocada en oportunidades concretas.",
  },
];

export const FOOTER_CONTENT = {
  manifesto: {
    headlinePrefix:
      "Crecer exige entender qué impulsar y qué cosas tienen que",
    headlineItalic: "cambiar.",
    body:
      "No todo límite se resuelve haciendo más de lo mismo. Combinar diagnóstico objetivo, estrategia comercial y capacidad de ejecución es lo que convierte oportunidades en crecimiento rentable.",
    signature: "Growth Sepia — Revenue Growth & Commercial Strategy.",
    tagline: "Menos supuestos. Mejores decisiones. Crecimiento real.",
  },
  newsletterTitle:
    "Notas ejecutivas sobre estrategia comercial, rentabilidad y decisiones de crecimiento",
  newsletterPlaceholder: "Tu email corporativo",
  newsletterButton: "Suscribirme",
  columns: [
    {
      heading: "Arquitectura Comercial",
      links: [
        { label: "Resultados y casos reales", href: "/#resultados" },
        { label: "Áreas de intervención", href: "/#areas" },
        { label: "Mirada diferencial", href: "/#mirada" },
        { label: "Metodología", href: "/#metodologia" },
        { label: "Capacidad técnica", href: "/#capacidad" },
      ],
    },
    {
      heading: "Firma & Perspectiva",
      links: [
        { label: "Sobre Ronan Lavorato", href: "/#sobre-mi" },
        { label: "Trayectoria internacional", href: "/about" },
        { label: "Modelos de trabajo", href: "/pricing" },
        { label: "Análisis y artículos", href: "/blog" },
      ],
    },
    {
      heading: "Conversión",
      links: [
        { label: "Evaluación estratégica", href: "/#evaluacion" },
        { label: "Formulario directo", href: "/contact" },
        { label: "Áreas en detalle", href: "/features" },
      ],
    },
  ],
} as const;
