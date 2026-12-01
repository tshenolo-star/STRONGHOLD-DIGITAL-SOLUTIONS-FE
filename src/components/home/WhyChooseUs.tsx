import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";
import { reasons } from "@/data/home";

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x">
        <SectionHeading
          title="Technology built for your business, not for the sake of tech"
          text="We combine technical skill with an understanding of what makes your business grow and stay safe."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason) => (
            <div key={reason.title} data-anim className="rounded-xl border-l-4 border-teal-500 bg-mist p-6">
              <h3 className="text-lg font-bold">{reason.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-navy-700">{reason.text}</p>
              {reason.title.startsWith("POPIA") && (
                <Link href="/privacy" className="mt-3 inline-block text-sm font-bold text-teal-700 hover:underline">
                  Read our Privacy Policy
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
