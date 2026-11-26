import ProjectsFilter from "./ProjectsFilter";
import { projects, projectCategories } from "@/data/projects";

export default function ProjectsGrid() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <ProjectsFilter projects={projects} categories={projectCategories} />
      </div>
    </section>
  );
}
