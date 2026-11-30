import Link from "next/link";
import { AccordionList } from "@/components/sections/faq/accordion-list";
import { ContactCard } from "@/components/sections/faq/contact-card";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { InfoIcon } from "@animateicons/react/lucide/info-icon";
import {
  getServicePath,
  SERVICE_SEO_SECTION_COPY,
  type ServiceViewData,
} from "@/lib/data/services";
import { type FAQItem } from "@/types/faq";

interface ServiceFaqProps {
  serviceId: ServiceViewData["id"];
  serviceName: ServiceViewData["name"];
  faqs: ServiceViewData["faqs"];
  relatedServices: Pick<ServiceViewData, "id" | "name" | "shortTagline">[];
}

export function ServiceFaq({
  serviceId,
  serviceName,
  faqs,
  relatedServices,
}: ServiceFaqProps) {
  const faqItems: FAQItem[] = faqs.map((faq, index) => ({
    id: `${serviceId}-faq-${index + 1}`,
    num: String(index + 1).padStart(2, "0"),
    category: serviceName,
    icon: InfoIcon,
    question: faq.question,
    answer: faq.answer,
  }));

  return (
    <Section id="faq" className="overflow-hidden border-t border-border/60 bg-white font-satoshi">
      <Container className="relative z-10 flex flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 sm:gap-8 lg:col-span-5">
            <SectionHeader
              eyebrow={SERVICE_SEO_SECTION_COPY.faqEyebrow}
              title={SERVICE_SEO_SECTION_COPY.faqTitle}
              description={SERVICE_SEO_SECTION_COPY.faqDescription}
              className="items-start text-left"
              maxWidth="max-w-md"
              headingId="service-faq-heading"
            />
            <ContactCard />
          </div>

          <AccordionList faqs={faqItems} defaultOpenId={faqItems[0]?.id} />
        </div>

        <div className="flex flex-col gap-6 rounded-2xl border border-primary/20 bg-secondary p-6 sm:p-8">
          <SectionHeader
            eyebrow={SERVICE_SEO_SECTION_COPY.relatedEyebrow}
            title={SERVICE_SEO_SECTION_COPY.relatedTitle}
            description={SERVICE_SEO_SECTION_COPY.relatedDescription}
            maxWidth="max-w-2xl"
          />
          <nav aria-label={SERVICE_SEO_SECTION_COPY.relatedTitle} className="flex flex-wrap gap-3">
            {relatedServices.map((service) => (
              <Link
                key={service.id}
                href={getServicePath(service.id)}
                title={service.shortTagline}
                className="rounded-full border border-primary/25 bg-white px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                {service.name}
              </Link>
            ))}
            <Link
              href="/creations"
              className="rounded-full border border-primary/25 bg-white px-4 py-2 text-sm font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
            >
              {SERVICE_SEO_SECTION_COPY.creationsLabel}
            </Link>
            <Link
              href="/connect"
              className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
            >
              {SERVICE_SEO_SECTION_COPY.connectLabel}
            </Link>
          </nav>
        </div>
      </Container>
    </Section>
  );
}
