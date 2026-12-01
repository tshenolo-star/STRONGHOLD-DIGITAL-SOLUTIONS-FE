import LegalBanner from "./LegalBanner";
import { termsDocument } from "@/data/legal";

export default function TermsBanner() {
  return (
    <LegalBanner
      tone="light"
      title={termsDocument.title}
      text="The simple rules for using our website and working with us."
      updated={termsDocument.updated}
    />
  );
}
