import { LayoutDashboardIcon } from "@animateicons/react/lucide/layout-dashboard-icon";
import { COMMON } from "../../common";
import { SITE } from "../../site";
import type { ServiceData } from "@/types/service";
import { SERVICE_DESCRIPTIONS } from "../service-seo";

export const WEB_APPS_SERVICE: ServiceData = {
  id: "web-apps",
  number: "02",
  name: COMMON.serviceNames.webApplications,
  category: COMMON.categories.clientInterface,
  icon: LayoutDashboardIcon,
  outcome: "Focused software built around how your business actually works.",
  shortTagline:
    "Scalable, secure and high-performance web apps tailored to your business needs.",
  deliverables: [
    "Requirements analysis",
    "Information architecture",
    COMMON.serviceNames.uiUx,
    "Frontend development",
    "Backend & API development",
    "Database architecture",
    "Authentication & User roles",
    "Third-party integrations",
    "Performance optimization",
    "Testing & QA",
    "Deployment & DevOps",
  ],
  tabLabel: COMMON.serviceNames.webApplicationsTitle,
  headline: {
    normal: "Software built around how ",
    highlight: "your business actually works.",
  },
  description: SERVICE_DESCRIPTIONS.webApps,
  stats: [
    { value: "Fullstack", label: "Next.js & TypeScript" },
    { value: "Custom", label: "Dedicated workflows" },
    { value: "Modular", label: "Scalable architecture" },
  ],
  whatWeBuildSubtitle:
    "Practical web application solutions for real business needs.",
  whatWeBuild: [
    {
      title: "Business Platforms",
      description: "Custom platforms for complex operations.",
      bgColor: "bg-accent-soft",
      iconColor: "text-chart-2",
    },
    {
      title: "Customer Portals",
      description: "Secure and intuitive user experiences.",
      bgColor: "bg-accent-soft",
      iconColor: "text-primary",
    },
    {
      title: "Internal Tools",
      description: "Streamline your team's daily operations.",
      bgColor: "bg-chart-4/10",
      iconColor: "text-chart-4",
    },
    {
      title: "CRM Systems",
      description: "Manage customers, sales and workflows.",
      bgColor: "bg-chart-3/10",
      iconColor: "text-chart-3",
    },
  ],
  perfectFor: [
    {
      title: "Startups building a product",
      desc: "Getting from concept to a production-ready web application quickly.",
      icon: "rocket",
    },
    {
      title: "SMBs digitizing operations",
      desc: "Replacing fragile spreadsheets with automated operational web tools.",
      icon: "building",
    },
    {
      title: "Enterprises needing custom solutions",
      desc: "Tailored platforms that fit proprietary internal compliance and workflows.",
      icon: "shield",
    },
    {
      title: "Existing businesses upgrading systems",
      desc: "Modernizing legacy web systems with modern React & Next.js architectures.",
      icon: "refresh",
    },
  ],
  techStackSummary:
    "The essentials for dashboards, customer portals and everyday business workflows.",
  techStack: [
    { slug: "nextjs", purpose: "App screens and server logic" },
    { slug: "typescript", purpose: "Reliable application code" },
    { slug: "tailwindcss", purpose: "Consistent, responsive interfaces" },
    { slug: "supabase", purpose: "Database, sign-in and file storage" },
    { slug: "vercel", purpose: "App hosting and deployment" },
  ],
  faqs: [
    {
      question: "How much does a custom web application cost?",
      // TODO(owner): Add approved web application starting price range once confirmed.
      answer:
        `We quote custom web applications based on the workflows, user roles, and backend systems defined during discovery. Final cost is shaped by screen count, authentication and permission rules, database complexity, third-party API integrations, and reporting requirements. A web application quote covers workflow mapping, UI/UX design, frontend and backend engineering, database setup, QA testing, deployment, and agreed documentation handover. Share your process and core features through Start a project or email ${SITE.email} and we will estimate and quote the build.`,
    },
    {
      question: "How long does a web application project take?",
      // TODO(owner): Add approved web application week range once confirmed.
      answer:
        "We plan web application delivery in reviewable phases confirmed before development starts. Timeline is affected by the number of user workflows, external system integrations, data migration needs, security requirements, and feedback speed. Included phases cover technical discovery, interface prototypes, iterative builds with working previews, testing, and production rollout. Send your workflow brief through Start a project so we can outline realistic milestones and send a quote.",
    },
    {
      question: "Can you integrate with our existing software?",
      answer:
        "We assess available APIs, data formats and security constraints before confirming an integration approach with existing systems.",
    },
    {
      question: "Can you build role-based dashboards?",
      answer:
        "Role-based access, audit trails and tenant isolation can be designed where required by the product scope and security model.",
    },
    {
      question: "Do you provide maintenance and support after launch?",
      answer:
        "Post-launch support and ongoing maintenance are agreed separately, including coverage, response expectations and included work.",
    },
  ],
  relatedWorkUrl: "/creations?service=web-apps",
  mockup: {
    type: "dashboard",
    title: "SIMPLUXE Cloud Workspace",
    badge: "Live Dashboard",
    subtitle: "Enterprise RBAC & KPI analytics",
    image: {
      publicId: "simpluxe/services/web-application_v8iwnt",
      version: "1791111610",
      width: 1672,
      height: 941,
      alt: "A responsive CRM web application dashboard with analytics, projects and customer data",
    },
  },
};
