import { SmartphoneIcon } from "@animateicons/react/lucide/smartphone-icon";
import { COMMON } from "../../common";
import { SITE } from "../../site";
import type { ServiceData } from "@/types/service";
import { SERVICE_DESCRIPTIONS } from "../service-seo";

export const MOBILE_APPS_SERVICE: ServiceData = {
  id: "mobile-apps",
  number: "04",
  name: COMMON.serviceNames.mobileApps,
  category: COMMON.categories.clientInterface,
  icon: SmartphoneIcon,
  outcome: "Useful mobile experiences built for real-world customers.",
  shortTagline:
    "Native-like mobile experiences that engage users and drive growth.",
  deliverables: [
    "Cross-platform architecture (React Native / Flutter)",
    "Native iOS & Android compilation",
    "Offline local SQLite database sync",
    "Biometric auth (FaceID / Fingerprint)",
    "Push notification pipelines (APNs / FCM)",
    "In-App Purchases & store subscriptions",
    "Camera, GPS & hardware sensor access",
    "Dark / Light adaptive native theme",
    "Deep linking & universal routing",
    "Apple App Store & Google Play publishing",
    "Over-The-Air (OTA) continuous updates",
  ],
  tabLabel: COMMON.serviceNames.mobileAppsFilter,
  headline: {
    normal: "Native-grade mobile applications built for ",
    highlight: "daily user engagement.",
  },
  description: SERVICE_DESCRIPTIONS.mobileApps,
  stats: [
    { value: "Cross-platform", label: COMMON.labels.iosAndroid },
    { value: "Offline-first", label: "Local SQLite sync" },
    { value: "Fluid", label: "Native transitions" },
  ],
  whatWeBuildSubtitle:
    "Cross-platform and native mobile apps engineered for production scale.",
  whatWeBuild: [
    {
      title: "iOS & Android Consumer Apps",
      description:
        "Feature-packed mobile apps with polished navigation, haptics, and social feeds.",
      bgColor: "bg-rose-50",
      iconColor: "text-rose-600",
    },
    {
      title: "Enterprise Field Tools",
      description:
        "Offline-first inspection, logistics, and data collection apps for field teams.",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
    },
    {
      title: "On-Demand & Geolocation",
      description:
        "Live GPS tracking, real-time driver/customer coordination, and push alerts.",
      bgColor: "bg-amber-50",
      iconColor: "text-amber-600",
    },
    {
      title: "Health & Habit Trackers",
      description:
        "Sensory feedback, device biometric security (Face ID), and localized notifications.",
      bgColor: "bg-emerald-50",
      iconColor: "text-emerald-600",
    },
  ],
  perfectFor: [
    {
      title: "Founders launching a mobile MVP",
      desc: "Reaching both iPhone and Android users with a single, unified codebase.",
      icon: "smartphone",
    },
    {
      title: "Operations & Logistics teams",
      desc: "Equipping remote or on-field personnel with offline-capable tools.",
      icon: "truck",
    },
    {
      title: "Community & Social networks",
      desc: "Supporting timely updates and chat where those features fit the product.",
      icon: "users",
    },
    {
      title: "FinTech & Secure services",
      desc: "Meeting strict mobile biometric, pin encryption, and telemetry standards.",
      icon: "shield",
    },
  ],
  techStackSummary:
    "One shared codebase for iOS and Android, with tools for app builds and releases.",
  techStack: [
    { slug: "reactnative", purpose: "Shared iOS and Android app" },
    { slug: "expo", purpose: "App builds, updates and releases" },
    { slug: "typescript", purpose: "Reliable mobile app code" },
    { slug: "supabase", purpose: "App data, sign-in and file storage" },
  ],
  faqs: [
    {
      question: "How much does a mobile app cost to build?",
      // TODO(owner): Add approved mobile app starting price range once confirmed.
      answer:
        `We quote mobile apps based on the required screens, device capabilities, and backend services rather than a one-size-fits-all rate. Pricing is shaped by cross-platform versus native requirements, offline sync, push notifications, GPS or camera usage, authentication, and backend API work. A mobile project quote covers UX flows, app UI design, iOS and Android development, API integration, QA testing, and store submission preparation. Share your app idea and core user flows through Start a project or email ${SITE.email} and we will prepare an estimate and quote.`,
    },
    {
      question: "How long does a mobile app build take?",
      // TODO(owner): Add approved mobile app week range once confirmed.
      answer:
        "We deliver mobile apps in scoped milestones confirmed after discovery, separate from external app-store review times. Build duration is shaped by screen count, offline storage and sync complexity, hardware integrations, backend readiness, and testing turnaround. Included stages cover prototype review, app engineering, real-device testing, store listing preparation, and release submission support. Share your requirements through Start a project so we can send a milestone plan and quote.",
    },
    {
      question:
        "Do you build separate apps for iOS and Android or one codebase?",
      answer:
        "We evaluate React Native, Expo and platform-specific development against the app's device features, performance needs and release requirements before recommending an architecture.",
    },
    {
      question: "Can the app work when the user has no internet connection?",
      answer:
        "Where offline use is required, we can design local storage and synchronization around the app's data sensitivity and conflict-resolution needs.",
    },
    {
      question:
        "Do you handle the Apple App Store and Google Play approval process?",
      answer:
        "We can prepare signing, store assets and submissions, then respond to review feedback. Final approval remains with Apple or Google.",
    },
    {
      question: "How do updates work after the app is live in the stores?",
      answer:
        "Eligible JavaScript and asset updates may be delivered through Expo EAS Update. Native changes and updates covered by store policies still require a new store submission.",
    },
  ],
  relatedWorkUrl: "/creations?service=mobile-apps",
  mockup: {
    type: "mobile",
    title: "Simpluxe Mobile Native Hub",
    badge: COMMON.labels.iosAndroid,
    subtitle: "Cross-platform mobile app concept",
    image: {
      publicId: "simpluxe/services/Mobile-App_tviiaz",
      version: "1791116453",
      width: 1536,
      height: 1024,
      alt: "A collection of polished mobile app screens for fitness, grocery and travel experiences",
    },
  },
};
