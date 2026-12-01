import Link from "next/link";
import { serviceGroups } from "@/data/services";
import { serviceIcons } from "@/components/common/Icons";

export default function ServicesBanner() {
  return (
    <section className="border-b border-line bg-mist">
      <div className="container-x grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h1 data-anim className="text-4xl font-bold leading-tight md:text-5xl">
            Software, IT support, security and cloud from one dependable team
          </h1>
          <p data-anim className="mt-5 max-w-xl text-lg leading-relaxed text-navy-700">
            Choose one service or combine them. Every project starts with a conversation about what you need, and ends
            with a system you understand.
          </p>
          <Link href="/contact" className="btn btn-primary mt-8">Request a quote</Link>
        </div>

        <ul className="grid gap-3 sm:grid-cols-2">
          {serviceGroups.map((group) => {
            const Icon = serviceIcons[group.icon];
            return (
              <li key={group.id}>
                <Link
                  href={`#${group.id}`}
                  className="flex h-full flex-col gap-3 rounded-xl border border-line bg-white p-5 transition-colors hover:border-teal-500"
                >
                  <Icon className="h-7 w-7 text-teal-700" />
                  <span className="font-bold">{group.title}</span>
                  <span className="text-sm text-navy-700">{group.items.length} services</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
