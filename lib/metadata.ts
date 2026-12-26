import type { Metadata } from "next";
import { LAYOUT_COPY } from "@/lib/data/metadata";
import { BRAND_MARK, SITE } from "@/lib/data/site";

export const DEFAULT_OG_IMAGE = {
  url: new URL(BRAND_MARK.src, SITE.url).href,
  width: BRAND_MARK.width,
  height: BRAND_MARK.height,
  alt: LAYOUT_COPY.title,
  type: "image/png",
} as const;

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = title.includes(SITE.name) ? title : `${title} · ${SITE.name}`;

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
      images: [DEFAULT_OG_IMAGE],
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}
