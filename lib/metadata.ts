import type { Metadata } from "next";
import { LAYOUT_COPY } from "@/lib/data/metadata";
import { SITE } from "@/lib/data/site";

export interface OgImageAsset {
  url: string;
  width: number;
  height: number;
  alt: string;
  type: string;
}

export const OG_IMAGES = {
  default: {
    url: "/og/default.png",
    width: 1200,
    height: 630,
    alt: LAYOUT_COPY.title,
    type: "image/png",
  },
  webDevelopment: {
    url: "/og/web-development.png",
    width: 1200,
    height: 630,
    alt: "Custom Website Development in Udumalpet, Tamil Nadu · Simpluxe",
    type: "image/png",
  },
  webApplicationDevelopment: {
    url: "/og/web-application-development.png",
    width: 1200,
    height: 630,
    alt: "Web Application Development in Coimbatore, Tamil Nadu · Simpluxe",
    type: "image/png",
  },
  mobileAppDevelopment: {
    url: "/og/mobile-app-development.png",
    width: 1200,
    height: 630,
    alt: "Mobile App Development in Tamil Nadu · Simpluxe",
    type: "image/png",
  },
  connect: {
    url: "/og/connect.png",
    width: 1200,
    height: 630,
    alt: "Start a Project with Simpluxe Technologies",
    type: "image/png",
  },
} as const satisfies Record<string, OgImageAsset>;

export const DEFAULT_OG_IMAGE: OgImageAsset = OG_IMAGES.default;

export function createPageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description: string;
  path: string;
  image?: OgImageAsset;
}): Metadata {
  const fullTitle = title.includes(SITE.name) ? title : `${title} · ${SITE.name}`;
  const ogImage = image ?? DEFAULT_OG_IMAGE;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: LAYOUT_COPY.siteName,
      locale: "en_US",
      type: "website",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}
