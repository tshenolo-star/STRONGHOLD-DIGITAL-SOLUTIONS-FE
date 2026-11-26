import type { Metadata } from "next";
import ServicesBanner from "@/components/services/ServicesBanner";
import ServiceGroup from "@/components/services/ServiceGroup";
import ManagedPackages from "@/components/services/ManagedPackages";
import AdditionalServices from "@/components/services/AdditionalServices";
import ProcessSteps from "@/components/common/ProcessSteps";
import FaqSection from "@/components/common/FaqSection";
import CtaBand from "@/components/common/CtaBand";
import { serviceGroups } from "@/data/services";
import { generalFaqs } from "@/data/faqs";

export const metadata: Metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <>
      <ServicesBanner />
      {serviceGroups.map((group, index) => (
        <ServiceGroup key={group.id} group={group} reversed={index % 2 === 1} tinted={index % 2 === 1} />
      ))}
      <ManagedPackages />
      <AdditionalServices />
      <ProcessSteps />
      <FaqSection faqs={generalFaqs.slice(3)} />
      <CtaBand title="Not sure which service you need?" text="Describe your situation and we will point you in the right direction." />
    </>
  );
}
