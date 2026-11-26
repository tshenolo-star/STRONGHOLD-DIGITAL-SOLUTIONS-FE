"use client";

import { useState } from "react";
import ProjectCard from "./ProjectCard";
import type { Project } from "@/data/projects";

type Props = {
  projects: Project[];
  categories: string[];
};

export default function ProjectsFilter({ projects, categories }: Props) {
  const [active, setActive] = useState("All");
  const options = ["All", ...categories];
  const visible = active === "All" ? projects : projects.filter((project) => project.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={active === option}
            onClick={() => setActive(option)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              active === option
                ? "border-navy-800 bg-navy-800 text-white"
                : "border-line bg-white text-navy-800 hover:border-teal-500"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
