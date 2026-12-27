import { COMMON } from "./common";
import { SITE } from "./site";

export type LocationSlug = "udumalpet" | "tiruppur" | "coimbatore";

interface LocationLink {
  href: string;
  label: string;
  description: string;
}

interface LocationCard extends LocationLink {
  number: string;
  title: string;
}

interface LocationFaq {
  question: string;
  answer: string;
}

export interface LocationPageData {
  slug: LocationSlug;
  city: string;
  seoTitle: string;
  metaDescription: string;
  eyebrow: string;
  heading: string;
  heroDescription: string;
  overview: {
    eyebrow: string;
    title: string;
    description: string;
    details: readonly {
      label: string;
      value: string;
    }[];
  };
  whoItIsFor: {
    eyebrow: string;
    title: string;
    description: string;
    segments: readonly {
      title: string;
      description: string;
    }[];
  };
  capabilities: {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly LocationCard[];
  };
  approach: {
    eyebrow: string;
    title: string;
    description: string;
    steps: readonly {
      number: string;
      title: string;
      description: string;
    }[];
  };
  links: readonly LocationLink[];
  faqs: readonly LocationFaq[];
}

export const LOCATION_PAGE_COPY = {
  resourcesEyebrow: (city: string) => `${city.toUpperCase()} RESOURCES`,
  resourcesTitle: "Plan the right next step",
  resourcesDescription:
    "Explore our core development services and practical local guidance, or start with a direct project conversation.",
  resourcesAriaLabel: (city: string) => `${city} services and resources`,
  resourcesServiceTag: "Service",
  resourcesGuideTag: "Guide",
  resourcesCtaBadge: "Direct conversation",
  resourcesMeta: (city: string) => `Curated for ${city} teams · Services, guide & direct enquiry`,
  faqEyebrow: (city: string) => `${city.toUpperCase()} FAQ`,
  faqTitle: (city: string) =>
    `Questions about building with Simpluxe in ${city}`,
  faqDescription: (city: string) =>
    `Clear answers for ${city} teams planning a website, web application, or mobile app project.`,
  startProject: COMMON.actions.startProject,
  exploreCapabilities: "Explore capabilities",
  studioBadge: "Simpluxe Studio",
  studioSummary: (city: string) =>
    `Direct strategy, design, and full-stack engineering tailored for ${city} businesses.`,
  deliveryTitle: (city: string) => `${city} · Transparent Delivery`,
  deliveryDescription:
    "Clear milestones, working previews, and predictable handover at every stage.",
} as const;

export const LOCATIONS: readonly LocationPageData[] = [
  {
    slug: "udumalpet",
    city: "Udumalpet",
    seoTitle: "Software & Website Development Company in Udumalpet · Simpluxe",
    metaDescription:
      "Simpluxe Technologies is a custom software and website development company headquartered in Udumalpet, building fast websites, web applications, and mobile apps for Udumalpet and Pollachi businesses.",
    eyebrow: "UDUMALPET SOFTWARE STUDIO",
    heading: "Software & Website Development Company in Udumalpet",
    heroDescription:
      "Headquartered in Kanakkampalayam, Simpluxe works directly with Udumalpet and Pollachi businesses to build fast websites, web applications, mobile apps, and practical business software.",
    overview: {
      eyebrow: "LOCAL TEAM, DIRECT COLLABORATION",
      title: "Digital products shaped around how local businesses actually work",
      description:
        "From a first in-person discussion to launch and ongoing improvements, our Udumalpet team keeps strategy, design, and engineering closely connected. We translate day-to-day business needs into fast, maintainable digital systems without agency layers.",
      details: [
        { label: "Studio", value: "Kanakkampalayam, Udumalpet" },
        { label: "Working area", value: "Udumalpet & Pollachi" },
        { label: "Consultation", value: "In person or remote" },
      ],
    },
    whoItIsFor: {
      eyebrow: "LOCAL BUSINESSES WE SERVE",
      title: "Built for Udumalpet and Pollachi owners who need dependable digital systems",
      description:
        "Most local enquiries start with a practical need: being found clearly on Google, organizing enquiries beyond WhatsApp chats, or replacing manual spreadsheets with reliable software.",
      segments: [
        {
          title: "Construction, interiors & architecture firms",
          description:
            "Portfolio-led websites that organize completed projects, services, and enquiry forms so prospective clients can evaluate work before calling.",
        },
        {
          title: "Local retailers, handicrafts & tourism operators",
          description:
            "Mobile-first websites and online catalogues that showcase products, tour packages, locations, and direct enquiry or booking paths.",
        },
        {
          title: "Clinics, schools & professional services",
          description:
            "Structured informational sites with clear service pages, timings, contact routes, and easy content updates for staff.",
        },
        {
          title: "Agro-based & small manufacturing units",
          description:
            "Product specification catalogues, enquiry dashboards, and internal web tools that reduce repetitive manual tracking.",
        },
      ],
    },
    capabilities: {
      eyebrow: "WHAT WE BUILD LOCALLY",
      title: "Websites, web applications, and mobile apps for growing businesses",
      description:
        "Focused digital services for local brands and service teams that need dependable technology without unnecessary complexity.",
      items: [
        {
          number: "01",
          title: "Business websites",
          description:
            "Fast, mobile-first company websites that clearly present services, build trust, and turn local searches into qualified enquiries.",
          href: "/expertise/web-development",
          label: "Explore website development",
        },
        {
          number: "02",
          title: "Web applications & portals",
          description:
            "Internal tools, CRM views, dashboards, and workflow software designed around the way your team handles operations and customer work.",
          href: "/expertise/web-application-development",
          label: "Explore web applications",
        },
        {
          number: "03",
          title: "Mobile apps for iOS & Android",
          description:
            "Cross-platform mobile apps for customer access, field teams, and service workflows built with React Native and Expo.",
          href: "/expertise/mobile-app-development",
          label: "Explore mobile app development",
        },
      ],
    },
    approach: {
      eyebrow: "NEARBY WHEN IT MATTERS",
      title: "A clear path from local consultation to launch",
      description:
        "Being based in Udumalpet makes face-to-face discovery easy while our documented engineering process keeps every decision, milestone, and handover transparent.",
      steps: [
        {
          number: "01",
          title: "Understand the business",
          description:
            "We discuss your customers, current workflow, content, and commercial goals before recommending a website, web app, or mobile app.",
        },
        {
          number: "02",
          title: "Design the right scope",
          description:
            "We define the essential pages, features, integrations, and delivery milestones without inflating the build.",
        },
        {
          number: "03",
          title: "Build, preview, and hand over",
          description:
            "You receive working previews, a production-ready launch, and documented handover of agreed deliverables.",
        },
      ],
    },
    links: [
      {
        href: "/expertise/web-development",
        label: "Website development services",
        description: "Fast, mobile-first websites for local businesses and brands.",
      },
      {
        href: "/expertise/web-application-development",
        label: "Web application development",
        description: "Dashboards, portals, and workflow systems for Tamil Nadu teams.",
      },
      {
        href: "/expertise/mobile-app-development",
        label: "Mobile app development",
        description: "Cross-platform iOS and Android apps with store release support.",
      },
      {
        href: "/insights/website-vs-instagram-vs-whatsapp-udumalpet",
        label: "Website vs Instagram vs WhatsApp",
        description: "A practical channel guide for small businesses in Udumalpet.",
      },
      {
        href: "/connect",
        label: "Start a project in Udumalpet",
        description: "Discuss your requirements directly with our local studio.",
      },
    ],
    faqs: [
      {
        question: "Is Simpluxe Technologies based in Udumalpet?",
        answer:
          "Yes. Simpluxe Technologies is headquartered at 5/227 A, Saradhamani Layout, Near KVS Colony, Kanakkampalayam, Udumalpet, Tamil Nadu 642126. We work with businesses in Udumalpet, Pollachi, Tiruppur, Coimbatore, and remote clients.",
      },
      {
        question: "Can we meet in person to discuss our project?",
        answer:
          "Yes. In-person consultations can be arranged in Udumalpet when suitable. We can also run discovery, reviews, and project updates remotely for faster coordination.",
      },
      {
        question: "What can you build for an Udumalpet business?",
        answer:
          "We build business websites, e-commerce stores, web applications, mobile apps, customer portals, internal dashboards, and custom workflow software based on the goals and operating needs of the business.",
      },
      {
        question: "How do we get a cost estimate for a website or app in Udumalpet?",
        answer:
          `Share your pages, required features, content readiness, and goals through our project form or email ${SITE.email}. We review the scope and send a written estimate without requiring a budget range upfront.`,
      },
    ],
  },
  {
    slug: "tiruppur",
    city: "Tiruppur",
    seoTitle: "Website Development Company in Tiruppur · Simpluxe",
    metaDescription:
      "Simpluxe Technologies is a website development company serving Tiruppur textile exporters, garment manufacturers, and B2B brands with export-ready websites, e-commerce stores, web portals, and mobile apps.",
    eyebrow: "WEBSITE & DIGITAL ENGINEERING FOR TIRUPPUR",
    heading: "Website Development Company in Tiruppur",
    heroDescription:
      "Export-ready websites, B2B buyer portals, e-commerce stores, and mobile apps built for Tiruppur's textile, knitwear, apparel, and manufacturing ecosystem.",
    overview: {
      eyebrow: "BUILT FOR TEXTILE & APPAREL",
      title: "Digital systems that help Tiruppur businesses win buyer trust and operate cleanly",
      description:
        "International and domestic buyers judge suppliers online before sending an RFQ. We help Tiruppur exporters, garment units, and D2C brands organize product categories, certifications, and enquiry flows into fast web platforms.",
      details: [
        { label: "Industry focus", value: "Textile, knitwear & apparel" },
        { label: "Customer journeys", value: "B2B buyers, RFQ & D2C orders" },
        { label: "Operations", value: "Catalog, inventory & workflow" },
      ],
    },
    whoItIsFor: {
      eyebrow: "WHO THIS IS FOR IN TIRUPPUR",
      title: "Tailored for garment, textile, and industrial teams across Tiruppur",
      description:
        "We focus on clarity for buyers and practicality for your internal team, whether you sell wholesale containers or direct-to-consumer apparel.",
      segments: [
        {
          title: "Garment exporters & buying houses",
          description:
            "Corporate websites structured around fabric categories, MOQ, compliance certifications, factory capabilities, and direct RFQ forms.",
        },
        {
          title: "Knitwear & fabric manufacturers",
          description:
            "Searchable B2B product catalogues and private buyer portals that reduce back-and-forth over WhatsApp attachments and PDFs.",
        },
        {
          title: "D2C apparel & retail brands",
          description:
            "Fast mobile-first e-commerce storefronts with variant management, payment gateway integration, and straightforward order tracking.",
        },
        {
          title: "Job-work, dyeing & unit operators",
          description:
            "Internal web applications and mobile tools for tracking production stages, sample requests, inventory, and team approvals.",
        },
      ],
    },
    capabilities: {
      eyebrow: "TIRUPPUR CAPABILITIES",
      title: "From export-ready websites to B2B portals and mobile apps",
      description:
        "Each solution is structured around the audience, product depth, internal process, and growth stage of your Tiruppur business.",
      items: [
        {
          number: "01",
          title: "Export-ready business websites",
          description:
            "Fast corporate websites that present product categories, production capacity, certifications, and structured RFQ paths to global buyers.",
          href: "/expertise/web-development",
          label: "Explore website development",
        },
        {
          number: "02",
          title: "B2B portals & web applications",
          description:
            "Searchable product catalogs, gated buyer access, quote workflows, and role-based web applications for repeat business operations.",
          href: "/expertise/web-application-development",
          label: "Explore web applications",
        },
        {
          number: "03",
          title: "Mobile apps for teams & buyers",
          description:
            "Cross-platform iOS and Android apps for field updates, catalogue browsing, sample approvals, or customer ordering.",
          href: "/expertise/mobile-app-development",
          label: "Explore mobile app development",
        },
      ],
    },
    approach: {
      eyebrow: "FROM SAMPLE TO SYSTEM",
      title: "Engineering around products, buyers, and production workflows",
      description:
        "We begin with the commercial journey and operational reality, then design the smallest clear system that can support today's work and tomorrow's growth.",
      steps: [
        {
          number: "01",
          title: "Map buyers and enquiry flow",
          description:
            "We identify buyer questions, catalog structure, RFQ requirements, team roles, and manual bottlenecks before writing code.",
        },
        {
          number: "02",
          title: "Prototype the catalogue or workflow",
          description:
            "We shape navigation, product presentation, dashboards, and mobile responsiveness so stakeholders can review early.",
        },
        {
          number: "03",
          title: "Launch for real operations",
          description:
            "The final website or system is tested for mobile speed, SEO structure, content updates, and practical team adoption.",
        },
      ],
    },
    links: [
      {
        href: "/expertise/web-development",
        label: "Website development services",
        description: "Company websites and export-ready catalogues built for buyers.",
      },
      {
        href: "/expertise/web-application-development",
        label: "Web application development",
        description: "B2B portals, dashboards, and operational web apps.",
      },
      {
        href: "/expertise/mobile-app-development",
        label: "Mobile app development",
        description: "Cross-platform mobile apps for field and customer workflows.",
      },
      {
        href: "/insights/website-for-tiruppur-textile-businesses",
        label: "Websites for Tiruppur textile businesses",
        description: "What a buyer-ready Tiruppur website should include.",
      },
      {
        href: "/connect",
        label: "Discuss a Tiruppur project",
        description: "Share your website, catalogue, or workflow requirements.",
      },
    ],
    faqs: [
      {
        question: "Do you build websites for Tiruppur textile exporters?",
        answer:
          "Yes. As a website development company serving Tiruppur, we build export-ready websites that present product categories, production capabilities, certifications, quality processes, and structured RFQ forms for domestic and international buyers.",
      },
      {
        question: "Does a Tiruppur garment business need an e-commerce site or a catalogue website?",
        answer:
          "Manufacturers and exporters handling bulk orders or custom specifications usually start with a structured catalogue and RFQ form. D2C and retail brands selling fixed-price products benefit from a full e-commerce storefront with online checkout.",
      },
      {
        question: "Can you build a private B2B catalog, web portal, or mobile app?",
        answer:
          "Yes. Depending on the workflow, we can build searchable B2B catalogs, protected buyer portals, quote workflows, sample tracking web apps, and cross-platform mobile apps for iOS and Android.",
      },
      {
        question: "How do we start a website project in Tiruppur?",
        answer:
          `Share your product categories, goals, and reference sites through our project form or email ${SITE.email}. We review your requirement and provide a scoped proposal and estimate before development begins.`,
      },
    ],
  },
  {
    slug: "coimbatore",
    city: "Coimbatore",
    seoTitle: "Website, Web App & Mobile App Development Company in Coimbatore · Simpluxe",
    metaDescription:
      "Simpluxe Technologies is a website, web application, and mobile app development company serving Coimbatore startups, SaaS founders, and industrial businesses.",
    eyebrow: "WEBSITE, WEB APP & MOBILE APP ENGINEERING · COIMBATORE",
    heading: "Website, Web App & Mobile App Development Company in Coimbatore",
    heroDescription:
      "Fast business websites, scalable Next.js web applications, and cross-platform mobile apps engineered for Coimbatore startups, SaaS founders, and industrial teams.",
    overview: {
      eyebrow: "FROM FIRST WEBSITE TO SCALABLE PRODUCT",
      title: "Product thinking, interface design, and full-stack execution",
      description:
        "Whether you need a conversion-focused company website, a custom web application for daily operations, or a mobile app for iOS and Android, we combine UX design and engineering into one focused delivery process.",
      details: [
        { label: "Partners", value: "Startups, SaaS & industrial firms" },
        { label: "Core stack", value: "Next.js, TypeScript & React Native" },
        { label: "Delivery", value: "Websites, MVPs & modernization" },
      ],
    },
    whoItIsFor: {
      eyebrow: "WHO WE WORK WITH IN COIMBATORE",
      title: "Built for Coimbatore founders, service firms, and engineering teams",
      description:
        "Coimbatore combines strong manufacturing heritage with a growing software and startup ecosystem. We tailor each engagement to the stage of the business rather than selling bloated packages.",
      segments: [
        {
          title: "Founders launching a SaaS MVP or mobile app",
          description:
            "Product discovery, UI/UX prototyping, web platforms, and cross-platform iOS/Android mobile apps built on maintainable foundations.",
        },
        {
          title: "Engineering & industrial manufacturers",
          description:
            "Technical company websites, distributor portals, quotation tools, and internal dashboards that replace fragmented spreadsheets.",
        },
        {
          title: "Established service & B2B companies",
          description:
            "Fast, SEO-structured business websites that explain complex capabilities clearly and route enquiries directly to your sales team.",
        },
        {
          title: "Operations & field-service teams",
          description:
            "Role-based web applications and offline-capable mobile apps for inspections, order updates, approvals, and customer communication.",
        },
      ],
    },
    capabilities: {
      eyebrow: "COIMBATORE CAPABILITIES",
      title: "Websites, web applications, and mobile apps under one team",
      description:
        "From a company website or founder's first validated release to enterprise workflow modernization, we align scope, design, and engineering quality.",
      items: [
        {
          number: "01",
          title: "Website development in Coimbatore",
          description:
            "Responsive Next.js business websites designed for clarity, technical SEO, fast mobile load speeds, and easy content updates.",
          href: "/expertise/web-development",
          label: "Explore website development",
        },
        {
          number: "02",
          title: "Web application development",
          description:
            "Custom portals, operational dashboards, SaaS platforms, API integrations, and internal workflow tools built with React and TypeScript.",
          href: "/expertise/web-application-development",
          label: "Explore web applications",
        },
        {
          number: "03",
          title: "Mobile app development in Coimbatore",
          description:
            "Cross-platform iOS and Android apps built with React Native and Expo, including offline workflows, API sync, and store release support.",
          href: "/expertise/mobile-app-development",
          label: "Explore mobile app development",
        },
      ],
    },
    approach: {
      eyebrow: "ENGINEERING WITH PRODUCT CONTEXT",
      title: "A disciplined route from requirement to production release",
      description:
        "We reduce uncertainty early, establish the technical foundation deliberately, and ship in reviewable increments so founders and business owners can make informed decisions.",
      steps: [
        {
          number: "01",
          title: "Validate the product scope",
          description:
            "We clarify users, core jobs, business rules, integrations, and technical risks before shaping the release plan.",
        },
        {
          number: "02",
          title: "Design the experience and architecture",
          description:
            "UX flows, interface patterns, data boundaries, and APIs are aligned into a coherent foundation.",
        },
        {
          number: "03",
          title: "Ship, test, and hand over cleanly",
          description:
            "We deliver working previews, harden the production release, and hand over agreed code, docs, and deployment assets.",
        },
      ],
    },
    links: [
      {
        href: "/expertise/web-development",
        label: "Website development services",
        description: "Performance-focused company websites for Coimbatore businesses.",
      },
      {
        href: "/expertise/web-application-development",
        label: "Web application development",
        description: "Custom portals, dashboards, and workflow software across Tamil Nadu.",
      },
      {
        href: "/expertise/mobile-app-development",
        label: "Mobile app development",
        description: "iOS and Android apps using React Native and Expo.",
      },
      {
        href: "/insights/business-website-cost-tamilnadu",
        label: "Website cost in Tamil Nadu",
        description: "Understand what shapes a realistic project scope and estimate.",
      },
      {
        href: "/connect",
        label: "Discuss a Coimbatore project",
        description: "Share your website, web app, or mobile app requirement.",
      },
    ],
    faqs: [
      {
        question: "Are you a website development company serving Coimbatore?",
        answer:
          "Yes. Simpluxe Technologies works with Coimbatore businesses to design and build fast, mobile-first corporate websites, landing pages, and e-commerce sites using Next.js and clean technical SEO.",
      },
      {
        question: "Do you offer mobile app development in Coimbatore for iOS and Android?",
        answer:
          "Yes. We build cross-platform mobile apps for iOS and Android using React Native and Expo, covering UI/UX design, API integration, offline caching where required, and App Store or Google Play submission preparation.",
      },
      {
        question: "Do you work with Coimbatore startups on custom web apps and SaaS MVPs?",
        answer:
          "Yes. We help founders define the first useful release, design the user experience, choose a maintainable architecture with Next.js, React, and TypeScript, and build a production-ready web application or SaaS MVP.",
      },
      {
        question: "Can one team handle UI/UX design and full-stack development?",
        answer:
          "Yes. Simpluxe combines product discovery, UI/UX design, frontend development, backend engineering, and launch support so experience and implementation decisions stay aligned throughout delivery.",
      },
    ],
  },
] as const;

export function getLocationPath(slug: LocationSlug) {
  return `/locations/${slug}` as const;
}

export function getLocationBySlug(slug: string) {
  return LOCATIONS.find((location) => location.slug === slug);
}
