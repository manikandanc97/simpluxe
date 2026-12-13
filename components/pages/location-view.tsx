import Link from "next/link";
import { InfoIcon } from "@animateicons/react/lucide/info-icon";
import { HouseIcon } from "@animateicons/react/lucide/house-icon";
import { GlobeIcon } from "@animateicons/react/lucide/globe-icon";
import { PhoneIcon } from "@animateicons/react/lucide/phone-icon";
import { LaptopIcon } from "@animateicons/react/lucide/laptop-icon";
import { LayersIcon } from "@animateicons/react/lucide/layers-icon";
import { BriefcaseIcon } from "@animateicons/react/lucide/briefcase-icon";
import { ArrowUpRightIcon } from "@animateicons/react/lucide/arrow-up-right-icon";
import { ListChecksIcon } from "@animateicons/react/lucide/list-checks-icon";
import { AccordionList } from "@/components/sections/faq/accordion-list";
import { ContactCard } from "@/components/sections/faq/contact-card";
import { CTA } from "@/components/sections/cta";
import { AnimatedIcon } from "@/components/ui/animated-icon";
import { buttonVariants } from "@/components/ui/button-variants";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import {
  LOCATION_PAGE_COPY,
  type LocationPageData,
} from "@/lib/data/locations";
import { cn } from "@/lib/utils";
import type { FAQItem } from "@/types/faq";

const DETAIL_ICONS = [HouseIcon, GlobeIcon, PhoneIcon] as const;
const CAPABILITY_ICONS = [LaptopIcon, LayersIcon, BriefcaseIcon] as const;

function LocationOverview({ location }: { location: LocationPageData }) {
  return (
    <Section className="cv-auto bg-background font-satoshi">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-8">
            <SectionHeader
              eyebrow={location.overview.eyebrow}
              title={location.overview.title}
              description={location.overview.description}
              maxWidth="max-w-3xl"
              headingId="location-overview-heading"
            />
          </div>

          <div className="lg:col-span-4">
            <div className="relative flex flex-col gap-5 overflow-hidden rounded-3xl bg-dark p-6 text-white shadow-luxury sm:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-10 size-36 rounded-full bg-sky-400/20 blur-2xl"
              />
              <div className="relative flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-sky-200">
                  <span className="relative flex size-2" aria-hidden="true">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                  </span>
                  {location.city}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  {LOCATION_PAGE_COPY.studioBadge}
                </span>
              </div>

              <p className="relative text-sm leading-relaxed text-slate-300">
                {LOCATION_PAGE_COPY.studioSummary(location.city)}
              </p>

              <Link
                href="/connect"
                className="group relative inline-flex w-fit items-center gap-2 text-sm font-semibold text-sky-300 transition-colors hover:text-white"
              >
                <span>{LOCATION_PAGE_COPY.startProject}</span>
                <AnimatedIcon
                  icon={ArrowUpRightIcon}
                  size={15}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-5 sm:grid-cols-3 lg:gap-6">
          {location.overview.details.map((detail, index) => {
            const DetailIcon = DETAIL_ICONS[index % DETAIL_ICONS.length];
            return (
              <div
                key={detail.label}
                className="group flex flex-col gap-4 rounded-2xl border border-border bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-elevated"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex size-11 items-center justify-center rounded-2xl border border-primary/15 bg-secondary text-primary transition-colors duration-200 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                    <AnimatedIcon icon={DetailIcon} size={18} />
                  </div>
                  <span className="font-mono text-xs font-bold text-primary/35 transition-colors group-hover:text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-col gap-1.5">
                  <dt className="text-xs font-semibold tracking-widest text-primary uppercase">
                    {detail.label}
                  </dt>
                  <dd className="text-lg font-bold leading-snug text-heading">
                    {detail.value}
                  </dd>
                </div>
              </div>
            );
          })}
        </dl>
      </Container>
    </Section>
  );
}

function LocationCapabilities({ location }: { location: LocationPageData }) {
  return (
    <Section className="cv-auto border-y border-border/60 bg-white font-satoshi">
      <Container className="flex flex-col gap-10 lg:gap-12">
        <SectionHeader
          eyebrow={location.capabilities.eyebrow}
          title={location.capabilities.title}
          description={location.capabilities.description}
          centered
          maxWidth="max-w-3xl"
          headingId="location-capabilities-heading"
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {location.capabilities.items.map((item, index) => {
            const CapabilityIcon =
              CAPABILITY_ICONS[index % CAPABILITY_ICONS.length];
            return (
              <Link key={item.title} href={item.href} className="group h-full">
                <article className="relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-elevated sm:p-8">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary to-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="flex flex-col gap-6">
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex size-12 items-center justify-center rounded-2xl border border-primary/15 bg-secondary text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                        <AnimatedIcon icon={CapabilityIcon} size={20} />
                      </div>
                      <span className="font-mono text-3xl font-black tracking-tight text-primary/20 transition-colors duration-300 group-hover:text-primary/70">
                        {item.number}
                      </span>
                    </div>

                    <div className="flex flex-col gap-3">
                      <h3 className="text-xl font-bold leading-snug text-heading transition-colors group-hover:text-primary">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-border/80 pt-5 text-sm font-semibold text-primary">
                    <span>{item.label}</span>
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-all duration-300 group-hover:translate-x-0.5 group-hover:bg-primary group-hover:text-white">
                      <AnimatedIcon icon={ArrowUpRightIcon} size={15} />
                    </span>
                  </div>
                </article>
              </Link>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

function LocationApproach({ location }: { location: LocationPageData }) {
  return (
    <Section className="cv-auto bg-background font-satoshi">
      <Container className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12 xl:gap-16">
        <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-5">
          <SectionHeader
            eyebrow={location.approach.eyebrow}
            title={location.approach.title}
            description={location.approach.description}
            maxWidth="max-w-xl"
            headingId="location-approach-heading"
          />

          <div
            data-animated-icon-target
            className="flex items-start gap-4 rounded-2xl border border-primary/15 bg-secondary/70 p-5"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/15 bg-white text-primary shadow-xs">
              <AnimatedIcon icon={ListChecksIcon} size={18} />
            </div>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-bold text-heading">
                {LOCATION_PAGE_COPY.deliveryTitle(location.city)}
              </span>
              <span className="text-xs leading-relaxed text-muted-foreground">
                {LOCATION_PAGE_COPY.deliveryDescription}
              </span>
            </div>
          </div>
        </div>

        <ol className="flex flex-col gap-4 lg:col-span-7">
          {location.approach.steps.map((step) => (
            <li
              key={step.number}
              className="group flex gap-5 rounded-2xl border border-border bg-white p-6 shadow-card transition-all duration-200 hover:border-primary/35 hover:shadow-elevated sm:gap-6 sm:p-7"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary font-mono text-sm font-bold text-primary-foreground ring-4 ring-secondary transition-transform duration-200 group-hover:scale-105">
                {step.number}
              </span>
              <div className="flex flex-col gap-2">
                <h3 className="text-base font-bold text-heading transition-colors group-hover:text-primary sm:text-lg">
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
    <Section
      padding="tight"
      className="cv-auto border-y border-primary/15 bg-secondary font-satoshi"
    >
      <Container className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <SectionHeader
            eyebrow={LOCATION_PAGE_COPY.resourcesEyebrow(location.city)}
            title={LOCATION_PAGE_COPY.resourcesTitle}
            description={LOCATION_PAGE_COPY.resourcesDescription}
            maxWidth="max-w-md"
            headingId="location-links-heading"
          />
        </div>

        <nav
          aria-label={LOCATION_PAGE_COPY.resourcesAriaLabel(location.city)}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8"
        >
          {location.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group flex flex-col justify-between gap-4 rounded-2xl border border-primary/15 bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elevated"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="text-base font-bold leading-snug text-heading transition-colors group-hover:text-primary">
                  {link.label}
                </span>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <AnimatedIcon icon={ArrowUpRightIcon} size={14} />
                </span>
              </div>
              <span className="text-sm leading-relaxed text-muted-foreground">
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
        <div className="flex flex-col items-stretch justify-center gap-3 pt-2 sm:flex-row sm:items-center">
          <Link
            href="/connect"
            className={cn(
              buttonVariants({ size: "lg" }),
              "bg-white text-primary shadow-sm hover:bg-white/90"
            )}
          >
            {LOCATION_PAGE_COPY.startProject}
            <AnimatedIcon icon={ArrowUpRightIcon} size={16} />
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
