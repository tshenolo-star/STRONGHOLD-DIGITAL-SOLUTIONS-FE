import type { Metadata } from "next";
import AboutBanner from "@/components/about/AboutBanner";
import AboutStats from "@/components/about/AboutStats";
import OurStory from "@/components/about/OurStory";
import MissionVision from "@/components/about/MissionVision";
import CoopModel from "@/components/about/CoopModel";
import ValuesGrid from "@/components/about/ValuesGrid";
import CompanyDetails from "@/components/about/CompanyDetails";
import TeamPreview from "@/components/about/TeamPreview";
import CtaBand from "@/components/common/CtaBand";

export const metadata: Metadata = { title: "About us" };

export default function AboutPage() {
  return (
    <>
      <AboutBanner />
      <AboutStats />
      <OurStory />
      <MissionVision />
      <CoopModel />
      <ValuesGrid />
      <CompanyDetails />
      <TeamPreview />
      <CtaBand title="Want to work with us?" text="Tell us about your business and we will suggest where to start." />
    </>
  );
}
