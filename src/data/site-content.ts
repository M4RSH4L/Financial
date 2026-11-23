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
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  icon: "wallet" | "trending" | "layers" | "globe";
}

export interface FeatureCardItem {
  id: string;
  kicker: string;
  title: string;
  description: string;
  widgetType: "expenses" | "radial" | "security" | "transactions";
}

export interface CoreFeatureItem {
  id: string;
  title: string;
  description: string;
  icon: "barChart" | "smartphone" | "fileSpreadsheet";
  href: string;
}

export interface PricingPlan {
  id: string;
  name: string;
  monthlyPrice: number;
  description: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: "Catalis",
  tagline: "From Strategy to Success",
  legalName: "Catalis Financial Technologies Inc.",
  defaultTitle: "Catalis – Scalable Financial Analytics & Operations Platform",
  titleTemplate: "%s | Catalis",
  defaultDescription:
    "Easily adapt to changes and scale your financial operations with Catalis. Real-time analytics, automated workflows, and transparent reporting.",
  keywords: [
    "financial analytics",
    "SaaS finance platform",
    "automated expense tracking",
    "real-time reporting",
    "business cash flow management",
    "Catalis",
  ],
  locale: "en_US",
  contactEmail: "hello@catalis.app",
  contactPhone: "+1 (415) 890-4310",
  officeLocation: "548 Market Street, San Francisco, CA",
  ogImage: "/images/hero-sky.jpg",
} as const;

export const NAVIGATION = {
  primaryLinks: [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about" },
    { label: "Pricing", href: "/pricing" },
    { label: "Contact", href: "/contact" },
  ] satisfies NavLinkItem[],
  pagesMenu: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
    { label: "Licensing & Guide", href: "/licensing" },
  ] satisfies NavLinkItem[],
  cta: {
    label: "Get Started",
    href: "/contact",
  },
} as const;

export const HERO_CONTENT = {
  kicker: "From Strategy to Success",
  headlinePrefix: "Build and",
  headlineItalic: "Growth",
  headlineSuffix: "with Scalable Tools",
  subtitle:
    "Easily adapt to changes and scale your operations with our flexible infrastructure, designed to support your business growth.",
  primaryCta: { label: "Get Started", href: "/contact" },
  secondaryCta: { label: "Learn More", href: "/features" },
  backdropImage: "/images/hero-sky.jpg",
  backdropAlt: "Clear cerulean sky over soft white cumulus clouds",
} as const;

export const ABOUT_CONTENT = {
  kicker: "About us",
  statement:
    "We are passionate about empowering individuals and businesses to take control of their finances and achieve their financial goals.",
  portraitImage: "/images/about-portrait.jpg",
  portraitAlt:
    "Founder smiling outdoors in a cream fleece jacket under a sunlit blue sky",
  stats: [
    {
      id: "reporting-reduction",
      value: 80,
      suffix: "%",
      label: "Reduction in reporting time.",
    },
    {
      id: "monthly-savings",
      value: 70,
      prefix: "$",
      suffix: "k",
      label: "Savings per month (approx)",
    },
    {
      id: "billing-hours",
      value: 99,
      suffix: "%",
      label: "Increase in billing hours",
    },
  ] satisfies StatMetric[],
} as const;

export const BENEFITS_CONTENT = {
  kicker: "Benefits",
  headline: "Make payment easy, simplify your finance",
  subtitle:
    "Easily adapt to changes and scale your operations with our flexible infrastructure, designed to support your business growth.",
  backdropImage: "/images/hero-sky.jpg",
  cta: { label: "Get Started", href: "/contact" },
  items: [
    {
      id: "budgeting",
      title: "Budgeting and expense tracking",
      description:
        "Take control of your finances with our intuitive budgeting and expense-tracking solution. Easily manage your income.",
      icon: "wallet",
    },
    {
      id: "investment",
      title: "Investment management",
      description:
        "Monitor capital allocation across departments with live cash-flow forecasts and automated variance alerts.",
      icon: "trending",
    },
    {
      id: "digital-transformation",
      title: "The digital transformation journey",
      description:
        "Integrates modern financial workflows into all areas of your business, fundamentally improving how teams operate.",
      icon: "layers",
    },
    {
      id: "market-expansion",
      title: "Market expansion strategy",
      description:
        "Identify and enter new markets with multi-currency unit economics designed to increase customer base and revenue.",
      icon: "globe",
    },
  ] satisfies BenefitItem[],
} as const;

export const FEATURES_CONTENT = {
  kicker: "Features",
  headlinePrefix: "Empowering and",
  headlineItalic: "strengthening",
  headlineSuffix: "your financial success",
  subtitle:
    "Our platform provides advanced tools and insights to help you manage, grow, and secure your financial assets.",
  cta: { label: "Learn More", href: "/features" },
  cards: [
    {
      id: "intuitive-ui",
      kicker: "Clean interface",
      title: "Intuitive user interface",
      description:
        "User-friendly design for effortless navigation and usability across every finance workflow.",
      widgetType: "expenses",
    },
    {
      id: "automated-processes",
      kicker: "Faster",
      title: "Automated processes",
      description:
        "Streamlined reconciliation workflows to increase efficiency and eliminate repetitive manual tasks.",
      widgetType: "radial",
    },
    {
      id: "secure-transactions",
      kicker: "Secure",
      title: "Secure transactions",
      description:
        "Safeguard your treasury with end-to-end encrypted transactions and real-time anomaly detection.",
      widgetType: "security",
    },
    {
      id: "advanced-security",
      kicker: "Trusted features",
      title: "Advanced security features",
      description:
        "Protect enterprise data with role-based access control and SOC-2 ready audit protocols.",
      widgetType: "transactions",
    },
  ] satisfies FeatureCardItem[],
} as const;

export const CORE_FEATURES_CONTENT = {
  kicker: "Core features",
  headlinePrefix: "Core features that set us apart from the",
  headlineItalic: "competition",
  subtitle:
    "Explore our standout features designed to deliver exceptional performance and value, distinguishing us from the competition.",
  items: [
    {
      id: "real-time-analytics",
      title: "Real-time analytics",
      description:
        "Gain actionable insights with our real-time analytics feature and live executive dashboards.",
      icon: "barChart",
      href: "/features#analytics",
    },
    {
      id: "mobile-accessibility",
      title: "Mobile accessibility",
      description:
        "Manage approvals and inspect cash balances on the go with our responsive mobile platform.",
      icon: "smartphone",
      href: "/features#mobile",
    },
    {
      id: "customizable-reports",
      title: "Customizable reports",
      description:
        "Streamline your month-end close with automated board reports and scheduled CSV exports.",
      icon: "fileSpreadsheet",
      href: "/features#reports",
    },
  ] satisfies CoreFeatureItem[],
} as const;

export const PRICING_CONTENT = {
  kicker: "Pricing",
  headlinePrefix: "Simple, transparent",
  headlineItalic: "pricing",
  subtitle: "Choose a plan that fits your business needs and budget.",
  backdropImage: "/images/pricing-meadow.jpg",
  backdropAlt: "Clear summer sky above green meadows and terracotta rooftops",
  annualDiscountPercent: 20,
  plans: [
    {
      id: "starter",
      name: "Starter Plan",
      monthlyPrice: 50,
      description: "Essential cash-flow visibility for lean teams.",
      features: [
        "Basic financial analytics tools",
        "Up to 3 user accounts",
        "Real-time exchange rate monitoring",
        "Monthly financial reports",
        "Email support",
      ],
      ctaLabel: "Get Started",
      ctaHref: "/contact?plan=starter",
    },
    {
      id: "growth",
      name: "Growth Plan",
      monthlyPrice: 90,
      description: "Automated workflows for scaling finance teams.",
      highlighted: true,
      features: [
        "Advanced financial analytics tools",
        "Up to 10 user accounts",
        "Real-time exchange rate monitoring",
        "Custom monthly financial reports",
        "Priority email support",
      ],
      ctaLabel: "Get Started",
      ctaHref: "/contact?plan=growth",
    },
    {
      id: "scale",
      name: "Scale Plan",
      monthlyPrice: 150,
      description: "Full forecasting and unlimited seat governance.",
      features: [
        "Advanced analytics with forecasting tools",
        "Unlimited user accounts",
        "Real-time exchange rate monitoring with alerts",
        "Custom and exportable financial reports",
        "Dedicated support via email and chat",
      ],
      ctaLabel: "Get Started",
      ctaHref: "/contact?plan=scale",
    },
  ] satisfies PricingPlan[],
} as const;

export const TESTIMONIALS_CONTENT = {
  kicker: "Testimonials",
  headlinePrefix: "What our",
  headlineItalic: "clients",
  headlineSuffix: "are saying",
  subtitle:
    "Finance leaders rely on Catalis to simplify reporting cycles and unify multi-entity operations.",
  items: [
    {
      id: "t1",
      quote:
        "Catalis cut our monthly close from six days to under eight hours. With automated reconciliation and live burn metrics, our team finally plans proactively.",
      name: "Jaxson Baptista",
      role: "VP of Finance",
      company: "Lunoxinc",
      avatar: "/images/avatar-man.jpg",
    },
    {
      id: "t2",
      quote:
        "Replacing fragmented spreadsheets with Catalis gave every department head real-time budget clarity without sacrificing treasury security.",
      name: "Elena Rostova",
      role: "Head of Operations",
      company: "Northwind Labs",
      avatar: "/images/avatar-woman.jpg",
    },
    {
      id: "t3",
      quote:
        "We saved over $70k per month by spotting duplicate SaaS contracts and FX slippage in our very first week using Catalis alerts.",
      name: "Davis Vetrovs",
      role: "CFO",
      company: "Vespera Cloud",
      avatar: "/images/avatar-man.jpg",
    },
    {
      id: "t4",
      quote:
        "Board reporting used to consume an entire weekend. Now our executive summaries export cleanly in one click with verifiable audit trails.",
      name: "Talan Press",
      role: "Finance Director",
      company: "Meridian Bio",
      avatar: "/images/avatar-woman.jpg",
    },
    {
      id: "t5",
      quote:
        "The interface feels effortless for non-finance managers while still delivering deep multi-currency forecasting for our controllers.",
      name: "Jaydon Siphron",
      role: "Controller",
      company: "Kestrel Systems",
      avatar: "/images/avatar-man.jpg",
    },
  ] satisfies TestimonialItem[],
} as const;

export const BLOG_SECTION_CONTENT = {
  kicker: "Blog and articles",
  headlinePrefix: "Discover the latest",
  headlineItalic: "blogs",
  subtitle:
    "Practical frameworks for modern budgeting, treasury resilience, and operational forecasting.",
} as const;

export const JOIN_CTA_CONTENT = {
  kicker: "Join Us",
  headlinePrefix: "Achieve operational excellence with",
  headlineItalic: "Catalis",
  subtitle:
    "Founded by data experts, we create cutting-edge SaaS analytics platforms tailored for businesses of all sizes.",
  cta: { label: "Get Started", href: "/contact" },
  backdropImage: "/images/pricing-meadow.jpg",
  backdropAlt: "Sunlit mountain village under bright blue skies",
} as const;

export const FOOTER_CONTENT = {
  newsletterTitle: "Subscribe to our newsletter",
  newsletterPlaceholder: "Enter your email",
  newsletterButton: "Get Started",
  columns: [
    {
      heading: "Product",
      links: [
        { label: "Home", href: "/" },
        { label: "Features", href: "/features" },
        { label: "Pricing", href: "/pricing" },
        { label: "Real-Time Analytics", href: "/features#analytics" },
        { label: "Security", href: "/features#security" },
      ],
    },
    {
      heading: "Company",
      links: [
        { label: "About Us", href: "/about" },
        { label: "Blog", href: "/blog" },
        { label: "Contact", href: "/contact" },
        { label: "Book a Demo", href: "/contact?topic=demo" },
        { label: "Licensing", href: "/licensing" },
      ],
    },
    {
      heading: "Resources",
      links: [
        { label: "Budgeting Guide", href: "/blog/the-ultimate-guide-to-budgeting-in-2026" },
        { label: "Emergency Reserves", href: "/blog/how-to-build-an-emergency-fund-without-feeling-deprived" },
        { label: "Financial Mistakes", href: "/blog/the-5-most-common-financial-mistakes-businesses-make" },
        { label: "All Articles", href: "/blog" },
      ],
    },
  ],
} as const;

export const PRICING_FAQS: FaqItem[] = [
  {
    question: "Can I switch plans or adjust seats at any time?",
    answer:
      "Yes. You can upgrade, downgrade, or add team seats at any moment from your workspace billing settings. Changes are prorated automatically.",
  },
  {
    question: "What is included in real-time exchange rate monitoring?",
    answer:
      "Catalis tracks live FX rates across 40+ currencies, automatically normalizing multi-entity transactions and alerting your team to threshold shifts.",
  },
  {
    question: "Do you offer annual billing discounts?",
    answer:
      "Yes. Switching to annual billing applies an automatic 20% discount across Starter, Growth, and Scale plans.",
  },
  {
    question: "How is my financial data secured?",
    answer:
      "All records are encrypted in transit via TLS 1.3 and at rest using AES-256, paired with granular role-based access controls and full audit logs.",
  },
];
