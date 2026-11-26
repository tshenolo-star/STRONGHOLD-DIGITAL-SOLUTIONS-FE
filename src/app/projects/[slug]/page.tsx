import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProjectDetailBanner from "@/components/projects/ProjectDetailBanner";
import ProjectOverview from "@/components/projects/ProjectOverview";
import ProjectRoles from "@/components/projects/ProjectRoles";
import ProjectFeatures from "@/components/projects/ProjectFeatures";
import CtaBand from "@/components/common/CtaBand";
import { projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <ProjectDetailBanner project={project} />
      <ProjectOverview project={project} />
      <ProjectRoles project={project} />
      <ProjectFeatures project={project} />
      <CtaBand title="Want a system like this?" text="Tell us about your business and we will suggest how we can help." />
    </>
  );
}
