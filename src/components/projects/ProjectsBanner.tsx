import { projectCategories } from "@/data/projects";

const projectTypes = projectCategories;

export default function ProjectsBanner() {
  return (
    <section className="bg-navy-900 text-white">
      <div className="container-x py-16 md:py-24">
        <h1 data-anim className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
          Real systems, built for real organisations
        </h1>
        <p data-anim className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">
          Browse the projects we have built. Open any project to see what it does, who uses it and how it was built.
        </p>
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {projectTypes.map((type) => (
            <li key={type} className="rounded-full border border-white/25 px-4 py-1.5 text-sm font-semibold text-white/90">
              {type}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
