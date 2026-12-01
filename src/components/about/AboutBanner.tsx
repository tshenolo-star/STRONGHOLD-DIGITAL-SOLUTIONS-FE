import Image from "next/image";
import { images } from "@/data/images";

export default function AboutBanner() {
  return (
    <section className="overflow-hidden bg-navy-800 text-white">
      <div className="container-x grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2">
        <div>
          <h1 data-anim className="text-4xl font-bold leading-tight md:text-5xl">
            Technology partners who build, support and protect your digital systems
          </h1>
          <p data-anim className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">
            StrongHold is a registered co-operative of ten members in the Vaal, delivering software, IT support, cybersecurity and cloud services you can depend on.
          </p>
        </div>
        <div className="relative">
          <Image
            src={images.aboutBanner.src}
            alt={images.aboutBanner.alt}
            width={640}
            height={440}
            className="relative aspect-[4/3] w-full rounded-lg object-cover"
          />
        </div>
      </div>
    </section>
  );
}
