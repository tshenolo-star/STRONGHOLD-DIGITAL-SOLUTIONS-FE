import type { Metadata } from "next";
import ContactBanner from "@/components/contact/ContactBanner";
import ContactSection from "@/components/contact/ContactSection";
import FaqSection from "@/components/common/FaqSection";
import { generalFaqs } from "@/data/faqs";

export const metadata: Metadata = { title: "Get in touch" };

export default function ContactPage() {
  return (
    <>
      <ContactBanner />
      <ContactSection />
      <FaqSection title="Before you write" faqs={generalFaqs.slice(0, 4)} />
    </>
  );
}
