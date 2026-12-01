import Link from "next/link";
import CheckList from "@/components/common/CheckList";
import { freeCheck } from "@/data/home";

export default function FreeCheck() {
  return (
    <section id="free-check" className="scroll-mt-24 bg-teal-100 py-16 md:py-24">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div data-anim="left">
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">{freeCheck.title}</h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-navy-800">{freeCheck.text}</p>
          <Link
            href={`/contact?service=${encodeURIComponent(freeCheck.cta.service)}`}
            className="btn btn-primary mt-8"
          >
            {freeCheck.cta.label}
          </Link>
        </div>
        <div data-anim="right" className="rounded-xl bg-white p-6 sm:p-8">
          <p className="font-display text-lg font-bold">What the free check includes</p>
          <div className="mt-4">
            <CheckList items={freeCheck.points} />
          </div>
        </div>
      </div>
    </section>
  );
}
