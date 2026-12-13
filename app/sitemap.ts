import { SITE } from "@/lib/data/site";
import { getServicePath, SERVICES_LIST } from "@/lib/data/services";
import { INSIGHTS, INSIGHTS_PAGE_COPY } from "@/lib/data/insights";
import { PRIVACY_LAST_MODIFIED, TERMS_LAST_MODIFIED } from "@/lib/data/legal";
import { getLocationPath, LOCATIONS } from "@/lib/data/locations";
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE.url}`,
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${SITE.url}/creations`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE.url}/expertise`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...SERVICES_LIST.map((service) => ({
      url: `${SITE.url}${getServicePath(service.id)}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: `${SITE.url}/inside`,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE.url}/connect`,
      changeFrequency: "yearly",
      priority: 0.8,
    },
    ...LOCATIONS.map((location) => ({
      url: `${SITE.url}${getLocationPath(location.slug)}`,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    {
      url: `${SITE.url}/insights`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...INSIGHTS.map((post) => ({
      url: `${SITE.url}${INSIGHTS_PAGE_COPY.articlePath(post.slug)}`,
      lastModified: new Date(`${post.modifiedAt}T00:00:00.000Z`),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE.url}/lab`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${SITE.url}/privacy`,
      lastModified: new Date(`${PRIVACY_LAST_MODIFIED}T00:00:00.000Z`),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE.url}/terms`,
      lastModified: new Date(`${TERMS_LAST_MODIFIED}T00:00:00.000Z`),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
