import type { Metadata } from "next";
import ProjectsBanner from "@/components/projects/ProjectsBanner";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import CtaBand from "@/components/common/CtaBand";

export const metadata: Metadata = { title: "Our work" };

export default function ProjectsPage() {
  return (
    <>
      <ProjectsBanner />
      <ProjectsGrid />
      <CtaBand title="Want us to build something for you?" text="Tell us what you have in mind and we will get back to you." />
    </>
  );
}
