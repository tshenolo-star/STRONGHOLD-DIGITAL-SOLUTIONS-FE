import SectionHeading from "@/components/common/SectionHeading";
import { clientSegments } from "@/data/home";

export default function ClientsServed() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading
          title="Who we support"
          text="We work with businesses and individuals, and tailor the service to the size of your environment and the support you need."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {clientSegments.map((segment) => (
            <div key={segment.title} className="rounded-xl border border-line p-6">
              <h3 className="text-lg font-bold">{segment.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-700">{segment.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
