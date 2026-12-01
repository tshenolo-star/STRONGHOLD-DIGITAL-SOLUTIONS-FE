import type { Metadata } from "next";
import TermsBanner from "@/components/legal/TermsBanner";
import LegalContent from "@/components/legal/LegalContent";
import { termsDocument } from "@/data/legal";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <>
      <TermsBanner />
      <LegalContent document={termsDocument} related={{ href: "/privacy", label: "Privacy Policy" }} />
    </>
  );
}
