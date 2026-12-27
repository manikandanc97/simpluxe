import { COMMON } from "./common";
import type { Project } from "@/types/project";

// projects
const baseProject = {
  year: "2025",
};

export const PROJECTS: Project[] = [
  // ─── 01. WEBSITES (Live Client Projects) ───────────────────────────────────
  
  {
    ...baseProject,
    id: "proj-valparai",
    number: "01",
    name: "Valparai Wanderer Tours",
    domain: "valparaiwanderertours.com",
    serviceType: COMMON.serviceNames.websites,
    category: "Travel & Tourism · Tour Booking Platform",
    businessType: "Travel & Tourism",
    problem: "Needed a structured digital presence to present tour packages and make enquiries easy on mobile.",
    solution: "Built a responsive Next.js tour website organized for quick package browsing and direct customer enquiries.",
    // TODO(owner): Add real, approved outcome for Valparai Wanderer Tours if verified.
    url: "https://valparaiwanderertours.com",
    previewImage: {
      publicId: "simpluxe/projects/website/valparaiwanderertours_pdqd4p.png",
      version: "1792149016",
      width: 1903,
      height: 8539,
    },
    showcaseImages: {
      desktop: {
        publicId: "simpluxe/projects/website/valparaiwanderertours_pbcgyi.png",
        version: "1791037414",
        width: 2560,
        height: 1230,
      },
      mobile: {
        publicId: "simpluxe/projects/website/valparai-mobile_gjwd7r.jpg",
        version: "1791038711",
        width: 1115,
        height: 2215,
      },
    },
    result: "Explore More.",
    stack: [COMMON.technology.nextjs, COMMON.technology.tailwind, COMMON.technology.typescript],
  },
  {
    ...baseProject,
    id: "proj-grn",
    number: "02",
    name: "GRN Construction",
    domain: "grnconstruction.in",
    serviceType: COMMON.serviceNames.websites,
    category: "Architecture & Construction · Brand Website",
    businessType: "Architecture & Construction",
    problem: "Needed a clear online portfolio to present construction capabilities and build trust with prospective clients.",
    solution: "Built a fast, mobile-first Next.js brand website featuring service details, visual showcases, and direct enquiry routes.",
    // TODO(owner): Add real, approved outcome for GRN Construction if verified.
    url: "https://grnconstruction.in",
    previewImage: {
      publicId: "simpluxe/projects/website/grnconstruction_pswfwe.png",
      version: "1792149018",
      width: 1903,
      height: 11144,
    },
    showcaseImages: {
      desktop: {
        publicId: "simpluxe/projects/website/grn_sddfdk.png",
        version: "1791037413",
        width: 2560,
        height: 1231,
      },
      mobile: {
        publicId: "simpluxe/projects/website/grn-mobile_tmmhdr.jpg",
        version: "1791039401",
        width: 1014,
        height: 2012,
      },
    },
    result: "Built on Trust.",
    stack: [COMMON.technology.nextjs, COMMON.technology.tailwind, COMMON.technology.typescript],
  },
  {
    ...baseProject,
    id: "proj-viha",
    number: "03",
    name: "Viha Handicrafts",
    domain: "vihahandicrafts.com",
    serviceType: COMMON.serviceNames.websites,
    category: "E-Commerce & Heritage · Artisan Showcase",
    businessType: "Handicrafts & Retail",
    problem: "Needed a clean online showcase to present artisan products clearly to buyers browsing on phones and desktops.",
    solution: "Built a responsive Next.js website structured around product discovery, visual presentation, and enquiry flows.",
    // TODO(owner): Add real, approved outcome for Viha Handicrafts if verified.
    url: "https://vihahandicrafts.com",
    previewImage: {
      publicId: "simpluxe/projects/website/vihahandicrafts_ilul4w.png",
      version: "1792149010",
      width: 1903,
      height: 9433,
    },
    showcaseImages: {
      desktop: {
        publicId: "simpluxe/projects/website/vihahandicrafts_jmxorj.png",
        version: "1791037414",
        width: 2560,
        height: 1230,
      },
      mobile: {
        publicId: "simpluxe/projects/website/viha-mobile_ubkrpm.jpg",
        version: "1791039401",
        width: 1085,
        height: 2154,
      },
    },
    result: "Artisan Showcase",
    stack: [COMMON.technology.nextjs, COMMON.technology.tailwind, COMMON.technology.typescript],
  },
  {
    ...baseProject,
    id: "proj-vizha",
    number: "04",
    name: "Vizha Stories",
    domain: "vizhastories.in",
    serviceType: COMMON.serviceNames.websites,
    category: "Event Management · Premium Planners",
    businessType: "Event Management",
    problem: "Needed a cohesive web presence to organize event planning services and visual work for prospective clients.",
    solution: "Built a mobile-first Next.js brand website with clear service presentation and straightforward enquiry access.",
    // TODO(owner): Add real, approved outcome for Vizha Stories if verified.
    url: "https://vizhastories.in",
    previewImage: {
      publicId: "simpluxe/projects/website/vizhastories_whmgzr.png",
      version: "1792149005",
      width: 1903,
      height: 8831,
    },
    showcaseImages: {
      desktop: {
        publicId: "simpluxe/projects/website/vizhastories_vrslce.png",
        version: "1791037410",
        width: 2560,
        height: 1230,
      },
      mobile: {
        publicId: "simpluxe/projects/website/vizha-mobile_vrak8f.jpg",
        version: "1791039399",
        width: 1240,
        height: 2460,
      },
    },
    result: "Made Timeless.",
    stack: [COMMON.technology.nextjs, COMMON.technology.tailwind, COMMON.technology.typescript],
  },

  // ─── 02. WEB APPLICATIONS ──────────────────────────────────────────────────
  {
    ...baseProject,
    id: "proj-simpluxe-crm",
    number: "05",
    name: "Simpluxe CRM",
    domain: "crm.simpluxe.in",
    serviceType: COMMON.serviceNames.webAppsFilter,
    category: "Customer Relationship Management · Sales & Pipeline",
    businessType: "Internal Product / Sales Operations",
    problem: "Needed a single workspace to track incoming leads, deals, and login-protected sales pipeline stages.",
    solution: "Built a custom Next.js and Supabase web application with dedicated Dashboard, Leads, Deals, and Login modules.",
    // TODO(owner): Add real, approved outcome for Simpluxe CRM if verified.
    year: "2026",
    url: "https://crm.simpluxe.in",
    previewImage: {
      publicId: "simpluxe/projects/web-apps/simpluxe-crm/dashboard.png",
      version: "1798364807",
      width: 1920,
      height: 911,
    },
    galleryImages: [
      {
        label: "Dashboard",
        publicId: "simpluxe/projects/web-apps/simpluxe-crm/dashboard.png",
        version: "1798364807",
        width: 1920,
        height: 911,
      },
      {
        label: "Leads",
        publicId: "simpluxe/projects/web-apps/simpluxe-crm/leads.png",
        version: "1798364808",
        width: 1920,
        height: 911,
      },
      {
        label: "Deals",
        publicId: "simpluxe/projects/web-apps/simpluxe-crm/deals.png",
        version: "1798364807",
        width: 1920,
        height: 911,
      },
      {
        label: "Login",
        publicId: "simpluxe/projects/web-apps/simpluxe-crm/login.png",
        version: "1798364809",
        width: 1920,
        height: 911,
      },
    ],
    result: "CRM Platform",
    stack: [
      COMMON.technology.nextjs,
      COMMON.technology.tailwind,
      COMMON.technology.typescript,
      COMMON.technology.nextjsApi,
      COMMON.technology.supabase,
    ],
  },

  // ─── 03. MOBILE APPS ───────────────────────────────────────────────────────
  {
    ...baseProject,
    id: "proj-grn-app",
    number: "06",
    name: "GRN Construction App",
    domain: "grnconstruction.in",
    serviceType: COMMON.serviceNames.mobileAppsFilter,
    category: "Architecture & Construction Mobile App",
    businessType: "Architecture & Construction",
    problem: "Needed a mobile companion experience supporting construction workflows with intermittent connectivity.",
    solution: "Planned React Native and Supabase mobile application with offline sync architecture (currently marked Coming Soon).",
    // TODO(owner): Confirm launch status and approved outcome for GRN Construction App.
    url: "https://grnconstruction.in",
    result: COMMON.status.comingSoon,
    stack: [COMMON.technology.reactNative, COMMON.technology.supabase, COMMON.labels.offlineSync],
  },
];

export const FILTER_SERVICES = [
  { id: "websites", label: COMMON.serviceNames.websites, icon: "globe", serviceType: COMMON.serviceNames.websites },
  { id: "web-apps", label: COMMON.serviceNames.webAppsFilter, icon: "grid", serviceType: COMMON.serviceNames.webAppsFilter },
  { id: "mobile-apps", label: COMMON.serviceNames.mobileAppsFilter, icon: "smartphone", serviceType: COMMON.serviceNames.mobileAppsFilter },
] as const;

// selected-work
// work
export const WORK_CONTROLS_COPY = {
  allProjects: "All",
  searchProjects: "Search projects...",
  searchProjects2: "Search projects",
  clearSearch: "Clear search",
  latestFirst: "Latest First",
  oldestFirst: "Oldest First",
  alphabetical: "Alphabetical",
} as const;

export const WORK_HERO_COPY = {
  engineeredDigitalProductsFor: "Software Engineering & ",
  modernBusinesses: "Digital Products Portfolio.",
  fromHighConversionWebsitesToComplex: "Explore selected websites, web applications and mobile product work by Simpluxe.",
} as const;

// pages
export const WORK_VIEW_COPY = {
  noProjectsFoundMatchingYourCriteria: "No projects found matching your criteria.",
  resetFilters: "Reset Filters",
  visitSite: "Visit Site",
  closeDialog: "Close dialog",
  previewComingSoon: "Preview coming soon",
  previewAlt: (name: string) => `${name} website preview`,
  screenAlt: (name: string, label: string) => `${name} — ${label}`,
  screensGroupLabel: (name: string) => `${name} screens`,
  liveDemo: "Live Demo",
  openInNewTab: (name: string) => `Open ${name} in new tab`,
  caseStudiesEyebrow: "Case-study overview",
  caseStudiesTitle: "How each build is structured",
  caseStudiesDescription:
    "A crawlable summary of our published websites, web applications, and mobile work, including business context, problem, build scope, stack, and live link.",
  labelBusinessType: "Business type",
  labelProblem: "Problem",
  labelBuilt: "What was built",
  labelTech: "Tech",
  labelOutcome: "Outcome",
  labelLiveLink: "Live link",
} as const;
