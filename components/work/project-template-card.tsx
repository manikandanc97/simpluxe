import { ExternalLinkIcon } from "@animateicons/react/lucide/external-link-icon";
import { LockIcon } from "@animateicons/react/lucide/lock-icon";
import { type Project } from "@/types/project";
import { AnimatedIcon } from "@/components/ui/animated-icon";
import { ProjectGalleryPreview } from "@/components/work/project-gallery-preview";
import { ProjectPreview } from "@/components/work/project-preview";
import { cloudinaryImageUrl } from "@/lib/cloudinary";
import { ThemeImage } from "@/components/ui/theme-image";
import { WORK_VIEW_COPY } from "@/lib/data/projects";

interface ProjectTemplateCardProps {
  project: Project;
  priority?: boolean;
}

export function ProjectTemplateCard({ project, priority = false }: ProjectTemplateCardProps) {
  return (
    <article
      className="project-card group flex flex-col overflow-hidden rounded-xl border border-surface-elevated bg-white shadow-card transition-all duration-300 hover:border-primary/30 hover:shadow-xl"
    >
      {/* ── Mini Browser Chrome Header ── */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-slate-50 border-b border-surface-elevated select-none shrink-0">
        {/* Left: Traffic light dots */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="size-2.5 rounded-full bg-red-400/90" />
          <span className="size-2.5 rounded-full bg-amber-400/90" />
          <span className="size-2.5 rounded-full bg-green-500/90" />
        </div>

        {/* Center: Domain pill */}
        <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white border border-surface-elevated text-2xs font-mono text-muted-foreground truncate max-w-44">
          <AnimatedIcon icon={LockIcon} size={10} className="text-emerald-500 shrink-0" />
          <span className="truncate">{project.domain}</span>
        </div>

        {/* Right: Number */}
        <span className="text-2xs font-bold text-primary tracking-wide uppercase">
          {project.number}
        </span>
      </div>

      {/* ── Scroll Viewport ── */}
      {project.galleryImages?.length ? (
        <div className="w-full bg-slate-50">
          <ProjectGalleryPreview
            name={project.name}
            images={project.galleryImages}
            priority={priority}
          />
        </div>
      ) : (
        <div className="project-screenshot-window relative bg-slate-100">
          {project.previewImage ? (
            <ThemeImage
              src={cloudinaryImageUrl(project.previewImage)}
              alt={WORK_VIEW_COPY.previewAlt(project.name)}
              width={project.previewImage.width}
              height={project.previewImage.height}
              priority={priority}
              sizes="(max-width: 639px) calc(100vw - 2rem), (max-width: 1023px) 46vw, 580px"
              variant="window"
              containerClassName="w-full relative"
              skeletonClassName="h-80 sm:h-88 top-0"
              className="project-screenshot block h-auto w-full select-none"
            />
          ) : (
            <ProjectPreview
              name={project.name}
              category={project.category}
              result={project.result}
              stack={project.stack}
              compact
            />
          )}
        </div>
      )}

      {/* ── Bottom Bar: Single Clean Case-Study Summary + Link ── */}
      <div className="flex flex-1 flex-col justify-between gap-4 border-t border-surface-elevated bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 flex-col gap-1">
              <h2 className="text-lg font-bold tracking-tight text-heading">
                {project.name}
              </h2>
              <p className="text-xs font-medium text-muted-foreground">
                {project.serviceType} · {project.year}
              </p>
            </div>
            <a
              href={project.url}
              data-analytics-portfolio="open_project"
              data-analytics-project={project.id}
              data-analytics-location="creations_grid"
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              aria-label={WORK_VIEW_COPY.openInNewTab(project.name)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
            >
              <span>{WORK_VIEW_COPY.labelLiveLink}</span>
              <AnimatedIcon icon={ExternalLinkIcon} size={12} />
            </a>
          </div>

          <dl className="flex flex-col gap-2.5 text-sm">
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
              <dd className="font-medium text-foreground">{project.stack.join(" · ")}</dd>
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
      </div>
    </article>
  );
}
