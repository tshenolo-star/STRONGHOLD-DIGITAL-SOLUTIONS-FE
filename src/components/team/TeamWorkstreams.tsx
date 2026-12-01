import SectionHeading from "@/components/common/SectionHeading";
import { workstreams } from "@/data/team";

export default function TeamWorkstreams() {
  return (
    <section className="bg-navy-900 py-16 text-white md:py-24">
      <div className="container-x">
        <SectionHeading
          title="How we are organised"
          text="Every area of the business has a clear owner, and every project has a named lead, an agreed scope, a timeline, acceptance criteria and a handover record."
          light
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {workstreams.map((stream) => (
            <div key={stream.role} data-anim className="rounded-xl border border-white/15 p-6">
              <h3 className="text-lg font-bold text-teal-500">{stream.role}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/80">{stream.responsibility}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
