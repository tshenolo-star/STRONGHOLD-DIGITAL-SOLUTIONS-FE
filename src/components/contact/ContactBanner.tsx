import Image from "next/image";
import { site } from "@/data/site";
import { images } from "@/data/images";

export default function ContactBanner() {
  return (
    <section className="bg-navy-900 text-white lg:grid">
      <Image
        src={images.contactBanner.src}
        alt={images.contactBanner.alt}
        width={0}
        height={0}
        priority
        sizes="100vw"
        className="h-auto w-full lg:col-start-1 lg:row-start-1 lg:h-full lg:max-h-[560px] lg:self-stretch lg:object-cover"
      />
      <div className="container-x py-12 md:py-16 lg:col-start-1 lg:row-start-1 lg:self-center lg:py-20">
        <h1 data-anim className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
          Tell us what you need and we will tell you how we can help
        </h1>
        <p data-anim className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">
          Whether you need a website, a security review or advice on where to start, send us a message. {site.responseTime}
        </p>
      </div>
    </section>
  );
}