"use client";

import { ProjectTemplateCard } from "@/components/work/project-template-card";
import { Controls } from "@/components/work/controls";
import { FILTER_SERVICES, WORK_VIEW_COPY } from "@/lib/data/projects";
import { type Project } from "@/types/project";
import { AnimatePresence, m as motion } from "motion/react";
import { useMemo, useState, useSyncExternalStore } from "react";

type SortOption = "latest" | "oldest" | "name";

const subscribeToUrl = () => () => {};
const getDefaultFilter = () => "all";

function getRequestedFilter() {
  const requestedService = new URLSearchParams(window.location.search).get("service")?.toLowerCase();
  if (requestedService === "all") return "all";
  return FILTER_SERVICES.find((item) => item.id === requestedService)?.id ?? getDefaultFilter();
}

export function ProjectBrowser({ projects }: { projects: Project[] }) {
  const initialFilter = useSyncExternalStore(subscribeToUrl, getRequestedFilter, getDefaultFilter);

  return <ProjectResults key={initialFilter} initialFilter={initialFilter} projects={projects} />;
}

function ProjectResults({ initialFilter, projects }: { initialFilter: string; projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("latest");

  const filteredProjects = useMemo(() => {
    const serviceType =
      activeFilter === "all"
        ? undefined
        : FILTER_SERVICES.find((filter) => filter.id === activeFilter)?.serviceType;
    const query = searchQuery.trim().toLowerCase();
    const matchingProjects = projects.filter((project) => {
      const matchesService = !serviceType || project.serviceType === serviceType;
      const matchesQuery = !query
        || project.name.toLowerCase().includes(query)
        || project.category.toLowerCase().includes(query)
        || project.stack.some((technology) => technology.toLowerCase().includes(query));

      return matchesService && matchesQuery;
    });

    return matchingProjects.sort((a, b) => {
      if (sortOption === "name") return a.name.localeCompare(b.name);
      const direction = sortOption === "oldest" ? 1 : -1;
      return direction * (Number(a.year) - Number(b.year) || Number(a.number) - Number(b.number));
    });
  }, [activeFilter, projects, searchQuery, sortOption]);

  return (
    <div className="w-full">
      <Controls
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortOption={sortOption}
        onSortChange={setSortOption}
        allProjects={projects}
      />

      <div className="pt-6 sm:pt-8">
        <AnimatePresence mode="wait">
          {filteredProjects.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 px-4 bg-background rounded-2xl border border-dashed border-surface-elevated flex flex-col items-center gap-4"
            >
              <p className="text-sm text-muted-foreground font-medium">
                {WORK_VIEW_COPY.noProjectsFoundMatchingYourCriteria}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("all");
                  setSearchQuery("");
                }}
                className="text-xs font-bold text-primary cursor-pointer hover:underline"
              >
                {WORK_VIEW_COPY.resetFilters}
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={activeFilter + searchQuery + sortOption}
              initial={false}
              animate="visible"
              exit="hidden"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.08, delayChildren: 0.05 },
                },
              }}
              className="grid grid-cols-1 gap-6 items-stretch md:grid-cols-2 lg:gap-8"
            >
              {filteredProjects.map((project, index) => (
                <ProjectTemplateCard key={project.id} project={project} priority={index === 0} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
