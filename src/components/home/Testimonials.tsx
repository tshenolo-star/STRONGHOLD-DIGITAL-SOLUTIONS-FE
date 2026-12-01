import SectionHeading from "@/components/common/SectionHeading";
import { testimonials, testimonialsSection } from "@/data/home";

export default function Testimonials() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading title={testimonialsSection.title} text={testimonialsSection.text} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <figure key={`${item.name}-${index}`} data-anim className="flex flex-col rounded-xl border border-line p-6">
              <span className="self-start rounded bg-amber-500/20 px-2 py-0.5 text-xs font-bold text-navy-800">
                Placeholder
              </span>
              <blockquote className="mt-4 flex-1 leading-relaxed text-navy-800">&ldquo;{item.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 border-t border-line pt-4">
                <p className="font-bold">{item.name}</p>
                <p className="text-sm text-navy-700">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
