import SectionHeading from "@/components/common/SectionHeading";
import { clientSegments, industriesSection } from "@/data/home";

export default function ClientsServed() {
  return (
    <section id={industriesSection.id} className="scroll-mt-24 py-16 md:py-24">
      <div className="container-x">
        <SectionHeading title={industriesSection.title} text={industriesSection.text} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clientSegments.map((segment) => (
            <div key={segment.title} data-anim className="rounded-xl border border-line p-6">
              <h3 className="text-lg font-bold">{segment.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-700">{segment.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
