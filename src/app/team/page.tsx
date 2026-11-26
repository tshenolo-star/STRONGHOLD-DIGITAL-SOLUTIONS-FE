import type { Metadata } from "next";
import TeamBanner from "@/components/team/TeamBanner";
import TeamGrid from "@/components/team/TeamGrid";
import TeamWorkstreams from "@/components/team/TeamWorkstreams";
import CtaBand from "@/components/common/CtaBand";

export const metadata: Metadata = { title: "Meet the team" };

export default function TeamPage() {
  return (
    <>
      <TeamBanner />
      <TeamGrid />
      <TeamWorkstreams />
      <CtaBand title="Have a project in mind?" text="We would like to hear about it." />
    </>
  );
}
