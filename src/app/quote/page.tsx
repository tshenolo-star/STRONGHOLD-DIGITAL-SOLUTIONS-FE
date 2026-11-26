import type { Metadata } from "next";
import QuoteBanner from "@/components/quote/QuoteBanner";
import QuoteSection from "@/components/quote/QuoteSection";
import FaqSection from "@/components/common/FaqSection";
import { generalFaqs } from "@/data/faqs";

export const metadata: Metadata = { title: "Request a quote" };

export default function QuotePage() {
  return (
    <>
      <QuoteBanner />
      <QuoteSection />
      <FaqSection title="About quotes and pricing" faqs={generalFaqs.slice(0, 4)} />
    </>
  );
}
