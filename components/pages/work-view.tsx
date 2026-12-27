import { Hero } from "@/components/work/hero";
import { ProjectBrowser } from "@/components/work/project-browser";
import { Container } from "@/components/ui/container";
import { PROJECTS } from "@/lib/data/projects";

export function WorkView() {
  return (
    <>
      {/* ── 1. Full-Width Hero Section ── */}
      <Hero />

      {/* ── 2. Single Clean Case-Study Showcase ── */}
      <Container
        id="work-projects-container"
        className="flex flex-col gap-16 py-12 md:py-16 lg:py-24"
      >
        <ProjectBrowser projects={PROJECTS} />
      </Container>
    </>
  );
}
