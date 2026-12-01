import Link from "next/link";
import Image from "next/image";
import { serviceIcons } from "@/components/common/Icons";
import type { ServiceGroup as ServiceGroupType } from "@/data/services";

type Props = {
  group: ServiceGroupType;
  reversed?: boolean;
  tinted?: boolean;
};

export default function ServiceGroup({ group, reversed = false, tinted = false }: Props) {
  const Icon = serviceIcons[group.icon];

  return (
    <section id={group.id} className={`scroll-mt-24 py-16 md:py-24 ${tinted ? "bg-mist" : ""}`}>
      <div className="container-x">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div data-anim={reversed ? "right" : "left"} className={reversed ? "md:order-2" : ""}>
            <Icon className="h-10 w-10 text-teal-700" />
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">{group.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-700">{group.summary}</p>
            <p className="mt-4 rounded-lg bg-teal-100 px-4 py-3 text-[15px] text-navy-800">
              <span className="font-bold">Best for: </span>
              {group.bestFor}
            </p>
            <Link
              href={`/contact?service=${encodeURIComponent(group.title)}`}
              className="btn btn-outline mt-5"
            >
              Talk to us about this
            </Link>
          </div>
          <Image
            data-anim={reversed ? "left" : "right"}
            src={group.image}
            alt={group.imageAlt}
            width={640}
            height={440}
            className={`aspect-[16/11] w-full rounded-lg object-cover ${reversed ? "md:order-1" : ""}`}
          />
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {group.items.map((item) => (
            <article key={item.title} data-anim className="rounded-xl border border-line bg-white p-6">
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-700">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
