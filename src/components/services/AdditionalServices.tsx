import SectionHeading from "@/components/common/SectionHeading";
import { additionalServices, partnerNote } from "@/data/services";

export default function AdditionalServices() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading title="Additional services we can scope" text={partnerNote} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {additionalServices.map((service) => (
            <div key={service.title} data-anim className="rounded-xl border-l-4 border-amber-500 bg-mist p-6">
              <h3 className="text-lg font-bold">{service.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-700">{service.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
