import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

const developmentEvalSource = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";
const cloudinaryCloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim() || "drdl4pdnx";

const cspHeader = `
    default-src 'self';
    script-src 'self' 'unsafe-inline'${developmentEvalSource} https://va.vercel-scripts.com https://challenges.cloudflare.com https://www.googletagmanager.com;
    connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com https://www.google-analytics.com https://*.google-analytics.com;
    frame-src https://challenges.cloudflare.com https://www.google.com;
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data: https://res.cloudinary.com https://*.googleusercontent.com https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com;
    media-src 'self';
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
`;

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    loader: "custom",
    loaderFile: "./lib/cloudinary-loader.ts",
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 512],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: `/${cloudinaryCloudName}/image/upload/**`,
      },
      {
        protocol: "https",
        hostname: "*.googleusercontent.com",
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/about",
        destination: "/inside",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/connect",
        permanent: true,
      },
      {
        source: "/work",
        destination: "/creations",
        permanent: true,
      },
      {
        source: "/insights/business-website-cost-tamil-nadu",
        destination: "/insights/business-website-cost-tamilnadu",
        permanent: true,
      },
      {
        source: "/insights/how-much-does-a-custom-website-cost-in-india",
        destination: "/insights/business-website-cost-tamilnadu",
        permanent: true,
      },
      {
        source: "/services/:slug",
        destination: "/expertise/:slug",
        permanent: true,
      },
      {
        source: "/services",
        destination: "/expertise",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: cspHeader.replace(/\n/g, ""),
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
    ];
  },
  experimental: {
    serverActions: { bodySizeLimit: "64kb" },
    optimizePackageImports: ["@animateicons/react", "@animateicons/react/lucide", "motion", "motion/react"],
  },
};

import withBundleAnalyzer from "@next/bundle-analyzer";

const analyze = withBundleAnalyzer({
  enabled: process.env.ANALYZE === "true",
});

export default function config(phase: string) {
  // Prevent a production deployment whose lead form cannot deliver submissions.
  if (phase === PHASE_PRODUCTION_BUILD && process.env.VERCEL_ENV === "production") {
    const missing = [
      !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() && "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
      !process.env.TURNSTILE_SECRET_KEY?.trim() && "TURNSTILE_SECRET_KEY",
      !process.env.ZOHO_SMTP_HOST?.trim() && "ZOHO_SMTP_HOST",
      !process.env.ZOHO_SMTP_USER?.trim() && "ZOHO_SMTP_USER",
      !process.env.ZOHO_SMTP_PASSWORD?.trim() && "ZOHO_SMTP_PASSWORD",
      !process.env.ZOHO_TEAM_EMAIL?.trim() && "ZOHO_TEAM_EMAIL",
    ].filter(Boolean);

    if (missing.length) {
      throw new Error(
        `Lead delivery requires ${missing.join(", ")}. Add these to Vercel's Production environment and redeploy. See README.md for form setup.`
      );
    }

    const missingGoogleBusinessProfile = [
      "GOOGLE_CLIENT_ID",
      "GOOGLE_CLIENT_SECRET",
      "GOOGLE_REFRESH_TOKEN",
      "GOOGLE_BUSINESS_ACCOUNT_ID",
      "GOOGLE_BUSINESS_LOCATION_ID",
    ].filter((name) => !process.env[name]?.trim());

    if (missingGoogleBusinessProfile.length) {
      throw new Error(
        `Google Business Profile reviews require ${missingGoogleBusinessProfile.join(", ")}. Add these to Vercel's Production environment and redeploy.`
      );
    }
  }

  return analyze(nextConfig);
}
