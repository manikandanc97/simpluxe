import { COMMON } from "./common";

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
    "Explore relevant capabilities and practical guidance, or start with a direct project conversation.",
  resourcesAriaLabel: (city: string) => `${city} services and resources`,
  faqEyebrow: (city: string) => `${city.toUpperCase()} FAQ`,
  faqTitle: (city: string) =>
    `Questions about building with Simpluxe in ${city}`,
  faqDescription: (city: string) =>
    `Clear answers for ${city} teams planning a website, application, or custom software project.`,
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
    seoTitle: "Software & Web Development Company in Udumalpet · Simpluxe",
    metaDescription:
      "Simpluxe Technologies is a custom software and web development studio headquartered in Udumalpet, building fast websites, mobile apps, and custom business software.",
    eyebrow: "UDUMALPET SOFTWARE STUDIO",
    heading: "Software & Web Development Company in Udumalpet",
    heroDescription:
      "Headquartered in Kanakkampalayam, Simpluxe works directly with Udumalpet and Pollachi businesses to build polished websites, e-commerce stores, and practical business software.",
    overview: {
      eyebrow: "LOCAL TEAM, DIRECT COLLABORATION",
      title: "Digital products shaped around how local businesses actually work",
      description:
        "From a first in-person discussion to launch and ongoing improvements, our Udumalpet team keeps strategy, design, and engineering closely connected. We translate day-to-day business needs into fast, maintainable digital systems.",
      details: [
        { label: "Studio", value: "Kanakkampalayam, Udumalpet" },
        { label: "Working area", value: "Udumalpet & Pollachi" },
        { label: "Consultation", value: "In person or remote" },
      ],
    },
    capabilities: {
      eyebrow: "WHAT WE BUILD LOCALLY",
      title: "Websites, commerce, and automation for growing businesses",
      description:
        "Focused digital services for retailers, professional firms, manufacturers, educators, and ambitious local brands that need dependable technology without unnecessary complexity.",
      items: [
        {
          number: "01",
          title: "Business websites",
          description:
            "Fast, mobile-first company websites that clearly present services, build trust, and turn local searches into qualified enquiries.",
          href: "/expertise/web-development",
          label: "Explore web development",
        },
        {
          number: "02",
          title: "E-commerce storefronts",
          description:
            "Structured online catalogs and stores with straightforward product discovery, checkout, and day-to-day content management.",
          href: "/expertise/ecommerce-development",
          label: "Explore e-commerce",
        },
        {
          number: "03",
          title: "Custom business software",
          description:
            "Internal tools, dashboards, and workflow automation designed around the way your team handles operations and customer work.",
          href: "/expertise/custom-software-development",
          label: "Explore custom software",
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
            "We discuss your customers, current workflow, content, and commercial goals before recommending a solution.",
        },
        {
          number: "02",
          title: "Design the right scope",
          description:
            "We define the essential pages, features, integrations, and delivery milestones without inflating the build.",
        },
        {
          number: "03",
          title: "Build and improve",
          description:
            "You receive working previews, a production-ready launch, and a clear route for future enhancements.",
        },
      ],
    },
    links: [
      {
        href: "/connect",
        label: "Start a project in Udumalpet",
        description: "Discuss your requirements directly with our local studio.",
      },
      {
        href: "/expertise/web-development",
        label: "Website development",
        description: "Performance-focused websites for businesses and brands.",
      },
      {
        href: "/expertise/custom-software-development",
        label: "Custom software development",
        description: "Purpose-built systems for business workflows.",
      },
      {
        href: "/insights/website-vs-instagram-vs-whatsapp-udumalpet",
        label: "Website vs Instagram vs WhatsApp",
        description: "A practical guide for small businesses in Udumalpet.",
      },
    ],
    faqs: [
      {
        question: "Is Simpluxe Technologies based in Udumalpet?",
        answer:
          "Yes. Simpluxe Technologies is headquartered in Kanakkampalayam, Udumalpet. We work with businesses in Udumalpet, Pollachi, and nearby areas as well as remote clients.",
      },
      {
        question: "Can we meet in person to discuss our project?",
        answer:
          "Yes. In-person consultations can be arranged in Udumalpet when suitable. We can also run discovery, reviews, and project updates remotely for faster coordination.",
      },
      {
        question: "What can you build for an Udumalpet business?",
        answer:
          "We build business websites, e-commerce stores, mobile apps, customer portals, internal dashboards, and custom workflow software based on the goals and operating needs of the business.",
      },
      {
        question: "Do you support websites and software after launch?",
        answer:
          "Launch assistance and ongoing maintenance can be included in the project agreement or arranged through a separate support plan with clearly defined coverage and response expectations.",
      },
    ],
  },
  {
    slug: "tiruppur",
    city: "Tiruppur",
    seoTitle: "Web & Custom Software Development in Tiruppur · Simpluxe",
    metaDescription:
      "Custom B2B portals, export-ready websites, and workflow software engineered for Tiruppur textile exporters, manufacturers, and growing businesses.",
    eyebrow: "DIGITAL ENGINEERING FOR TIRUPPUR",
    heading: "Web & Custom Software Development in Tiruppur",
    heroDescription:
      "Buyer-ready websites, B2B portals, and workflow software built for Tiruppur's textile, knitwear, apparel, and export-driven business ecosystem.",
    overview: {
      eyebrow: "BUILT FOR TEXTILE & APPAREL",
      title: "Digital systems that help Tiruppur businesses sell and operate better",
      description:
        "We help exporters, manufacturers, and growing apparel companies present capabilities professionally, organize product information, and replace fragmented manual workflows with focused web-based tools.",
      details: [
        { label: "Industry focus", value: "Textile, knitwear & apparel" },
        { label: "Customer journeys", value: "B2B buyers & export enquiries" },
        { label: "Operations", value: "Catalog, inventory & workflow" },
      ],
    },
    capabilities: {
      eyebrow: "TIRUPPUR CAPABILITIES",
      title: "From buyer-facing catalogs to operational software",
      description:
        "Each solution is structured around the audience, product depth, internal process, and growth stage of your textile or manufacturing business.",
      items: [
        {
          number: "01",
          title: "Export-ready company websites",
          description:
            "Fast corporate websites that communicate certifications, production capacity, product categories, and enquiry paths to global buyers.",
          href: "/expertise/web-development",
          label: "Explore website development",
        },
        {
          number: "02",
          title: "B2B portals & buyer catalogs",
          description:
            "Searchable product catalogs, gated buyer experiences, quote workflows, and role-based portals for repeat business relationships.",
          href: "/expertise/web-application-development",
          label: "Explore web applications",
        },
        {
          number: "03",
          title: "Commerce & workflow systems",
          description:
            "E-commerce, inventory views, order tracking, and tailored operational tools that connect customer demand with internal execution.",
          href: "/expertise/ecommerce-development",
          label: "Explore e-commerce",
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
          title: "Map buyers and workflows",
          description:
            "We identify buyer questions, catalog structure, enquiry flow, team roles, and the manual steps creating delays.",
        },
        {
          number: "02",
          title: "Prototype the experience",
          description:
            "We shape navigation, product presentation, dashboards, and operational flows before committing to the full build.",
        },
        {
          number: "03",
          title: "Launch for real operations",
          description:
            "The final system is tested for responsive use, content management, performance, and practical team adoption.",
        },
      ],
    },
    links: [
      {
        href: "/connect",
        label: "Discuss a Tiruppur project",
        description: "Share your buyer, catalog, or workflow requirements.",
      },
      {
        href: "/expertise/web-application-development",
        label: "Web application development",
        description: "B2B portals, dashboards, and operational web apps.",
      },
      {
        href: "/expertise/ecommerce-development",
        label: "E-commerce development",
        description: "Structured catalogs and scalable commerce experiences.",
      },
      {
        href: "/insights/website-for-tiruppur-textile-businesses",
        label: "Websites for textile businesses",
        description: "What a buyer-ready Tiruppur website should include.",
      },
    ],
    faqs: [
      {
        question: "Do you build websites for Tiruppur textile exporters?",
        answer:
          "Yes. We design export-ready websites that can present product categories, production capabilities, certifications, quality processes, and clear enquiry routes for domestic and international buyers.",
      },
      {
        question: "Can you build a private B2B catalog or buyer portal?",
        answer:
          "Yes. Depending on the workflow, we can build searchable catalogs, protected buyer access, quote requests, account-specific information, document sharing, and order or sample tracking features.",
      },
      {
        question: "Can custom software work with our existing ERP or inventory process?",
        answer:
          "Integration feasibility depends on the existing system and available APIs or data access. We assess this during discovery and define a practical integration or staged modernization plan before development begins.",
      },
      {
        question: "Will our team be able to update products and website content?",
        answer:
          "Yes. Where content changes are part of the requirement, we provide a suitable content management workflow so authorized team members can maintain products, capabilities, and company information.",
      },
    ],
  },
  {
    slug: "coimbatore",
    city: "Coimbatore",
    seoTitle: "Custom Software & Web App Development in Coimbatore · Simpluxe",
    metaDescription:
      "Simpluxe Technologies partners with Coimbatore startups and enterprises to design and build scalable Next.js web applications, SaaS MVPs, mobile apps, and UI/UX systems.",
    eyebrow: "PRODUCT ENGINEERING FOR COIMBATORE",
    heading: "Custom Software & Web App Development in Coimbatore",
    heroDescription:
      "A focused engineering partner for Coimbatore startups, SaaS founders, and industrial enterprises moving from product idea to scalable digital platform.",
    overview: {
      eyebrow: "MVP TO SCALE",
      title: "Product thinking, interface design, and full-stack execution",
      description:
        "We combine Next.js, React, TypeScript, backend engineering, and UI/UX into one delivery process. The result is a maintainable product foundation built around real users, business constraints, and the next stage of growth.",
      details: [
        { label: "Partners", value: "Startups, SaaS & enterprises" },
        { label: "Engineering", value: "Next.js, React & TypeScript" },
        { label: "Delivery", value: "MVP, modernization & scale" },
      ],
    },
    capabilities: {
      eyebrow: "COIMBATORE PRODUCT CAPABILITIES",
      title: "Scalable applications for software and industrial teams",
      description:
        "From a founder's first validated release to enterprise workflow modernization, we align product scope, experience design, and engineering quality.",
      items: [
        {
          number: "01",
          title: "SaaS MVPs & platforms",
          description:
            "Focused MVPs with clear user flows, account architecture, subscriptions, dashboards, and a foundation ready for measured growth.",
          href: "/expertise/saas-development",
          label: "Explore SaaS development",
        },
        {
          number: "02",
          title: "Web apps & internal systems",
          description:
            "Responsive portals, operational dashboards, integrations, and custom applications for complex business or engineering workflows.",
          href: "/expertise/web-application-development",
          label: "Explore web applications",
        },
        {
          number: "03",
          title: "Mobile products & UI systems",
          description:
            "Cross-platform mobile experiences and reusable interface systems that keep product behavior consistent across teams and screens.",
          href: "/expertise/mobile-app-development",
          label: "Explore mobile apps",
        },
      ],
    },
    approach: {
      eyebrow: "ENGINEERING WITH PRODUCT CONTEXT",
      title: "A disciplined route from product decision to production release",
      description:
        "We reduce uncertainty early, establish the technical foundation deliberately, and ship in reviewable increments so founders and enterprise stakeholders can make informed decisions.",
      steps: [
        {
          number: "01",
          title: "Validate the product scope",
          description:
            "We clarify users, core jobs, business rules, integrations, and technical risks before shaping the release plan.",
        },
        {
          number: "02",
          title: "Design the system",
          description:
            "UX flows, interface patterns, data boundaries, and architecture are aligned into a coherent product foundation.",
        },
        {
          number: "03",
          title: "Ship, measure, and scale",
          description:
            "We deliver working increments, harden the production release, and prioritize improvements using actual product feedback.",
        },
      ],
    },
    links: [
      {
        href: "/connect",
        label: "Discuss a Coimbatore product",
        description: "Review your MVP, platform, or modernization scope.",
      },
      {
        href: "/expertise/saas-development",
        label: "SaaS product development",
        description: "From focused MVP to production-ready platform.",
      },
      {
        href: "/expertise/mobile-app-development",
        label: "Mobile app development",
        description: "Cross-platform mobile products and connected systems.",
      },
      {
        href: "/insights/business-website-cost-tamilnadu",
        label: "Website cost in Tamil Nadu",
        description: "Understand the factors that shape a realistic budget.",
      },
    ],
    faqs: [
      {
        question: "Do you work with Coimbatore startups on SaaS MVPs?",
        answer:
          "Yes. We help founders define the first useful release, design the product experience, choose a maintainable architecture, and build a production-ready MVP that can evolve with validated demand.",
      },
      {
        question: "What technology do you use for custom web applications?",
        answer:
          "Our typical web application stack includes Next.js, React, TypeScript, suitable backend services, and production databases. The final architecture is selected around product requirements, integrations, scale, and team constraints.",
      },
      {
        question: "Can you modernize an existing enterprise or industrial workflow?",
        answer:
          "Yes. We can assess an existing process or application, identify high-value improvements, and plan a staged modernization covering interfaces, workflows, integrations, and maintainability.",
      },
      {
        question: "Can one team handle UI/UX and full-stack development?",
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
