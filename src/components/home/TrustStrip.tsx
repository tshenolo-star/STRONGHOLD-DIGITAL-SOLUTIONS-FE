import CountUp from "@/components/common/CountUp";
import { trustFacts } from "@/data/home";

export default function TrustStrip() {
  return (
    <section className="border-b border-line bg-white">
      <div className="container-x grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
        {trustFacts.map((fact) => (
          <div key={fact.label} data-anim>
            <p className="font-display text-3xl font-bold text-teal-700 md:text-4xl">
              {fact.count !== undefined ? <CountUp to={fact.count} suffix={fact.suffix} /> : fact.text}
            </p>
            <p className="mt-1 text-sm leading-snug text-navy-700">{fact.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
