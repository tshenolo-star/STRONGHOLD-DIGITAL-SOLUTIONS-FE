import SectionHeading from "./SectionHeading";
import { processSteps } from "@/data/process";

export default function ProcessSteps() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading
          title="A clear process from first call to ongoing support"
          text="Every project follows the same clear path, so you always know what happens next."
        />
        <ol className="mt-10 grid gap-8 md:grid-cols-5">
          {processSteps.map((step, index) => (
            <li key={step.title} data-anim className="border-t-2 border-teal-500 pt-5">
              <p className="font-display text-sm font-bold text-teal-700">Step {index + 1}</p>
              <h3 className="mt-1 text-lg font-bold">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-700">{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
