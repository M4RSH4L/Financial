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
  summary: string;
  capabilities: string[];
}

export interface MethodologyStepItem {
  id: string;
  number: string;
  title: string;
  mobileLine1: string;
  mobileLine2: string;
  description: string;
  icon: "users" | "chart" | "cart" | "heart" | "team" | "rocket";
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

export type CaseExperienceArea =
  | "Ecommerce y omnicanalidad"
  | "Equipos y conversión"
  | "Adquisición y crecimiento"
  | "Retención y rentabilidad"
  | "Expansión comercial";

export interface CaseExperienceItem {
  id: string;
  slug: string;
  area: CaseExperienceArea;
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
    "Dirección comercial, estrategia y Revenue Growth para empresas en operación. Identificación de cuellos de botella, estructura comercial, adquisición, conversión, retención y expansión.",
  keywords: [
    "Ronan Lavorato",
    "Growth Sepia",
    "Revenue Growth",
    "Commercial Strategy",
    "Dirección Comercial",
    "Estrategia Comercial B2B",
    "Optimización de Conversión",
    "Retención y LTV",
    "Omnicanalidad y Ecommerce",
    "Mercado Libre",
    "Profesionalización de Empresas Familiares",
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
    { label: "Áreas", href: "/#servicios" },
    { label: "Casos", href: "/#casos" },
    { label: "Sobre Ronan", href: "/#sobre-ronan" },
  ] satisfies NavLinkItem[],
  pagesMenu: [
    { label: "Inicio", href: "/" },
    { label: "Áreas y Metodología", href: "/features" },
    { label: "Modelos de Trabajo", href: "/pricing" },
    { label: "Casos y Análisis", href: "/blog" },
    { label: "Sobre Ronan Lavorato", href: "/about" },
    { label: "Evaluación Estratégica", href: "/contact" },
  ] satisfies NavLinkItem[],
  cta: {
    label: "Evaluar mi operación",
    href: "/#evaluacion",
  },
} as const;

export const HERO_CONTENT = {
  kicker: "REVENUE GROWTH · DIRECCIÓN COMERCIAL · ESTRATEGIA",
  headlinePrefix: "Tu negocio no siempre necesita vender más. A veces necesita",
  headlineItalic: "trabajar",
  headlineSuffix: "diferente.",
  subtitle:
    "Acompaño a empresas en crecimiento a identificar qué está frenando su operación, ordenar su estructura comercial y convertir oportunidades en rentabilidad. Porque crecer no depende solamente de cuánto vendés, sino de cómo decidís y quién se hace responsable de que las cosas sucedan.",
  primaryCta: {
    label: "Evaluar mi operación",
    href: "/#evaluacion",
  },
  secondaryCta: {
    label: "Conocer cómo trabajo",
    href: "/#metodologia",
  },
  microcopy:
    "Para empresas en marcha que quieren dar el próximo salto sin perder el control de su operación.",
  backdropImage: "/images/hero-sky.jpg",
  backdropAlt: "Cielo despejado detrás de la propuesta comercial de Ronan Lavorato",
} as const;

export const METRICS_CONTENT = {
  kicker: "EXPERIENCIA RESPALDADA POR EJECUCIÓN",
  headlinePrefix: "Los resultados importan. Pero entender",
  headlineItalic: "cómo se consiguieron",
  headlineSuffix: "importa todavía más.",
  subtitle:
    "Experiencia construyendo, liderando y escalando operaciones comerciales en distintos mercados e industrias.",
  closingNote:
    "No son solamente números. Son años de trabajar con personas, procesos, decisiones y objetivos comerciales reales.",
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
      label: "Mercados internacionales desarrollados",
      context:
        "Operaciones comerciales abiertas, adaptadas y gestionadas en distintas realidades de mercado.",
    },
    {
      id: "direct-revenue",
      value: 3,
      prefix: "+USD ",
      suffix: "M",
      label: "En facturación generada",
      context:
        "Resultados construidos sobre adquisición, conversión, retención y escalamiento comercial real.",
    },
    {
      id: "trained-closers",
      value: 1000,
      prefix: "+",
      label: "Vendedores y closers capacitados",
      context:
        "Equipos formados en procesos comerciales, criterio de decisión, objeciones y cierre.",
    },
    {
      id: "coaching-sessions",
      value: 2000,
      prefix: "+",
      label: "Sesiones de coaching comercial",
      context:
        "Trabajo directo con equipos sobre conversaciones reales, indicadores y responsabilidad diaria.",
    },
  ] satisfies StatMetric[],
} as const;

export const PROBLEMS_CONTENT = {
  kicker: "CRECIMIENTO EN OPERACIONES REALES",
  headlinePrefix: "El crecimiento se demuestra en la",
  headlineItalic: "operación,",
  headlineSuffix: "no en una presentación.",
  subtitle:
    "Cada negocio tiene sus propias limitaciones. El trabajo consiste en encontrarlas, intervenirlas y convertirlas en oportunidades.",
  backdropImage: "/images/hero-sky.jpg",
  backdropAlt: "Fondo atmosférico de la sección de crecimiento en operaciones reales",
  cta: {
    label: "Evaluar mi operación",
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
        "Más facturación, nuevos canales y una operación comercial más integrada.",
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
          label: "Sucursales integradas bajo una operación omnicanal",
        },
        {
          value: "360°",
          label: "Estrategia de adquisición, conversión y recompra",
        },
      ],
      headline: "Más facturación, nuevos canales y una operación comercial integrada.",
      paragraphs: [
        "Desarrollo de Mercado Libre desde cero, integración de tiendas físicas con canales digitales y optimización comercial y operativa en plena expansión hacia AMBA.",
        "Sistema de adquisición y recompra basado en datos de consumo y ciclos de reposición para transformar ventas aisladas en clientes recurrentes.",
      ],
      pillarsLine: "Adquisición · Conversión · Retención · Recompra",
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
      sector: "EdTech · Dirección comercial · Expansión internacional",
      visualType: "kodland",
      bentoPrimary: true,
      reachBadge: "Alcance: +10 mercados internacionales",
      expertiseLabel: "Tecnologías & Expertise",
      image: "/images/cases/kodland.png",
      imageAlt: "Kodland — Dirección comercial y expansión en LATAM y España",
      metrics: [
        "+$45K USD mes 2",
        "+30 personas lideradas",
      ],
      description:
        "Desarrollo de estructura comercial y crecimiento internacional.",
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
      headline: "Desarrollo de estructura comercial y crecimiento internacional.",
      paragraphs: [
        "Liderazgo de más de 30 personas, formación de equipos y optimización de procesos de venta en más de 10 mercados, integrando CRM, manejo de objeciones y pasarelas de pago.",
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
      sector: "EdTech · Expansión comercial · Estructura B2B",
      visualType: "rts",
      image: "/images/cases/rts-logo.png",
      secondaryImage: "/images/cases/rts-hero.png",
      imageAlt: "Rocket Tech School — Expansión regional y estructura B2B",
      metrics: [
        "Apertura en 7 países",
        "Estructura B2B & Core Team",
      ],
      description:
        "Apertura comercial en 7 países, reordenamiento de la estructura B2B y contratación del core team para sostener el crecimiento regional con control.",
    },
    {
      id: "algonova",
      company: "Algonova",
      sector: "EdTech · Retención · Automatización",
      visualType: "algonova",
      image: "/images/cases/algonova.webp",
      secondaryImage: "/images/cases/algonova-logo.svg",
      imageAlt: "Algonova — Duplicación de retención y automatización con IA",
      metrics: [
        "2x facturación en retención",
        "Automatización, IA & KPIs",
      ],
      description:
        "Duplicación de la facturación del área de retención mediante reestructuración de indicadores, automatización de procesos e incorporación de IA.",
    },
  ] satisfies ProblemItem[],
} as const;

export const SERVICES_CONTENT = {
  kicker: "CINCO ÁREAS. UNA ESTRATEGIA DE CRECIMIENTO.",
  headlinePrefix:
    "No todos los negocios necesitan lo mismo. Pero todos necesitan saber dónde están perdiendo",
  headlineItalic: "oportunidades.",
  headlineSuffix: "",
  subtitle:
    "Intervención directa sobre las cinco áreas que definen la facturación, la rentabilidad y la capacidad de crecer con orden.",
  cta: {
    label: "Evaluar mi operación",
    href: "/#evaluacion",
  },
  items: [
    {
      id: "acquisition",
      number: "01",
      kicker: "01 · Adquisición",
      title: "Atraer mejores clientes.",
      summary:
        "Generar demanda de calidad sin convertir la inversión comercial en un gasto cada vez más difícil de sostener.",
      capabilities: [
        "Estrategia de adquisición B2B y B2C.",
        "Inversión rentable en canales pagos.",
        "Control y optimización del CAC.",
      ],
    },
    {
      id: "conversion",
      number: "02",
      kicker: "02 · Conversión",
      title: "Convertir oportunidades en ventas.",
      summary:
        "Detectar dónde se pierden clientes, por qué no se concretan las ventas y qué necesita cambiar el equipo.",
      capabilities: [
        "Diagnóstico de fugas en el embudo.",
        "Procesos comerciales, seguimiento y CRM.",
        "Cierre y rendimiento del equipo.",
      ],
    },
    {
      id: "retention",
      number: "03",
      kicker: "03 · Retención",
      title: "Hacer que los clientes vuelvan.",
      summary:
        "Construir relaciones comerciales que aumenten la frecuencia de compra y el valor de cada cliente.",
      capabilities: [
        "Estrategias de fidelización y recompra.",
        "Automatización del ciclo del cliente.",
        "Frecuencia, LTV y cross-selling.",
      ],
    },
    {
      id: "omnichannel",
      number: "04",
      kicker: "04 · Omnicanalidad",
      title: "Vender más allá de un solo canal.",
      summary:
        "Conectar ecommerce, marketplaces, equipos comerciales y puntos físicos para que el negocio funcione como un sistema.",
      capabilities: [
        "Ecommerce propio y Mercado Libre.",
        "Integración de canales digitales y físicos.",
        "Rentabilidad y experiencia de compra.",
      ],
    },
    {
      id: "expansion",
      number: "05",
      kicker: "05 · Dirección y expansión",
      title: "Preparar el negocio para crecer.",
      summary:
        "Desarrollar equipos, profesionalizar responsabilidades y abrir nuevas oportunidades comerciales sin perder el control.",
      capabilities: [
        "Diseño de estructuras y responsables.",
        "Formación de líderes y equipos.",
        "Apertura y desarrollo de mercados.",
      ],
    },
  ] satisfies ServiceAreaItem[],
} as const;

export const METHODOLOGY_CONTENT = {
  kicker: "Soluciones",
  headlineLine1: "Convertimos",
  headlineLine2: "estrategia en crecimiento",
  subtitle:
    "Acompañamos a marcas y negocios a aumentar sus ventas, optimizar sus procesos y escalar su operación.",
  discoverLabel: "Descubrí cómo",
  discoverHref: "/#evaluacion",
  mobileQuoteLine1: "No se trata de sumar herramientas.",
  mobileQuoteLine2: "Se trata de hacer que el negocio avance.",
  steps: [
    {
      id: "attract",
      number: "01",
      title: "Atraer mejores clientes",
      mobileLine1: "Atraer",
      mobileLine2: "mejores clientes",
      description: "Adquisición rentable y generación de demanda.",
      icon: "users",
    },
    {
      id: "convert",
      number: "02",
      title: "Convertir más ventas",
      mobileLine1: "Convertir",
      mobileLine2: "más ventas",
      description: "Optimización del funnel y cierre comercial.",
      icon: "chart",
    },
    {
      id: "channels",
      number: "03",
      title: "Vender en más canales",
      mobileLine1: "Vender en",
      mobileLine2: "más canales",
      description: "Ecommerce, Mercado Libre y omnicanalidad.",
      icon: "cart",
    },
    {
      id: "retain",
      number: "04",
      title: "Lograr que vuelvan",
      mobileLine1: "Lograr que",
      mobileLine2: "vuelvan",
      description: "Retención, fidelización y recompra.",
      icon: "heart",
    },
    {
      id: "operations",
      number: "05",
      title: "Ordenar equipos y procesos",
      mobileLine1: "Ordenar equipos",
      mobileLine2: "y procesos",
      description: "Dirección comercial, CRM y productividad.",
      icon: "team",
    },
    {
      id: "expand",
      number: "06",
      title: "Expandir el negocio",
      mobileLine1: "Expandir",
      mobileLine2: "el negocio",
      description: "Nuevos mercados y oportunidades de facturación.",
      icon: "rocket",
    },
  ] satisfies MethodologyStepItem[],
  realities: {
    humanLimitation: {
      kicker: "UNA REALIDAD INCÓMODA DEL CRECIMIENTO",
      title:
        "Tu empresa puede tener un problema que ningún software va a resolver.",
      body:
        "Podés incorporar un CRM, invertir más en publicidad y automatizar procesos. Pero si las decisiones se postergan, nadie se hace cargo de los resultados y los procesos dependen de una sola persona, la operación sigue encontrando su propio techo.",
      highlight: "Más que con tecnologías, trabajo con las limitaciones humanas.",
      closing:
        "La tecnología amplifica lo que una organización es capaz de hacer. También amplifica sus desórdenes.",
      ctaLabel: "Revisemos qué está frenando tu crecimiento",
      ctaHref: "/#evaluacion",
    } satisfies EditorialRealityBlock,
    familyBusiness: {
      kicker: "EL DESAFÍO DE PROFESIONALIZAR UNA EMPRESA",
      title:
        "Una empresa familiar puede facturar como una gran compañía y seguir funcionando como un negocio pequeño.",
      body:
        "Cuando todos hacen de todo, la responsabilidad se diluye y el dueño termina siendo indispensable para que todo funcione. Profesionalizar es definir roles, procesos y líderes capaces de sostener el crecimiento.",
      highlight:
        "No hace falta perder la esencia familiar para convertirse en una empresa profesional.",
      closing:
        "El objetivo no es sacar a los dueños del negocio. Es permitirles dejar de ser indispensables para cada pequeña decisión.",
      ctaLabel: "Profesionalizar mi operación",
      ctaHref: "/#evaluacion",
    } satisfies EditorialRealityBlock,
  },
  process: {
    kicker: "DEL DIAGNÓSTICO A LA EJECUCIÓN",
    title: "Primero entendemos qué está pasando. Después decidimos qué cambiar.",
    subtitle:
      "No llego con una receta prearmada ni con una lista de herramientas. Cada operación tiene una historia, una estructura y problemas particulares.",
    outcomeLabel: "Resultado",
    phases: [
      {
        number: "01",
        title: "Escuchar y diagnosticar",
        description:
          "Entender cómo funciona realmente el negocio, quién toma las decisiones y dónde aparecen las principales limitaciones.",
        outcome: "Visión clara de la situación actual.",
      },
      {
        number: "02",
        title: "Cuestionar y priorizar",
        description:
          "Identificar qué procesos dejaron de funcionar, qué responsabilidades son difusas y qué oportunidades quedan sin aprovechar.",
        outcome: "Prioridades concretas de mejora.",
      },
      {
        number: "03",
        title: "Diseñar e implementar",
        description:
          "Intervenir procesos, canales, indicadores, equipos y herramientas para transformar decisiones en acciones.",
        outcome: "Operación ordenada y lista para crecer.",
      },
      {
        number: "04",
        title: "Medir y evolucionar",
        description:
          "Evaluar resultados, detectar nuevos obstáculos y ajustar la estrategia según lo que sucede en la realidad.",
        outcome: "Crecimiento con mayor control y ejecución.",
      },
    ] satisfies DiagnosticPhaseItem[],
  },
  techStack: {
    kicker: "DATOS, TECNOLOGÍA E INFRAESTRUCTURA",
    title:
      "Las herramientas no dirigen empresas. Las personas que saben utilizarlas, sí.",
    subtitle:
      "Trabajo con tecnología para darle visibilidad al negocio, reducir fricciones y mejorar la capacidad de ejecución.",
    categories: [
      {
        id: "analytics",
        category: "Inteligencia de negocio",
        role: "Entender qué está pasando realmente detrás de los números mediante bases de datos, KPIs y cruce de variables operativas.",
        tools: ["Bases de Datos", "KPIs", "Cruce de Datos"],
      },
      {
        id: "ecommerce",
        category: "Ecommerce y Mercado Libre",
        role: "Construir canales digitales que vendan y sean rentables, escalando operaciones desde cero hasta superar +100M.",
        tools: ["Mercado Libre", "De 0 a +100M", "Ecommerce"],
      },
      {
        id: "advertising",
        category: "Adquisición y performance",
        role: "Invertir mejor en Meta Ads, Mercado Ads y canales pagos para atraer clientes calificados y generar oportunidades.",
        tools: ["Meta Ads", "Mercado Ads", "Performance"],
      },
      {
        id: "retention",
        category: "Automatización, IA y retención",
        role: "Eliminar tareas repetitivas, activar ciclos de recompra y liberar tiempo del equipo para decisiones de mayor valor.",
        tools: ["Automatización & IA", "Recompra", "LTV"],
      },
      {
        id: "funnel",
        category: "CRM y procesos comerciales",
        role: "Ordenar el seguimiento de punta a punta, la gestión de oportunidades en el embudo y la responsabilidad de los equipos.",
        tools: ["CRM & Odoo", "Sales Funnel", "Procesos"],
      },
      {
        id: "mindset",
        category:
          "La herramienta correcta hace una diferencia enorme. Pero primero hay que saber qué problema estamos resolviendo.",
        role: "Antes de incorporar tecnología, definimos qué decisiones, procesos y responsables van a hacer que esa herramienta genere rentabilidad.",
        tools: ["Evaluar mi operación →"],
        isChallengeCard: true,
      },
    ] satisfies TechStackCategory[],
  },
} as const;

export const EXPANSION_CONTENT = {
  kicker: "EXPERIENCIA MULTIMERCADO",
  headlinePrefix: "Lo que funciona en un mercado no necesariamente",
  headlineItalic: "funciona",
  headlineSuffix: "en otro.",
  subtitle:
    "Expandirse no es simplemente vender en otro país. Es entender cómo compra la gente, qué valora, cómo paga y qué necesita la operación para responder en más de 15 mercados.",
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
      title: "Estrategia de entrada",
      description:
        "Validación de demanda, estructura de precios, rentabilidad unitaria y canales adecuados antes de comprometer recursos.",
    },
    {
      id: "local-ops",
      number: "02",
      title: "Adaptación comercial",
      description:
        "Adecuación de propuesta, medios de pago, confianza y procesos de venta a la forma real en que decide cada país.",
    },
    {
      id: "regional-governance",
      number: "03",
      title: "Capacidad de ejecución",
      description:
        "Despliegue de equipos, canales e indicadores claros para sostener la expansión regional sin perder control operativo.",
    },
  ] satisfies ExpansionPillar[],
  cta: {
    label: "Evaluar oportunidades de expansión",
    href: "/#evaluacion",
  },
} as const;

export const CASES_CONTENT = {
  kicker: "PROBLEMAS REALES. INTERVENCIONES CONCRETAS.",
  headlinePrefix:
    "No hay dos operaciones iguales. Tampoco debería haber dos",
  headlineItalic: "diagnósticos",
  headlineSuffix: "iguales.",
  subtitle:
    "Cada caso se analiza desde qué estaba ocurriendo en la operación, qué decisiones o estructuras se intervinieron y qué cambió en el negocio.",
  filterAllLabel: "Todas las categorías",
  items: [
    {
      id: "case-meli-ecommerce",
      slug: "optimizacion-omnicanal-ecommerce-y-mercado-libre",
      area: "Ecommerce y omnicanalidad",
      tag: "Ecommerce y omnicanalidad",
      title: "Integración de tiendas físicas, canales digitales y Mercado Libre",
      context:
        "Canales operando por separado, potencial digital sin explotar y ventas aisladas sin continuidad hacia la recompra.",
      intervention:
        "Apertura y desarrollo de Mercado Libre desde cero, coordinación comercial con +17 sucursales y sistema unificado de reposición.",
      evidenceNote: "Lo Que Mastica Tu Mascota · Retail & Omnicanalidad",
      verifiedHighlight:
        "De $700M a $1.000M en 3 meses y $50M en Mercado Libre en 40 días.",
    },
    {
      id: "case-sales-teams",
      slug: "desarrollo-y-performance-de-equipos-comerciales",
      area: "Equipos y conversión",
      tag: "Equipos y conversión",
      title: "Estructura de liderazgo, procesos de cierre y conversión comercial",
      context:
        "Volumen de oportunidades cuyo cierre dependía de esfuerzos individuales sin proceso homogéneo ni mandos medios consolidados.",
      intervention:
        "Formación de líderes y vendedores, rediseño de onboarding, disciplina de seguimiento comercial y +1.000 sesiones de coaching.",
      evidenceNote: "Kodland · Operaciones en +10 mercados",
      verifiedHighlight:
        "+USD 45K de revenue mensual en el segundo mes y +30 personas lideradas.",
    },
    {
      id: "case-retention-profit",
      slug: "adquisicion-rentable-recompra-y-apertura-de-mercados",
      area: "Retención y rentabilidad",
      tag: "Retención y rentabilidad",
      title: "Rediseño del ciclo de retención, indicadores y eficiencia operativa",
      context:
        "Fricción operativa, procesos manuales y métricas desalineadas que limitaban la renovación y el valor de vida del cliente.",
      intervention:
        "Reestructuración de KPIs del área, simplificación del proceso operativo e incorporación de automatizaciones e IA sobre el ciclo.",
      evidenceNote: "Algonova · Retención y Operaciones",
      verifiedHighlight:
        "Duplicación (2x) de la facturación del área de retención con mayor eficiencia.",
    },
    {
      id: "case-acquisition-growth",
      slug: "adquisicion-rentable-recompra-y-apertura-de-mercados",
      area: "Adquisición y crecimiento",
      tag: "Adquisición y crecimiento",
      title: "Generación de demanda rentable conectada al cierre y la recompra",
      context:
        "Inversión comercial creciente que atraía volumen pero perdía rentabilidad por fugas en el embudo y falta de seguimiento.",
      intervention:
        "Alineación entre adquisición de performance, calificación comercial, conversión en el funnel y reactivación de cartera.",
      evidenceNote: "Operaciones B2C & B2B · Trayectoria verificable",
      verifiedHighlight:
        "+USD 3M en facturación generada con control sobre CAC y margen.",
    },
    {
      id: "case-market-expansion",
      slug: "optimizacion-omnicanal-ecommerce-y-mercado-libre",
      area: "Expansión comercial",
      tag: "Expansión comercial",
      title: "Apertura de nuevos países y ordenamiento de estructura B2B",
      context:
        "Necesidad de escalar hacia nuevas plazas internacionales sin una arquitectura comercial B2B ni equipo base consolidado.",
      intervention:
        "Reordenamiento de la estructura comercial B2B, definición de procesos regionales y reclutamiento directo del core team.",
      evidenceNote: "Rocket Tech School · Expansión Internacional",
      verifiedHighlight:
        "Apertura comercial en 7 países y equipo regional en operación.",
    },
  ] satisfies CaseExperienceItem[],
} as const;

export const SOCIAL_PROOF_CONTENT = {
  kicker: "RESPALDO PROFESIONAL",
  headlinePrefix: "Validación construida en",
  headlineItalic: "operaciones",
  headlineSuffix: "y equipos reales.",
  subtitle:
    "Componentes preparados para integrar recomendaciones reales verificables en LinkedIn de fundadores, directores y equipos comerciales.",
  items: [
    {
      id: "sp-ceo",
      badge: "LinkedIn · Dirección General",
      profileType: "Founders & CEOs (Empresas en operación)",
      focusArea: "Ordenamiento Comercial & Crecimiento de Facturación",
      summary:
        "Espacio reservado para recomendación verificable en LinkedIn sobre diagnóstico operativo, toma de decisiones y crecimiento rentable.",
      statusLabel: "Validación verificable · Pendiente de vinculación directa",
      isPlaceholder: true,
    },
    {
      id: "sp-commercial",
      badge: "LinkedIn · Dirección Comercial",
      profileType: "Directores Comerciales & Líderes de Equipos",
      focusArea: "Conversión, Procesos & Desarrollo de Vendedores",
      summary:
        "Espacio reservado para testimonio real sobre estructuración de equipos, mejora de conversión y entrenamiento (+1.000 vendedores capacitados).",
      statusLabel: "Validación verificable · Pendiente de vinculación directa",
      isPlaceholder: true,
    },
    {
      id: "sp-ecommerce",
      badge: "LinkedIn · Ecommerce & Retail",
      profileType: "Responsables de Ecommerce & Omnicanalidad",
      focusArea: "Mercado Libre, Canales Físicos & Recompra",
      summary:
        "Espacio reservado para validación profesional sobre integración omnicanal, rentabilidad comercial y recurrencia de clientes.",
      statusLabel: "Validación verificable · Pendiente de vinculación directa",
      isPlaceholder: true,
    },
    {
      id: "sp-expansion",
      badge: "LinkedIn · Expansión Internacional",
      profileType: "COOs & Directores de Operaciones",
      focusArea: "Apertura de Mercados (+15 países)",
      summary:
        "Espacio reservado para referencia directa sobre adaptación comercial, profesionalización de estructuras y apertura de nuevos mercados.",
      statusLabel: "Validación verificable · Pendiente de vinculación directa",
      isPlaceholder: true,
    },
  ] satisfies SocialValidationItem[],
} as const;

export const ABOUT_RONAN_CONTENT = {
  kicker: "SOBRE RONAN LAVORATO",
  headlinePrefix:
    "Me interesa entender por qué un negocio no consigue hacer",
  headlineItalic: "lo que podría.",
  headlineSuffix: "",
  portraitImage: "/images/about-portrait.jpg",
  portraitAlt: "Ronan Lavorato — Revenue Growth & Commercial Strategy",
  leadParagraph:
    "Mi trabajo combina dirección comercial, Revenue Growth, tecnología y psicología del consumidor. A lo largo de mi experiencia participé en la construcción de equipos, apertura de mercados, desarrollo de canales digitales y optimización de operaciones comerciales.",
  secondParagraph:
    "Hay algo que se repite en prácticamente todos los negocios: los resultados no dependen únicamente de la estrategia, sino de las personas que tienen que llevarla adelante. No trabajo desde recetas universales, sino desde cómo se decide, cómo se ejecuta y qué problemas persisten en cada operación.",
  closingConviction:
    "Mi objetivo no es que una empresa dependa de mí para funcionar mejor. Es ayudarla a construir la capacidad de hacerlo por sí misma.",
  pillars: [
    {
      number: "01.",
      title: "Dirección y criterio de negocio",
      description:
        "Lectura integral de facturación, margen, canales y estructura para intervenir donde realmente cambia el resultado.",
    },
    {
      number: "02.",
      title: "Psicología y decisión humana",
      description:
        "Comprensión de cómo compran los clientes y qué comportamientos internos frenan o aceleran a los equipos.",
    },
    {
      number: "03.",
      title: "Datos y tecnología con propósito",
      description:
        "Uso de indicadores, CRM, automatización e IA para dar claridad y velocidad, nunca para complejizar lo simple.",
    },
    {
      number: "04.",
      title: "Capacidad instalada en el equipo",
      description:
        "Más de 1.000 vendedores capacitados y estructuras diseñadas para funcionar sin depender de una sola persona.",
    },
  ],
} as const;

export const FINAL_CTA_CONTENT = {
  kicker: "EL PRÓXIMO PASO",
  headlinePrefix:
    "Quizás tu negocio no necesita hacer más. Necesita entender qué está",
  headlineItalic: "haciendo mal.",
  headlineSuffix: "",
  subtitle:
    "Si tu empresa ya está en marcha, tiene clientes, genera facturación y quiere crecer, podemos empezar por entender qué está limitando ese crecimiento. No necesitás tener todos los problemas identificados: parte del trabajo consiste justamente en encontrarlos.",
  backdropImage: "/images/pricing-meadow.jpg",
  backdropAlt: "Paisaje despejado en el cierre estratégico de evaluación comercial",
  forWhomHeading: "En una primera evaluación vamos a revisar",
  qualificationBullets: [
    "Cómo se generan y convierten las oportunidades comerciales.",
    "Qué tan dependiente es la operación de sus dueños y personas clave.",
    "Dónde existen problemas de responsabilidad, procesos y ejecución.",
    "Qué oportunidades de rentabilidad y crecimiento están desaprovechadas.",
    "Qué cambios tienen mayor potencial de impacto.",
  ],
  referenceNote:
    "No te voy a prometer que todo está bien ni decirte lo que querés escuchar. Vamos a trabajar sobre lo que realmente está pasando.",
  microcopy:
    "Para empresas en operación que están dispuestas a revisar su estructura y trabajar sobre sus oportunidades de mejora.",
} as const;

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: "diagnostic",
    name: "Diagnóstico & Prioridades Comerciales",
    kicker: "Evaluación Inicial",
    audience:
      "Empresas en operación que necesitan entender con precisión dónde se frena su crecimiento.",
    description:
      "Revisión profunda de decisiones, procesos, embudo comercial, canales activos y dependencia operativa para definir qué cambiar primero.",
    deliverables: [
      "Diagnóstico de adquisición, conversión, retención y canales",
      "Mapa de cuellos de botella humanos, operativos y comerciales",
      "Priorización concreta de oportunidades de rentabilidad",
      "Hoja de ruta ejecutiva con responsables e indicadores",
    ],
    ctaLabel: "Quiero evaluar mi negocio",
    ctaHref: "/contact?plan=diagnostic",
  },
  {
    id: "growth-direction",
    name: "Dirección Comercial & Revenue Growth",
    kicker: "Intervención Integral",
    audience:
      "Empresas en marcha listas para ordenar su estructura comercial y convertir oportunidades en rentabilidad.",
    description:
      "Acompañamiento directo en la implementación sobre equipos, procesos, adquisición, conversión, recompra y operación omnicanal.",
    highlighted: true,
    deliverables: [
      "Profesionalización de procesos, roles y responsabilidades",
      "Ejecución sobre adquisición, conversión y ciclos de recompra",
      "Integración omnicanal (Ecommerce, Mercado Libre, Retail, Ventas)",
      "Formación de líderes/vendedores y seguimiento por KPIs reales",
    ],
    ctaLabel: "Evaluar mi operación",
    ctaHref: "/contact?plan=growth-direction",
  },
  {
    id: "market-expansion",
    name: "Profesionalización & Expansión de Mercados",
    kicker: "Escala y Nuevas Plazas",
    audience:
      "Compañías familiares o en expansión que necesitan crecer sin que todo dependa de sus dueños.",
    description:
      "Diseño de estructuras comerciales autónomas, desarrollo de mandos medios y apertura ordenada de nuevos mercados.",
    deliverables: [
      "Reducción de dependencia operativa de dueños y fundadores",
      "Validación y estrategia de entrada a nuevos mercados",
      "Estructuración de equipos comerciales y gobierno de indicadores",
      "Adaptación de canales, propuesta y procesos por plaza",
    ],
    ctaLabel: "Profesionalizar mi operación",
    ctaHref: "/contact?plan=market-expansion",
  },
];

export const PRICING_CONTENT = {
  kicker: "Modelos de intervención",
  headlinePrefix: "Formatos de trabajo adaptados a tu",
  headlineItalic: "operación",
  subtitle:
    "El alcance se define luego de entender qué está pasando hoy en tu negocio, su estructura actual y dónde está el mayor potencial de impacto.",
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
    question: "¿Con qué tipo de empresas trabajás?",
    answer:
      "Trabajo con empresas en marcha —founders, CEOs, dueños de empresas familiares y directores comerciales— que ya tienen clientes y facturación (referencia USD 100K+) y necesitan ordenar su operación comercial para dar el próximo salto sin perder el control.",
  },
  {
    question: "¿Por qué decís que trabajás más con limitaciones humanas que con tecnologías?",
    answer:
      "Porque sumar un CRM, pauta o automatizaciones sobre una estructura donde las decisiones se postergan y nadie es dueño de los resultados solo amplifica el desorden. Primero ordenamos criterio, responsabilidades y procesos; después usamos la tecnología para escalar.",
  },
  {
    question: "¿Qué necesito tener preparado antes de solicitar una evaluación?",
    answer:
      "No necesitás tener todos los problemas diagnosticados. Al completar los datos básicos de tu operación y qué sentís que hoy frena a tu empresa, revisamos juntos dónde están las verdaderas fugas y qué cambios tienen mayor impacto.",
  },
  {
    question: "¿Trabajás tanto sobre equipos comerciales como sobre canales digitales?",
    answer:
      "Sí. Intervengo sobre el sistema completo: desde adquisición, ecommerce y Mercado Libre hasta equipos de ventas, retención, profesionalización de roles y apertura de nuevos mercados.",
  },
];

export const FOOTER_CONTENT = {
  manifesto: {
    headlinePrefix:
      "Crecer también significa aceptar que algunas cosas tienen que",
    headlineItalic: "cambiar.",
    body:
      "No todo lo que te trajo hasta acá te va a llevar al próximo nivel. A veces, el mayor avance no está en sumar algo nuevo, sino en animarse a revisar lo que siempre se hizo de la misma manera.",
    signature: "Growth Sepia — Revenue Growth & Commercial Strategy.",
    tagline: "Menos supuestos. Mejores decisiones. Crecimiento real.",
  },
  newsletterTitle:
    "Recibí reflexiones ejecutivas sobre dirección comercial, decisiones y crecimiento real",
  newsletterPlaceholder: "Tu email corporativo",
  newsletterButton: "Suscribirme",
  columns: [
    {
      heading: "Áreas de Intervención",
      links: [
        { label: "01. Adquisición", href: "/#servicios" },
        { label: "02. Conversión", href: "/#servicios" },
        { label: "03. Retención", href: "/#servicios" },
        { label: "04. Omnicanalidad", href: "/#servicios" },
        { label: "05. Dirección y expansión", href: "/#servicios" },
      ],
    },
    {
      heading: "Recorrido",
      links: [
        { label: "Indicadores", href: "/#metricas" },
        { label: "Cómo trabajo", href: "/#metodologia" },
        { label: "Expansión multimercado", href: "/#expansion" },
        { label: "Casos y razonamiento", href: "/#casos" },
        { label: "Sobre Ronan Lavorato", href: "/#sobre-ronan" },
      ],
    },
    {
      heading: "Próximo Paso",
      links: [
        { label: "Quiero evaluar mi negocio", href: "/#evaluacion" },
        { label: "Evaluación estratégica", href: "/contact" },
        { label: "Modelos de trabajo", href: "/pricing" },
        { label: "Análisis y casos", href: "/blog" },
      ],
    },
  ],
} as const;
