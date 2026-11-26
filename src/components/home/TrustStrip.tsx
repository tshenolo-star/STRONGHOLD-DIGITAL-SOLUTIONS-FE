import { trustFacts } from "@/data/home";

export default function TrustStrip() {
  return (
    <section className="border-b border-line bg-white">
      <div className="container-x grid grid-cols-2 gap-6 py-8 md:grid-cols-4">
        {trustFacts.map((fact) => (
          <div key={fact.label}>
            <p className="font-display text-3xl font-bold text-teal-700">{fact.value}</p>
            <p className="mt-1 text-sm leading-snug text-navy-700">{fact.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
