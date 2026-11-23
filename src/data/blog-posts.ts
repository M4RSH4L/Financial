export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Budgeting" | "Treasury" | "Strategy";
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
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "the-ultimate-guide-to-budgeting-in-2026",
    title: "The Ultimate Guide to Budgeting in 2026",
    excerpt:
      "In today's fast-paced digital landscape, scalable cloud analytics has transformed how growing teams plan capital, track burn, and forecast revenue.",
    category: "Budgeting",
    publishedAt: "2026-10-14",
    readTime: "6 min read",
    author: {
      name: "Claire Vance",
      role: "Head of Financial Strategy",
      avatar: "/images/avatar-woman.jpg",
    },
    coverImage: "/images/blog-budgeting.jpg",
    coverAlt: "Smiling finance lead reviewing mobile budget metrics outdoors",
    seoKeywords: [
      "business budgeting guide",
      "rolling financial forecast",
      "SaaS expense tracking",
    ],
    sections: [
      {
        heading: "Why Static Annual Budgets Break Down",
        paragraphs: [
          "Traditional spreadsheets freeze assumptions once a year and drift out of date within weeks. As customer acquisition costs and infrastructure usage fluctuate, finance leaders need continuous visibility rather than quarterly post-mortems.",
          "Modern operating budgets connect live bank feeds, payroll, and SaaS subscriptions into a single rolling forecast so leadership can model hiring or expansion scenarios before committing capital.",
        ],
      },
      {
        heading: "Three Pillars of a Resilient Operating Plan",
        paragraphs: [
          "First, separate committed fixed overhead from variable growth spend. When every department tags expenditures consistently, variance reviews take minutes instead of days.",
          "Second, establish automated threshold alerts at 75% and 90% of category allocations. Early warnings prevent surprise end-of-quarter overruns and empower department heads to adjust mid-cycle.",
          "Third, review unit economics monthly alongside cash runway. Combining revenue cohort retention with real-time burn rate turns finance into a strategic partner across the organization.",
        ],
      },
    ],
  },
  {
    slug: "how-to-build-an-emergency-fund-without-feeling-deprived",
    title: "How to Build an Emergency Fund Without Feeling Deprived",
    excerpt:
      "An operational reserve is your safety net when unexpected expenses arrive—from supply chain shifts to sudden equipment or market changes.",
    category: "Treasury",
    publishedAt: "2026-09-28",
    readTime: "5 min read",
    author: {
      name: "Marcus Reid",
      role: "Treasury Lead",
      avatar: "/images/avatar-man.jpg",
    },
    coverImage: "/images/blog-emergency.jpg",
    coverAlt: "Smiling woman along a sunlit coastal highway symbolizing financial freedom",
    seoKeywords: [
      "emergency cash reserve",
      "treasury liquidity management",
      "business runway buffer",
    ],
    sections: [
      {
        heading: "Automating Liquidity Without Slowing Growth",
        paragraphs: [
          "Building a cash buffer often fails when teams treat reserves as an afterthought. By sweeping a fixed percentage of weekly net collections into a dedicated reserve account, liquidity compounds quietly alongside daily operations.",
          "Rather than imposing abrupt spending freezes, consistent micro-allocations protect working capital while preserving momentum on high-ROI initiatives.",
        ],
      },
      {
        heading: "Sizing Your Target Reserve",
        paragraphs: [
          "Most agile companies target three to six months of core operating obligations—covering payroll, hosting, and essential vendor contracts. High-seasonality businesses benefit from extending toward six months ahead of slower quarters.",
          "With automated cash-flow projections inside Catalis, teams can visualize exact runway coverage and test downside scenarios effortlessly.",
        ],
      },
    ],
  },
  {
    slug: "the-5-most-common-financial-mistakes-businesses-make",
    title: "The 5 Most Common Financial Mistakes Businesses Make",
    excerpt:
      "Many promising companies stumble not because they lack great products or customers, but because blind spots in cash timing erode their margins.",
    category: "Strategy",
    publishedAt: "2026-09-12",
    readTime: "7 min read",
    author: {
      name: "Claire Vance",
      role: "Head of Financial Strategy",
      avatar: "/images/avatar-woman.jpg",
    },
    coverImage: "/images/blog-mistakes.jpg",
    coverAlt: "Two smiling business founders walking outdoors in camel jackets",
    seoKeywords: [
      "common business financial mistakes",
      "cash flow timing",
      "SaaS unit economics",
    ],
    sections: [
      {
        heading: "Confusing Revenue Recognition with Cash Flow",
        paragraphs: [
          "Booked annual contracts look impressive on paper, yet delayed invoice collection or upfront delivery costs can still squeeze operating cash. Always track net cash conversion alongside top-line bookings.",
          "Automated aging reminders and clear payment terms eliminate silent working-capital leaks before they compound.",
        ],
      },
      {
        heading: "Letting Unmonitored Subscriptions Multiply",
        paragraphs: [
          "Decentralized purchasing speeds up teams, but duplicate tools and unused seats quietly drain thousands per month. Centralizing spend visibility surfaces redundancies immediately.",
          "Pairing clear approval workflows with real-time reporting keeps teams fast while protecting gross margins.",
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
