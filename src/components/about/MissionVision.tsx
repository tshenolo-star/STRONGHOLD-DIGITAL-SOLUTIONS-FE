import { mission, vision } from "@/data/about";

export default function MissionVision() {
  return (
    <section className="bg-navy-900 py-16 text-white md:py-20">
      <div className="container-x grid gap-8 md:grid-cols-2">
        <div className="rounded-lg border border-white/15 p-8">
          <h2 className="text-2xl font-bold text-teal-500">Our mission</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/85">{mission}</p>
        </div>
        <div className="rounded-lg border border-white/15 p-8">
          <h2 className="text-2xl font-bold text-amber-500">Our vision</h2>
          <p className="mt-4 text-lg leading-relaxed text-white/85">{vision}</p>
        </div>
      </div>
    </section>
  );
}
