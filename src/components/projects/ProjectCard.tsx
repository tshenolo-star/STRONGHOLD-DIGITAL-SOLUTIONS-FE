import Link from "next/link";
import Image from "next/image";
import { ArrowIcon } from "@/components/common/Icons";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group overflow-hidden rounded-xl border border-line bg-white transition-colors hover:border-teal-500"
    >
      <Image src={project.image} alt={project.imageAlt} width={640} height={440} className="aspect-[16/11] w-full object-cover" />
      <div className="p-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-md bg-teal-100 px-2.5 py-1 text-sm font-semibold text-teal-700">{project.type}</span>
          <span className="text-sm font-semibold text-navy-700">{project.status}</span>
        </div>
        <h2 className="mt-3 text-2xl font-bold group-hover:text-teal-700">{project.title}</h2>
        <p className="mt-2 leading-relaxed text-navy-700">{project.summary}</p>
        <p className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-teal-700">
          Read about {project.title}
          <ArrowIcon className="h-4 w-4" />
        </p>
      </div>
    </Link>
  );
}
