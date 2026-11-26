import SectionHeading from "@/components/common/SectionHeading";
import type { Project } from "@/data/projects";

export default function ProjectRoles({ project }: { project: Project }) {
  if (!project.roles || project.roles.length === 0) return null;

  return (
    <section className="bg-navy-900 py-16 text-white md:py-24">
      <div className="container-x">
        <SectionHeading
          title="A separate experience for every user"
          text="Each type of user signs in to their own portal and sees only what they are allowed to see."
          light
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {project.roles.map((role) => (
            <div key={role.name} className="rounded-xl border border-white/15 p-6">
              <h3 className="text-lg font-bold text-teal-500">{role.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/80">{role.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
