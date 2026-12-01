import SectionHeading from "@/components/common/SectionHeading";
import { coopPoints } from "@/data/about";

export default function CoopModel() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading
          title="Why a co-operative?"
          text="A co-operative is a business owned and run by its members. Here is what that means for the way we work."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {coopPoints.map((point, index) => (
            <div key={point.title} data-anim className="rounded-xl border border-line p-6">
              <p className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 font-display font-bold text-teal-700">
                {index + 1}
              </p>
              <h3 className="mt-4 text-lg font-bold">{point.title}</h3>
              <p className="mt-2 leading-relaxed text-navy-700">{point.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
