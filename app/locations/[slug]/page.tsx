import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocationView } from "@/components/pages/location-view";
import { JsonLd } from "@/components/shared/json-ld";
import {
  getLocationBySlug,
  getLocationPath,
  LOCATIONS,
} from "@/lib/data/locations";
import { createPageMetadata } from "@/lib/metadata";
import {
  getBreadcrumbSchema,
  getBusinessEntitySchema,
  getFaqPageSchema,
} from "@/lib/schema";

type LocationPageProps = {
  params: Promise<{ slug: string }>;
};

export const instant = false;

export function generateStaticParams() {
  return LOCATIONS.map((location) => ({ slug: location.slug }));
}

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) return {};

  return {
    ...createPageMetadata({
      title: location.seoTitle,
      description: location.metaDescription,
      path: getLocationPath(location.slug),
    }),
    title: { absolute: location.seoTitle },
  };
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) notFound();

  const path = getLocationPath(location.slug);

  return (
    <>
      <JsonLd
        data={[
          getBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: location.city, path },
          ]),
          getBusinessEntitySchema(),
          getFaqPageSchema(location.faqs),
        ]}
      />
      <LocationView location={location} />
    </>
  );
}
