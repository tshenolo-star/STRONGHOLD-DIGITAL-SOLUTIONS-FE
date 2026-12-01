import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectDetailBanner({ project }: { project: Project }) {
  return (
    <section className="bg-navy-800 text-white">
      <div className="container-x grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2">
        <div>
          <Link href="/projects" className="text-sm font-bold text-teal-500 hover:underline">
            Back to our work
          </Link>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="text-sm font-semibold text-white/80">{project.type}</span>
            <span className="text-sm font-semibold text-amber-500">{project.status}</span>
          </div>
          <h1 data-anim className="mt-4 text-4xl font-bold leading-tight md:text-5xl">{project.title}</h1>
          <p data-anim className="mt-4 text-xl font-semibold text-teal-500">{project.tagline}</p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">{project.summary}</p>
        </div>
        <Image src={project.image} alt={project.imageAlt} width={640} height={440} className="aspect-[16/11] w-full rounded-lg object-cover" />
      </div>
    </section>
  );
}
