export interface ServiceSeoData {
  title: string;
  description: string;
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
    heading: "Custom website development",
    relatedServiceIds: ["branding", "ui-ux"],
  },
  "web-apps": {
    title: "Web Application Development in Coimbatore, Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.webApps,
    heading: "Web application development",
    relatedServiceIds: ["custom-software", "ui-ux"],
  },
  ecommerce: {
    title: "E-commerce Development in Tiruppur, Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.ecommerce,
    heading: "Custom e-commerce development",
    relatedServiceIds: ["websites", "web-apps"],
  },
  "mobile-apps": {
    title: "Mobile App Development in Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.mobileApps,
    heading: "Mobile app development",
    relatedServiceIds: ["ui-ux", "custom-software"],
  },
  saas: {
    title: "SaaS Product Development in Coimbatore, Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.saas,
    heading: "SaaS product development",
    relatedServiceIds: ["web-apps", "custom-software"],
  },
  branding: {
    title: "Brand Identity Design in Udumalpet, Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.branding,
    heading: "Brand identity design",
    relatedServiceIds: ["websites", "ui-ux"],
  },
  "ui-ux": {
    title: "UI/UX Design Services in Tiruppur, Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.uiUx,
    heading: "UI/UX design for digital products",
    relatedServiceIds: ["web-apps", "mobile-apps"],
  },
  "custom-software": {
    title: "Custom Software Development in Tamil Nadu",
    description: SERVICE_DESCRIPTIONS.customSoftware,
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
} as const;

export function getServiceSeo(serviceId: string) {
  return SERVICE_SEO[serviceId];
}
