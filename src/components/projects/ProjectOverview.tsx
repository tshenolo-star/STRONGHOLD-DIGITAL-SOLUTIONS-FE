import SectionHeading from "@/components/common/SectionHeading";
import type { Project } from "@/data/projects";

export default function ProjectOverview({ project }: { project: Project }) {
  const facts = [
    { label: "Project type", value: project.type },
    { label: "Category", value: project.category },
    { label: "Status", value: project.status },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <SectionHeading title="About the project" />
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-navy-700">
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <dl className="h-fit divide-y divide-line rounded-xl border border-line">
          {facts.map((fact) => (
            <div key={fact.label} className="p-5">
              <dt className="text-sm font-semibold text-navy-700">{fact.label}</dt>
              <dd className="mt-1 text-lg font-bold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
