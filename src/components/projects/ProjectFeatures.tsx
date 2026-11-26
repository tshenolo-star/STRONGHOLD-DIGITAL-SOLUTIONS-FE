import SectionHeading from "@/components/common/SectionHeading";
import CheckList from "@/components/common/CheckList";
import type { Project } from "@/data/projects";

export default function ProjectFeatures({ project }: { project: Project }) {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading title="What it does" />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {project.featureGroups.map((group) => (
            <div key={group.title} className="rounded-xl border border-line p-6">
              <h3 className="mb-4 text-lg font-bold">{group.title}</h3>
              <CheckList items={group.points} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
