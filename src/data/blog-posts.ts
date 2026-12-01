export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Acquisition & Funnel" | "Retention & LTV" | "Omnichannel & Expansion";
  publishedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  coverImage: string;
  coverAlt: string;
  seoKeywords: string[];
  verifiedMetricBadge: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "optimizacion-omnicanal-ecommerce-y-mercado-libre",
    title: "Omnicanalidad real: cómo coordinar Ecommerce, Mercado Libre y canales físicos sin perder margen",
    excerpt:
      "Por qué las operaciones que gestionan tienda propia, marketplaces y sucursales como compartimentos estancos frenan su rentabilidad comercial y cómo estructurarlas.",
    category: "Omnichannel & Expansion",
    publishedAt: "2026-10-14",
    readTime: "Lectura ejecutiva · 5 min",
    author: {
      name: "Ronan Lavorato",
      role: "Revenue Growth & Commercial Strategy",
      avatar: "/images/about-portrait.jpg",
    },
    coverImage: "/images/hero-sky.jpg",
    coverAlt: "Arquitectura comercial omnicanal — Ronan Lavorato",
    seoKeywords: [
      "omnicanalidad ecommerce",
      "estrategia comercial Mercado Libre",
      "rentabilidad multicanal",
    ],
    verifiedMetricBadge: "Ecommerce · Mercado Libre · Retail",
    sections: [
      {
        heading: "El costo oculto de operar canales desconectados",
        paragraphs: [
          "En muchas empresas en crecimiento, Mercado Libre, el ecommerce propio y el equipo comercial o retail físico compiten por el mismo inventario con políticas de precios contradictorias y sin trazabilidad del cliente.",
          "El resultado habitual es crecimiento de facturación bruta acompañado de erosión de margen neto: comisiones, costos logísticos y pauta mal atribuida absorben la rentabilidad operativa.",
        ],
      },
      {
        heading: "Arquitectura comercial multicanal orientada a rentabilidad",
        paragraphs: [
          "Cada canal cumple un rol específico dentro del sistema comercial. Los marketplaces aportan rotación y captación de demanda activa; la tienda propia y el vínculo directo construyen marca, datos propios y margen en la recompra.",
          "Unificar gobierno de catálogo, precios diferenciados por estructura de costos, disponibilidad de stock y captura de clientes para ciclos posteriores de fidelización transforma canales aislados en una operación escalable.",
        ],
      },
    ],
  },
  {
    slug: "desarrollo-y-performance-de-equipos-comerciales",
    title: "De esfuerzos individuales a sistemas de conversión: cómo escalar equipos comerciales",
    excerpt:
      "Claves operativas extraídas de capacitar a más de 1.000 vendedores y closers y liderar más de 2.000 sesiones de coaching comercial.",
    category: "Acquisition & Funnel",
    publishedAt: "2026-09-28",
    readTime: "Lectura ejecutiva · 6 min",
    author: {
      name: "Ronan Lavorato",
      role: "Revenue Growth & Commercial Strategy",
      avatar: "/images/about-portrait.jpg",
    },
    coverImage: "/images/pricing-meadow.jpg",
    coverAlt: "Performance comercial y conversión — Ronan Lavorato",
    seoKeywords: [
      "conversión comercial",
      "capacitación de closers",
      "procesos de ventas y CRM",
    ],
    verifiedMetricBadge: "+1.000 closers capacitados · +2.000 sesiones de coaching",
    sections: [
      {
        heading: "Por qué invertir más en leads no corrige un embudo roto",
        paragraphs: [
          "Cuando una operación comercial se estanca, la reacción más frecuente es exigir más presupuesto publicitario. Sin embargo, al auditar el CRM y las conversaciones reales, la mayor pérdida suele estar en tiempos lentos de contacto, falta de calificación y seguimiento inconsistente.",
          "Sin un proceso definido ni indicadores por etapa, duplicar el flujo de leads solo duplica la ineficiencia y eleva el costo de adquisición.",
        ],
      },
      {
        heading: "Procesos, CRM, psicología de compra y entrenamiento continuo",
        paragraphs: [
          "Escalar un equipo comercial requiere cuatro elementos trabajando juntos: etapas claras en el CRM, criterios objetivos de calificación, argumentos construidos sobre la psicología real de decisión del comprador y auditoría constante de ejecución.",
          "El coaching comercial basado en datos —tasa de contacto, conversión a reunión, propuesta y cierre— permite profesionalizar el rendimiento del equipo y reducir la dependencia del fundador.",
        ],
      },
    ],
  },
  {
    slug: "adquisicion-rentable-recompra-y-apertura-de-mercados",
    title: "Retención, recompra y expansión: la ecuación que sostiene el crecimiento rentable",
    excerpt:
      "Cómo combinar adquisición eficiente con ciclos automatizados de LTV y criterios sólidos para abrir nuevos mercados internacionales.",
    category: "Retention & LTV",
    publishedAt: "2026-09-12",
    readTime: "Lectura ejecutiva · 6 min",
    author: {
      name: "Ronan Lavorato",
      role: "Revenue Growth & Commercial Strategy",
      avatar: "/images/about-portrait.jpg",
    },
    coverImage: "/images/hero-sky.jpg",
    coverAlt: "Retención, LTV y expansión internacional — Ronan Lavorato",
    seoKeywords: [
      "retención y recompra",
      "optimización de LTV",
      "expansión comercial internacional",
    ],
    verifiedMetricBadge: "+15 mercados · +3M USD en facturación generada",
    sections: [
      {
        heading: "La recompra como motor de margen y capacidad de inversión",
        paragraphs: [
          "En mercados competitivos donde los costos publicitarios suben año tras año, las empresas que solo ganan dinero en la primera transacción ven limitada su capacidad de escalar.",
          "Activar estrategias de lifecycle marketing, segmentación por frecuencia/consumo, reactivación de inactivos y cross-selling eleva el LTV y financia una adquisición mucho más competitiva.",
        ],
      },
      {
        heading: "Qué validar antes de abrir un nuevo mercado",
        paragraphs: [
          "Expandir operaciones a nuevos países requiere más que traducir anuncios: exige validar unit economics locales, logística o entrega, medios de pago, adaptación cultural del proceso de venta y gobernanza de KPIs.",
          "Una estructura comercial ordenada en el mercado principal es la base indispensable para replicar resultados en nuevas geografías sin perder control operativo.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
