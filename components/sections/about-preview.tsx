import Link from "next/link";
import { ArrowUpRightIcon } from "@animateicons/react/lucide/arrow-up-right-icon";
import { AnimatedIcon } from "@/components/ui/animated-icon";
import { buttonVariants } from "@/components/ui/button-variants";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { HOME_ABOUT_CONTENT } from "@/lib/data/about";
import { cn } from "@/lib/utils";

export function AboutPreview() {
  return (
    <Section
      id="about-simpluxe"
      aria-labelledby="about-simpluxe-heading"
      className="cv-auto border-b border-slate-200 bg-background font-satoshi"
    >
      <Container className="flex flex-col gap-6 sm:gap-10 lg:gap-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <SectionHeader
            eyebrow={HOME_ABOUT_CONTENT.eyebrow}
            title={HOME_ABOUT_CONTENT.title}
            highlightedText={HOME_ABOUT_CONTENT.highlightedText}
            description={HOME_ABOUT_CONTENT.description}
            centered
            maxWidth="max-w-4xl"
            headingId="about-simpluxe-heading"
          />

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/inside"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group")}
            >
              {HOME_ABOUT_CONTENT.cta}
              <AnimatedIcon
                icon={ArrowUpRightIcon}
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <nav
            aria-label={HOME_ABOUT_CONTENT.areasLabel}
            className="flex flex-wrap items-center justify-center gap-2 text-xs font-medium text-muted-foreground sm:gap-3"
          >
            <span>{HOME_ABOUT_CONTENT.areasLabel}:</span>
            {HOME_ABOUT_CONTENT.serviceAreas.map((area) => (
              <Link
                key={area.href}
                href={area.href}
                className="rounded-full border border-border bg-white px-3 py-1 font-semibold text-primary transition-colors hover:border-primary/40 hover:bg-secondary"
              >
                {area.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-luxury">
          <div className="grid lg:grid-cols-12">
            {/* Left Column: Operating Standard (Dark Luxury Anchor) */}
            <div className="relative flex flex-col justify-between gap-6 overflow-hidden bg-dark p-6 sm:p-8 lg:col-span-4 lg:p-8 text-white">
              <div className="flex flex-col gap-4">
                <span className="w-fit rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-sky-200">
                  {HOME_ABOUT_CONTENT.panelEyebrow}
                </span>
                <h3 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
                  {HOME_ABOUT_CONTENT.panelTitle}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {HOME_ABOUT_CONTENT.panelDescription}
                </p>
              </div>

              <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                <span className="relative flex size-2.5" aria-hidden="true">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-400" />
                </span>
                <span className="text-xs font-semibold tracking-wide text-slate-300">
                  {HOME_ABOUT_CONTENT.status}
                </span>
              </div>
            </div>

            {/* Right Columns: The 3 Core Standards */}
            <div className="grid divide-y divide-slate-200/80 bg-slate-50/40 sm:grid-cols-3 sm:divide-y-0 sm:divide-x lg:col-span-8">
              {HOME_ABOUT_CONTENT.standards.map((standard) => (
                <article
                  key={standard.number}
                  className="group flex flex-col justify-between gap-6 p-6 transition-colors duration-200 hover:bg-white sm:p-7 lg:p-8"
                >
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-xs font-bold text-primary">
                        {standard.number}
                      </span>
                      <span className="text-xs font-semibold text-slate-600">
                        {standard.tag}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2.5">
                      <h3 className="text-xl font-bold leading-tight text-heading transition-colors group-hover:text-primary">
                        {standard.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {standard.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-medium text-slate-600">
                    <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    <span className="leading-tight text-slate-600">{standard.deliverable}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
