import LegalBanner from "./LegalBanner";
import { privacyDocument } from "@/data/legal";

export default function PrivacyBanner() {
  return (
    <LegalBanner
      tone="dark"
      title={privacyDocument.title}
      text="How we collect, use and protect your personal information under POPIA."
      updated={privacyDocument.updated}
    />
  );
}
