import { ExternalLinkIcon } from "@animateicons/react/lucide/external-link-icon";
import { Hero } from "@/components/work/hero";
import { ProjectBrowser } from "@/components/work/project-browser";
import { AnimatedIcon } from "@/components/ui/animated-icon";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { PROJECTS, WORK_VIEW_COPY } from "@/lib/data/projects";

export function WorkView() {
  return (
    <>
      {/* ── 1. Full-Width Hero Section ── */}
      <Hero />

      {/* ── Main Structured Showcase Area ── */}
      <Container
        id="work-projects-container"
        className="flex flex-col gap-16 py-12 md:py-16 lg:py-24"
      >
        {/* ── 2. Showcase Controls and Split View ── */}
        <ProjectBrowser projects={PROJECTS} />
      </Container>

      {/* ── 3. Crawlable Case-Study Overview ── */}
      <Section
        id="case-studies"
        className="border-t border-border bg-white"
        aria-labelledby="case-studies-heading"
      >
        <Container className="flex flex-col gap-10 lg:gap-12">
          <SectionHeader
            eyebrow={WORK_VIEW_COPY.caseStudiesEyebrow}
            title={WORK_VIEW_COPY.caseStudiesTitle}
            description={WORK_VIEW_COPY.caseStudiesDescription}
            maxWidth="max-w-3xl"
            headingId="case-studies-heading"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-background p-6 shadow-card"
              >
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-primary">
                      {project.number} · {project.serviceType}
                    </span>
                    <span className="text-xs font-semibold text-muted-foreground">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold tracking-tight text-heading">
                    {project.name}
                  </h3>

                  <dl className="flex flex-col gap-3 text-sm">
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-semibold tracking-wider text-primary">
                        {WORK_VIEW_COPY.labelBusinessType}
                      </dt>
                      <dd className="text-foreground">{project.businessType}</dd>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-semibold tracking-wider text-primary">
                        {WORK_VIEW_COPY.labelProblem}
                      </dt>
                      <dd className="leading-relaxed text-muted-foreground">{project.problem}</dd>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-semibold tracking-wider text-primary">
                        {WORK_VIEW_COPY.labelBuilt}
                      </dt>
                      <dd className="leading-relaxed text-muted-foreground">{project.solution}</dd>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-semibold tracking-wider text-primary">
                        {WORK_VIEW_COPY.labelTech}
                      </dt>
                      <dd className="text-foreground">{project.stack.join(" · ")}</dd>
                    </div>
                    {project.outcome ? (
                      <div className="flex flex-col gap-0.5">
                        <dt className="text-xs font-semibold tracking-wider text-primary">
                          {WORK_VIEW_COPY.labelOutcome}
                        </dt>
                        <dd className="leading-relaxed text-foreground">{project.outcome}</dd>
                      </div>
                    ) : null}
                  </dl>
                </div>

                <div className="flex items-center justify-between border-t border-border pt-4">
                  <span className="truncate font-mono text-xs text-muted-foreground">
                    {project.domain}
                  </span>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                    aria-label={WORK_VIEW_COPY.openInNewTab(project.name)}
                  >
                    <span>{WORK_VIEW_COPY.labelLiveLink}</span>
                    <AnimatedIcon icon={ExternalLinkIcon} size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}

