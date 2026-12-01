
import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import { serviceGroups } from "@/data/services";
import { ArrowIcon } from "@/components/common/Icons";

export default function ServicesOverview() {
  return (
    <section className="bg-mist py-16 md:py-24">
      <div className="container-x">

        <SectionHeading
          title="Our services"
          text="Use one service or combine them. Each one is delivered by the same team."
        />

        <div className="mt-10 grid gap-7 sm:grid-cols-2">

          {serviceGroups.map((group) => (
            <div key={group.id} data-anim className="flex">
            <article
              className="group flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >

              {/* Image at the top */}
              <div className="relative h-56 w-full overflow-hidden bg-slate-100 md:h-64">
                <Image
                  src={group.image}
                  alt={group.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Text underneath */}
              <div className="flex flex-1 flex-col p-6 md:p-7">

                <h3 className="text-xl font-bold leading-snug text-navy-900">
                  {group.title}
                </h3>

                <p className="mt-3 text-[15px] leading-7 text-navy-700">
                  {group.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-navy-800">
                  {group.items.slice(0, 3).map((item) => (
                    <li
                      key={item.title}
                      className="flex items-start gap-2.5"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500"
                        aria-hidden="true"
                      />
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <Link
                    href={`/services#${group.id}`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 transition-colors hover:text-teal-900"
                  >
                    See everything in {group.title.toLowerCase()}
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>

              </div>
            </article>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
