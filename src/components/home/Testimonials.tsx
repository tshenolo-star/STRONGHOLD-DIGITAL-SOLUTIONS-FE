import SectionHeading from "@/components/common/SectionHeading";
import TestimonialCarousel from "./TestimonialCarousel";
import { testimonials, testimonialsSection } from "@/data/home";

export default function Testimonials() {
  return (
    <section className="pb-16 md:pb-24">
      <div className="container-x">
        <SectionHeading title={testimonialsSection.title} text={testimonialsSection.text} />
        <div data-anim className="mx-auto mt-10 max-w-3xl">
          <TestimonialCarousel items={testimonials} />
        </div>
      </div>
    </section>
  );
}