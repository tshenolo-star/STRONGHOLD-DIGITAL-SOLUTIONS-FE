import SectionHeading from "./SectionHeading";
import type { Faq } from "@/data/faqs";

type Props = {
  title?: string;
  faqs: Faq[];
};

export default function FaqSection({ title = "Frequently asked questions", faqs }: Props) {
  return (
    <section className="bg-mist py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading title={title} text="Cannot find your answer? Send us a message and we will help." />
        <div className="space-y-3">
          {faqs.map((faq) => (
            <details key={faq.question} data-anim className="group rounded-xl border border-line bg-white p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold">
                {faq.question}
                <span className="text-xl text-teal-700 transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-navy-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
