import type { Metadata } from "next";
import PrivacyBanner from "@/components/legal/PrivacyBanner";
import LegalContent from "@/components/legal/LegalContent";
import { privacyDocument } from "@/data/legal";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PrivacyBanner />
      <LegalContent document={privacyDocument} related={{ href: "/terms", label: "Terms of Service" }} />
    </>
  );
}
