import Link from "next/link";
import { InfoIcon } from "@animateicons/react/lucide/info-icon";
import { AccordionList } from "@/components/sections/faq/accordion-list";
import { ContactCard } from "@/components/sections/faq/contact-card";
import { CTA } from "@/components/sections/cta";
import { buttonVariants } from "@/components/ui/button-variants";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { StaticIcon } from "@/components/ui/static-icon";
import {
  LOCATION_PAGE_COPY,
  type LocationPageData,
} from "@/lib/data/locations";
import { cn } from "@/lib/utils";
import type { FAQItem } from "@/types/faq";

function LocationOverview({ location }: { location: LocationPageData }) {
  return (
    <Section className="cv-auto bg-background font-satoshi">
      <Container className="flex flex-col gap-8 sm:gap-10 lg:gap-12">
        <SectionHeader
          eyebrow={location.overview.eyebrow}
          title={location.overview.title}
          description={location.overview.description}
          maxWidth="max-w-4xl"
          headingId="location-overview-heading"
        />

        <dl className="grid gap-4 sm:grid-cols-3 lg:gap-6">
          {location.overview.details.map((detail) => (
            <div
              key={detail.label}
              className="flex flex-col gap-2 rounded-2xl border border-border bg-white p-5 shadow-xs sm:p-6"
            >
              <dt className="text-xs font-semibold tracking-widest text-primary uppercase">
                {detail.label}
              </dt>
              <dd className="text-base font-semibold leading-snug text-heading">
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </Section>
  );
}

function LocationCapabilities({ location }: { location: LocationPageData }) {
  return (
    <Section className="cv-auto border-y border-border/60 bg-white font-satoshi">
      <Container className="flex flex-col gap-8 sm:gap-10 lg:gap-12">
        <SectionHeader
          eyebrow={location.capabilities.eyebrow}
          title={location.capabilities.title}
          description={location.capabilities.description}
          maxWidth="max-w-4xl"
          headingId="location-capabilities-heading"
        />

        <div className="grid gap-5 lg:grid-cols-3 lg:gap-6">
          {location.capabilities.items.map((item) => (
            <Link key={item.title} href={item.href} className="group h-full">
              <Card
                variant="interactive"
                className="flex h-full flex-col justify-between gap-8"
              >
                <div className="flex flex-col gap-4">
                  <span className="font-mono text-xs font-bold text-primary">
                    {item.number}
                  </span>
                  <div className="flex flex-col gap-3">
                    <h3 className="text-xl font-bold leading-tight text-heading transition-colors group-hover:text-primary">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {item.label}
                  <StaticIcon name="arrow-up-right" size={15} />
                </span>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function LocationApproach({ location }: { location: LocationPageData }) {
  return (
    <Section className="cv-auto bg-background font-satoshi">
      <Container className="grid gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        <div className="lg:col-span-5">
          <SectionHeader
            eyebrow={location.approach.eyebrow}
            title={location.approach.title}
            description={location.approach.description}
            maxWidth="max-w-xl"
            headingId="location-approach-heading"
          />
        </div>

        <ol className="flex flex-col gap-4 lg:col-span-7">
          {location.approach.steps.map((step) => (
            <li
              key={step.number}
              className="flex gap-4 rounded-2xl border border-border bg-white p-5 shadow-xs sm:gap-6 sm:p-6"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary font-mono text-xs font-bold text-primary-foreground">
                {step.number}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-base font-bold text-heading sm:text-lg">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

function LocationLinks({ location }: { location: LocationPageData }) {
  return (
    <Section padding="tight" className="cv-auto border-y border-primary/15 bg-secondary font-satoshi">
      <Container className="flex flex-col gap-6 sm:gap-8">
        <SectionHeader
          eyebrow={LOCATION_PAGE_COPY.resourcesEyebrow(location.city)}
          title={LOCATION_PAGE_COPY.resourcesTitle}
          description={LOCATION_PAGE_COPY.resourcesDescription}
          maxWidth="max-w-3xl"
          headingId="location-links-heading"
        />

        <nav
          aria-label={LOCATION_PAGE_COPY.resourcesAriaLabel(location.city)}
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {location.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex flex-col gap-2 rounded-2xl border border-primary/15 bg-white p-4 transition-colors hover:border-primary/40 sm:p-5"
            >
              <span className="flex items-start justify-between gap-3 text-sm font-semibold text-heading transition-colors group-hover:text-primary">
                {link.label}
                <StaticIcon name="arrow-up-right" size={14} className="text-primary" />
              </span>
              <span className="text-xs leading-relaxed text-muted-foreground">
                {link.description}
              </span>
            </Link>
          ))}
        </nav>
      </Container>
    </Section>
  );
}

function LocationFaq({ location }: { location: LocationPageData }) {
  const faqItems: FAQItem[] = location.faqs.map((faq, index) => ({
    id: `${location.slug}-faq-${index + 1}`,
    num: String(index + 1).padStart(2, "0"),
    category: location.city,
    icon: InfoIcon,
    question: faq.question,
    answer: faq.answer,
  }));

  return (
    <Section id="faq" className="cv-auto overflow-hidden bg-white font-satoshi">
      <Container className="grid items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-6 sm:gap-8 lg:col-span-5">
          <SectionHeader
            eyebrow={LOCATION_PAGE_COPY.faqEyebrow(location.city)}
            title={LOCATION_PAGE_COPY.faqTitle(location.city)}
            description={LOCATION_PAGE_COPY.faqDescription(location.city)}
            className="items-start text-left"
            maxWidth="max-w-md"
            headingId="location-faq-heading"
          />
          <ContactCard />
        </div>

        <AccordionList faqs={faqItems} defaultOpenId={faqItems[0]?.id} />
      </Container>
    </Section>
  );
}

export function LocationView({ location }: { location: LocationPageData }) {
  return (
    <>
      <PageHero
        currentPage={location.city}
        eyebrow={location.eyebrow}
        heading={location.heading}
        description={location.heroDescription}
      >
        <div className="flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Link
            href="/connect"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-white text-primary shadow-sm hover:bg-white/90"
            )}
          >
            {LOCATION_PAGE_COPY.startProject}
            <StaticIcon name="arrow-up-right" size={16} />
          </Link>
          <Link
            href="#location-capabilities-heading"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "border-white/30 bg-white/10 text-white shadow-none hover:border-white/50 hover:bg-white/15"
            )}
          >
            {LOCATION_PAGE_COPY.exploreCapabilities}
          </Link>
        </div>
      </PageHero>
      <LocationOverview location={location} />
      <LocationCapabilities location={location} />
      <LocationApproach location={location} />
      <LocationLinks location={location} />
      <LocationFaq location={location} />
      <CTA />
    </>
  );
}
