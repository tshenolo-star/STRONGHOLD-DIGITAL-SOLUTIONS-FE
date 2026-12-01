// import type { Metadata } from "next";
// import ProjectsBanner from "@/components/projects/ProjectsBanner";
// import ProjectsGrid from "@/components/projects/ProjectsGrid";
// import CtaBand from "@/components/common/CtaBand";

// export const metadata: Metadata = { title: "Our work" };

// export default function ProjectsPage() {
//   return (
//     <>
//       <ProjectsBanner />
//       <ProjectsGrid />
//       <CtaBand title="Want us to build something for you?" text="Tell us what you have in mind and we will get back to you." />
//     </>
//   );
// }


import type { Metadata } from "next";
import ProjectsBanner from "@/components/projects/ProjectsBanner";
import CtaBand from "@/components/common/CtaBand";

export const metadata: Metadata = { title: "Our work" };

export default function ProjectsPage() {
  return (
    <>
      <ProjectsBanner />

      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Our Projects Are Coming Soon
          </h2>

          <p className="text-lg text-gray-600 leading-relaxed">
            We are currently preparing a showcase of the solutions,
            applications and technology projects we have been working on.
            Check back soon to explore what StrongHold Digital Solutions
            is building.
          </p>
        </div>
      </section>

      <CtaBand
        title="Want us to build something for you?"
        text="Tell us what you have in mind and we will get back to you."
      />
    </>
  );
}