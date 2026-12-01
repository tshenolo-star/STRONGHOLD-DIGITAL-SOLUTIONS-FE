import Link from "next/link";
import Image from "next/image";
import { images } from "@/data/images";
import { serviceGroups } from "@/data/services";
import { serviceIcons, ArrowIcon } from "@/components/common/Icons";

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <Image
        src={images.homeHero.src}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-navy-900/70" aria-hidden="true" />

      <div className="container-x relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h1 data-anim className="text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Dependable software, IT support and cybersecurity for businesses in the Vaal and beyond.
          </h1>
          <p data-anim className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            StrongHold develops software, supports your IT, secures your network and runs your cloud services, so you
            can focus on your business.
          </p>
          <div data-anim className="mt-8 flex flex-wrap gap-3">
            <Link href="/quote" className="btn btn-teal">Request a quote</Link>
            <Link href="/projects" className="btn btn-outline-light">See our work</Link>
          </div>
        </div>

        <div data-anim="right" className="rounded-lg bg-white p-5 text-navy-900 sm:p-6">
          <p className="font-display text-lg font-bold">What we can help with</p>
          <ul className="mt-4 divide-y divide-line">
            {serviceGroups.map((group) => {
              const Icon = serviceIcons[group.icon];
              return (
                <li key={group.id}>
                  <Link href={`/services#${group.id}`} className="group flex items-center gap-4 py-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100">
                      <Icon className="h-5 w-5 text-teal-700" />
                    </span>
                    <span className="flex-1 font-semibold group-hover:text-teal-700">{group.title}</span>
                    <ArrowIcon className="h-4 w-4 text-navy-700 group-hover:text-teal-700" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
