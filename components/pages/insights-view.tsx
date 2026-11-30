import Link from "next/link";
import { InsightsBrowser } from "@/components/insights/insights-browser";
import { buttonVariants } from "@/components/ui/button-variants";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/section";
import { AnimatedIcon } from "@/components/ui/animated-icon";
import { ArrowUpRightIcon } from "@animateicons/react/lucide/arrow-up-right-icon";
import { INSIGHTS, INSIGHTS_PAGE_COPY } from "@/lib/data/insights";
import { cn } from "@/lib/utils";

export function InsightsView() {
  return (
    <>
      <PageHero
        currentPage={INSIGHTS_PAGE_COPY.currentPage}
        heading={
          <>
            {INSIGHTS_PAGE_COPY.heroTitle}{" "}
            <span className="text-white/95">{INSIGHTS_PAGE_COPY.heroHighlight}</span>
          </>
        }
        description={INSIGHTS_PAGE_COPY.heroDescription}
      />

      <Section className="overflow-hidden bg-background">
        <Container className="flex flex-col gap-12 lg:gap-16">
          <InsightsBrowser posts={INSIGHTS} />
        </Container>
      </Section>

      {/* ── High-Impact CTA Banner ── */}
      <Section className="bg-primary text-primary-foreground" padding="tight">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="flex max-w-2xl flex-col gap-2">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              {INSIGHTS_PAGE_COPY.contactTitle}
            </h2>
            <p className="text-sm leading-relaxed text-sky-100/90">
              {INSIGHTS_PAGE_COPY.contactDescription}
            </p>
          </div>
          <Link
            href="/connect"
            className={cn(
              buttonVariants(),
              "bg-white text-primary shadow-sm hover:bg-white/90"
            )}
          >
            {INSIGHTS_PAGE_COPY.contactAction}
            <AnimatedIcon icon={ArrowUpRightIcon} size={16} />
          </Link>
        </Container>
      </Section>
    </>
  );
}
