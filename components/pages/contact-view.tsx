import { Hero } from "@/components/contact/hero";
import { Channels } from "@/components/contact/channels";
import { LeadForm } from "@/components/leads/lead-form";
import { Container } from "@/components/ui/container";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { CONTACT_CHANNELS_COPY, CONTACT_SECTION_CONTENT } from "@/lib/data/contact";
import { LEAD_FORM_COPY } from "@/lib/data/leads";
import { SITE } from "@/lib/data/site";
import { Suspense } from "react";

function LeadFormFallback() {
  const telephoneHref = `tel:${SITE.phone.replace(/\s+/g, "")}`;

  return (
    <div role="status" className="flex flex-col gap-4 rounded-xl border border-border bg-muted/30 p-5 text-sm text-muted-foreground">
      <p className="font-medium text-foreground">{LEAD_FORM_COPY.loadingSecureForm}</p>
      <div className="flex flex-wrap gap-3">
        {SITE.whatsapp && (
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            data-analytics-location="form_fallback"
            className="inline-flex items-center rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
          >
            {CONTACT_CHANNELS_COPY.chatOnWhatsapp}
          </a>
        )}
        {SITE.phone && (
          <a
            href={telephoneHref}
            data-analytics-location="form_fallback"
            className="inline-flex items-center rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            {CONTACT_CHANNELS_COPY.phone}: {SITE.phone}
          </a>
        )}
        {SITE.email && (
          <a
            href={`mailto:${SITE.email}`}
            data-analytics-location="form_fallback"
            className="inline-flex items-center rounded-lg border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
          >
            {SITE.email}
          </a>
        )}
      </div>
    </div>
  );
}

export function ContactView() {
  return (
    <>
      {/* ── 1. Full-Width Hero Section ── */}
      <Hero />

      {/* ── Main Structured Showcase Area ── */}
      <Container className="flex flex-col gap-16 py-12 md:py-16 lg:gap-20 lg:py-24">
        
        {/* ── 2. Split Area: Direct Channels (5) + Form (7) ── */}
        <div className="grid grid-cols-1 gap-8 items-start lg:grid-cols-12 lg:gap-10">
          
          {/* ── LEFT COLUMN: Channels ── */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <Channels />
          </div>

          {/* ── RIGHT COLUMN: Interactive Lead Form Card ── */}
          <div className="lg:col-span-7">
            <Card variant="elevated" padding="default" className="relative flex flex-col gap-6 overflow-hidden text-left">
              {/* Subtle Ambient Backing Glow */}
              <div className="pointer-events-none absolute -top-12 -right-12 w-64 h-64 rounded-full bg-rose-100/40 blur-3xl -z-10" />

              <CardHeader>
                <CardTitle as="h2" className="text-2xl sm:text-3xl">
                  {CONTACT_SECTION_CONTENT.titleLine1}{" "}
                  <span className="text-primary">
                    {CONTACT_SECTION_CONTENT.titleLine2}
                  </span>
                </CardTitle>
              </CardHeader>

              <Suspense fallback={<LeadFormFallback />}>
                <LeadForm />
              </Suspense>
            </Card>
          </div>

        </div>

      </Container>
    </>
  );
}
