import CountUp from "@/components/common/CountUp";
import { aboutStats } from "@/data/about";

export default function AboutStats() {
  return (
    <section className="bg-teal-100">
      <div className="container-x grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
        {aboutStats.map((stat) => (
          <div key={stat.label} data-anim className="text-center md:text-left">
            <p className="font-display text-4xl font-bold text-navy-800">
              {stat.count !== undefined ? <CountUp to={stat.count} /> : stat.value}
            </p>
            <p className="mt-1 text-sm font-semibold text-navy-700">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
