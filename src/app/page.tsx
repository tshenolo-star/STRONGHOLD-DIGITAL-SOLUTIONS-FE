import HomeHero from "@/components/home/HomeHero";
import TrustStrip from "@/components/home/TrustStrip";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ServicesOverview from "@/components/home/ServicesOverview";
import ClientsServed from "@/components/home/ClientsServed";
import FeaturedProject from "@/components/home/FeaturedProject";
import ProcessSteps from "@/components/common/ProcessSteps";
import FaqSection from "@/components/common/FaqSection";
import CtaBand from "@/components/common/CtaBand";
import { generalFaqs } from "@/data/faqs";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <TrustStrip />
      <WhyChooseUs />
      <ServicesOverview />
      <ClientsServed />
      <FeaturedProject />
      <ProcessSteps />
      <FaqSection faqs={generalFaqs.slice(0, 5)} />
      <CtaBand />
    </>
  );
}
