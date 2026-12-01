import Image from "next/image";
import { nextSteps } from "@/data/quote";
import { images } from "@/data/images";

export default function QuoteBanner() {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      <div className="absolute inset-x-0 top-0 h-[520px] lg:inset-0 lg:h-auto">
        <Image
          src={images.quoteBanner.src}
          alt={images.quoteBanner.alt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-left lg:object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-900/70 via-navy-900/75 to-navy-900 lg:bg-gradient-to-r lg:from-navy-900/70 lg:via-navy-900/80 lg:to-navy-900/60" />
      </div>
      <div className="container-x relative grid items-center gap-10 py-16 md:py-20 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 data-anim className="text-4xl font-bold leading-tight md:text-5xl">
            Tell us about your project and get a written proposal
          </h1>
          <p data-anim className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
            Share a few details and we will come back with questions, then a clear quote with scope, assumptions and
            timing. There is no pressure to buy.
          </p>
        </div>
        <ol className="space-y-4">
          {nextSteps.map((step, index) => (
            <li key={step.title} className="flex gap-4 rounded-xl bg-white p-5 text-navy-900">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-800 font-display font-bold text-white">
                {index + 1}
              </span>
              <div>
                <p className="font-bold">{step.title}</p>
                <p className="text-sm text-navy-700">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}