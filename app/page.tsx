import type { Metadata } from "next";
import { HOME_PAGE_COPY } from "@/lib/data/metadata";
import { createPageMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/shared/json-ld";
import { getBusinessEntitySchema, getFaqPageSchema, getWebSiteSchema } from "@/lib/schema";
import { HOME_FAQS } from "@/lib/data/faq";
import { Hero } from "@/components/sections/hero/hero";
import { SelectedWork } from "@/components/sections/selected-work";
import { WhatWeBuild } from "@/components/sections/what-we-build";
import { HowWeWork } from "@/components/sections/how-we-work";
import { WhySimpluxe } from "@/components/sections/philosophy";
import { TechStack } from "@/components/sections/tech-stack";
import { FAQ } from "@/components/sections/faq";
import { CTA } from "@/components/sections/cta";
import { AboutPreview } from "@/components/sections/about-preview";
import { GoogleReviews } from "@/components/sections/google-reviews";

export const metadata: Metadata = createPageMetadata({
  title: HOME_PAGE_COPY.title,
  description: HOME_PAGE_COPY.description,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          getBusinessEntitySchema(),
          getWebSiteSchema(),
          getFaqPageSchema(HOME_FAQS),
        ]}
      />
      <Hero />
      <AboutPreview />
      <WhatWeBuild />
      <SelectedWork />
      <HowWeWork />
      <WhySimpluxe />
      <TechStack />
      <GoogleReviews />
      <FAQ />
      <CTA />
    </>
  );
}
