
import Link from "next/link";

export default function FeaturedProject() {
  return (
    <section className="bg-navy-900 py-20 text-white md:py-28">
      <div className="container-x mx-auto max-w-3xl text-center">

        <p data-anim className="font-display text-sm font-bold uppercase tracking-widest text-amber-500">
          Our portfolio
        </p>

        <h2 data-anim className="mt-4 text-3xl font-bold md:text-5xl">
          Exciting projects coming soon.
        </h2>

        <p data-anim className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
          We're working on showcasing our projects, solutions and
          the technology we build for businesses. Check back soon
          to see what StrongHold has been working on.
        </p>

        <div data-anim className="mt-8">
          <Link href="/contact" className="btn btn-teal">
            Start a project with us
          </Link>
        </div>

      </div>
    </section>
  );
}
