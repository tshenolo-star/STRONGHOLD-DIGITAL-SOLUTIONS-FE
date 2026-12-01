import SectionHeading from "@/components/common/SectionHeading";
import { values } from "@/data/about";

export default function ValuesGrid() {
  return (
    <section className="bg-mist py-16 md:py-24">
      <div className="container-x">
        <SectionHeading title="What we stand for" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} data-anim className="rounded-xl border-l-4 border-teal-500 bg-white p-6">
              <h3 className="text-lg font-bold">{value.title}</h3>
              <p className="mt-2 leading-relaxed text-navy-700">{value.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
