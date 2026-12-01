import HomeHero from "@/components/home/HomeHero";
import TrustStrip from "@/components/home/TrustStrip";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ServicesOverview from "@/components/home/ServicesOverview";
import ClientsServed from "@/components/home/ClientsServed";
import FreeCheck from "@/components/home/FreeCheck";
import FeaturedProject from "@/components/home/FeaturedProject";
import Testimonials from "@/components/home/Testimonials";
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
      <FreeCheck />
      <FeaturedProject />
      <ProcessSteps />
      <Testimonials />
      <FaqSection faqs={generalFaqs.slice(0, 5)} />
      <CtaBand />
    </>
  );
}
