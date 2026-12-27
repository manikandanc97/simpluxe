export interface ServiceSeoData {
  title: string;
  description: string;
  showcaseDescription: string;
  heading: string;
  relatedServiceIds: string[];
}

export const SERVICE_DESCRIPTIONS = {
  websites:
    "Custom website design and development in Udumalpet and Tamil Nadu, focused on fast performance, clear customer journeys and easy content updates.",
  webApps:
    "Custom web application development in Coimbatore and Tamil Nadu for portals, dashboards, internal tools and workflow integrations.",
  ecommerce:
    "Custom e-commerce development in Tiruppur and Tamil Nadu for fast storefronts, practical checkout, payments and inventory workflows.",
  mobileApps:
    "Mobile app design and development across Tamil Nadu for iOS and Android, including offline workflows, device features and store release support.",
  saas:
    "SaaS product development in Coimbatore and Tamil Nadu for subscription platforms with billing, permissions and multi-tenant foundations.",
  branding:
    "Brand identity design in Udumalpet and Tamil Nadu, covering logo systems, practical visual guidelines and production-ready digital assets.",
  uiUx:
    "UI/UX design in Tiruppur and Tamil Nadu for web and mobile products, including user flows, prototypes, design systems and Figma handoff.",
  customSoftware:
    "Custom software development in Udumalpet, Tiruppur, Coimbatore and across Tamil Nadu for workflows, integrations and system modernization.",
} as const;

const SERVICE_SEO: Record<string, ServiceSeoData> = {
  websites: {
    title: "Custom Website Development in Udumalpet, Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.websites,
    showcaseDescription:
      "Each site is structured around what your visitors need to understand first, built with responsive Next.js templates, clean technical SEO, and optional CMS editing so your team can update content confidently.",
    heading: "Custom website development",
    relatedServiceIds: ["branding", "ui-ux"],
  },
  "web-apps": {
    title: "Web Application Development Company in Tamil Nadu · Coimbatore",
    description: SERVICE_DESCRIPTIONS.webApps,
    showcaseDescription:
      "We map your roles, data model, and approval steps before writing code, replacing scattered spreadsheets with structured web software your team and customers can use every day.",
    heading: "Web application development company in Tamil Nadu",
    relatedServiceIds: ["custom-software", "ui-ux"],
  },
  ecommerce: {
    title: "E-commerce Development in Tiruppur, Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.ecommerce,
    showcaseDescription:
      "From product discovery and mobile cart UX to gateway setup (Razorpay, UPI, or Stripe where supported), we build online stores tailored to how you manage orders and inventory.",
    heading: "Custom e-commerce development",
    relatedServiceIds: ["websites", "web-apps"],
  },
  "mobile-apps": {
    title: "Mobile App Development in Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.mobileApps,
    showcaseDescription:
      "Using shared React Native and Expo foundations where appropriate, we cover interface design, API integration, local offline caching, and App Store or Google Play submission preparation.",
    heading: "Mobile app development",
    relatedServiceIds: ["ui-ux", "custom-software"],
  },
  saas: {
    title: "SaaS Product Development in Coimbatore, Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.saas,
    showcaseDescription:
      "We help product teams design tenant isolation, role-based access, onboarding flows, and subscription billing foundations so new features remain maintainable as usage grows.",
    heading: "SaaS product development",
    relatedServiceIds: ["web-apps", "custom-software"],
  },
  branding: {
    title: "Brand Identity Design in Udumalpet, Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.branding,
    showcaseDescription:
      "You receive cohesive logo marks, colour and typography specifications, and practical usage guidelines ready for websites, product interfaces, pitch decks, and print collateral.",
    heading: "Brand identity design",
    relatedServiceIds: ["websites", "ui-ux"],
  },
  "ui-ux": {
    title: "UI/UX Design Services in Tiruppur, Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.uiUx,
    showcaseDescription:
      "We turn complex workflows into clear screen layouts, clickable Figma prototypes, and reusable component libraries so engineering teams can implement designs accurately.",
    heading: "UI/UX design for digital products",
    relatedServiceIds: ["web-apps", "mobile-apps"],
  },
  "custom-software": {
    title: "Custom Software Development in Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.customSoftware,
    showcaseDescription:
      "When off-the-shelf tools cannot match your operational rules, we design APIs, relational databases, and staged migration plans documented around your team's long-term ownership.",
    heading: "Custom software development",
    relatedServiceIds: ["web-apps", "saas"],
  },
};

export const SERVICE_SEO_SECTION_COPY = {
  faqEyebrow: "Service questions",
  faqTitle: "Frequently asked questions",
  faqDescription:
    "Straightforward answers about scope, delivery and the technical decisions behind this service.",
  relatedEyebrow: "Continue exploring",
  relatedTitle: "Related services and next steps",
  relatedDescription:
    "Compare complementary capabilities, review selected work or tell us what you are planning.",
  creationsLabel: "View our creations",
  connectLabel: "Discuss your project",
  serviceAreaLinks: [
    { label: "Udumalpet", href: "/locations/udumalpet" },
    { label: "Tiruppur", href: "/locations/tiruppur" },
    { label: "Coimbatore", href: "/locations/coimbatore" },
  ],
  guides: [
    { label: "Website cost guide (Tamil Nadu)", href: "/insights/business-website-cost-tamilnadu" },
    { label: "Website for Tiruppur textile businesses", href: "/insights/website-for-tiruppur-textile-businesses" },
    { label: "Website vs Instagram vs WhatsApp", href: "/insights/website-vs-instagram-vs-whatsapp-udumalpet" },
  ],
} as const;

interface ServiceComparisonData {
  eyebrow: string;
  title: string;
  description: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
  guideLink?: {
    label: string;
    href: string;
  };
}

const SERVICE_COMPARISONS: Partial<Record<string, ServiceComparisonData>> = {
  websites: {
    eyebrow: "Comparison",
    title: "Business website vs custom web application",
    description:
      "Choose a website when visitors mainly read, evaluate, and enquire. Choose a web application when users log in to manage data or run workflows.",
    headers: ["Factor", "Business Website", "Web Application"],
    rows: [
      ["Primary goal", "Present services, build trust, and capture enquiries", "Run daily workflows, portals, or customer accounts"],
      ["User access", "Mostly public pages for any visitor", "Authenticated login with role-based permissions"],
      ["Data & backend", "Static/CMS content and enquiry forms", "Relational database, APIs, and business rules"],
      ["Typical examples", "Company site, catalogue, RFQ site, portfolio", "CRM, B2B ordering portal, job-work dashboard"],
    ],
    guideLink: {
      label: "Read our business website cost guide for Tamil Nadu",
      href: "/insights/business-website-cost-tamilnadu",
    },
  },
  "web-apps": {
    eyebrow: "Comparison",
    title: "Web application vs business website",
    description:
      "Understanding the boundary helps keep phase one focused and avoids paying for software complexity you do not need yet.",
    headers: ["Factor", "Business Website", "Web Application"],
    rows: [
      ["Primary goal", "Information, search visibility, and lead generation", "Interactive operations, dashboards, and automation"],
      ["Interactivity", "Forms, search, and content navigation", "CRUD workflows, approvals, filters, and reporting"],
      ["Maintenance", "Occasional content and dependency updates", "Ongoing feature evolution, monitoring, and access control"],
      ["Best fit", "Service firms, exporters, retail brands, portfolios", "Operations teams, SaaS products, dealer networks"],
    ],
    guideLink: {
      label: "Compare website types in our Tamil Nadu guide",
      href: "/insights/business-website-cost-tamilnadu",
    },
  },
  "mobile-apps": {
    eyebrow: "Comparison",
    title: "Cross-platform (React Native / Expo) vs separate native apps",
    description:
      "Most business and MVP apps launch faster and stay easier to maintain with a shared codebase; separate native builds fit specialized hardware demands.",
    headers: ["Factor", "Cross-Platform (React Native / Expo)", "Separate Native (Swift + Kotlin)"],
    rows: [
      ["Codebase", "One shared TypeScript codebase for iOS and Android", "Two separate codebases maintained independently"],
      ["Maintenance", "Single team ships aligned features to both platforms", "Parallel updates and testing for iOS and Android"],
      ["Device features", "Covers camera, GPS, biometrics, push, and offline SQLite", "Best for deep OS-level APIs, heavy AR, or custom codecs"],
      ["Over-the-air updates", "Eligible JS and asset fixes via Expo EAS Update", "All changes go through app store release cycles"],
    ],
    guideLink: {
      label: "Explore our web and mobile services in Coimbatore",
      href: "/locations/coimbatore",
    },
  },
};

export function getServiceComparison(serviceId: string) {
  return SERVICE_COMPARISONS[serviceId];
}

export function getServiceSeo(serviceId: string) {
  return SERVICE_SEO[serviceId];
}
