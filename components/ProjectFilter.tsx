"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import { categories, projects, type ProjectCategory } from "@/data/projects";

type Filter = "All" | ProjectCategory;

export function ProjectFilter() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", ...categories];

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <div>
      <div className="mb-12 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              activeFilter === filter
                ? "border-ink bg-ink text-paper"
                : "border-line bg-transparent text-ink hover:border-ink"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="grid gap-10 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
