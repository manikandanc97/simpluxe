import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import {
  getServicePath,
  getServiceSeo,
  SERVICES_HUB_COPY,
  SERVICES_LIST,
} from "@/lib/data/services";

export function ServicesHub() {
  return (
    <Section
      id="service-overview"
      className="border-b border-border bg-background"
      aria-labelledby="service-overview-heading"
    >
      <Container className="flex flex-col gap-10 lg:gap-12">
        <SectionHeader
          eyebrow={SERVICES_HUB_COPY.eyebrow}
          title={SERVICES_HUB_COPY.title}
          description={SERVICES_HUB_COPY.description}
          headingId="service-overview-heading"
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES_LIST.map((service) => {
            const seo = getServiceSeo(service.id);
            const href = getServicePath(service.id);

            return (
              <article
                key={service.id}
                className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-white p-5 shadow-card transition-colors hover:border-primary/30 sm:p-6"
              >
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest text-primary uppercase">
                  <span>{service.number}</span>
                  <span aria-hidden="true">·</span>
                  <span>{service.category}</span>
                </div>

                <div className="flex flex-1 flex-col gap-3">
                  <h3 className="text-xl font-bold tracking-tight text-heading">
                    <Link href={href} className="transition-colors hover:text-primary">
                      {seo?.heading ?? service.name}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <p className="text-sm font-medium leading-relaxed text-foreground">
                    {service.outcome}
                  </p>
                </div>

                <Link
                  href={href}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  aria-label={SERVICES_HUB_COPY.exploreService(service.name)}
                >
                  <span>{SERVICES_HUB_COPY.exploreLabel}</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </article>
            );
          })}
        </div>

        <nav
          aria-label={SERVICES_HUB_COPY.locationsHeading}
          className="flex flex-wrap items-center gap-3 border-t border-border pt-6 text-sm"
        >
          <span className="font-semibold text-heading">
            {SERVICES_HUB_COPY.locationsHeading}:
          </span>
          {SERVICES_HUB_COPY.locations.map((location) => (
            <Link
              key={location.href}
              href={location.href}
              className="rounded-full border border-primary/25 bg-white px-4 py-1.5 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              {location.label}
            </Link>
          ))}
        </nav>
      </Container>
    </Section>
  );
}
