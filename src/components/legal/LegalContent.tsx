import Link from "next/link";
import type { LegalDocument } from "@/data/legal";

type Props = {
  document: LegalDocument;
  related: { href: string; label: string };
};

export default function LegalContent({ document, related }: Props) {
  return (
    <section className="py-14 md:py-20">
      <div className="container-x grid gap-12 lg:grid-cols-[260px_1fr]">
        <nav aria-label={`${document.title} contents`} className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-bold uppercase tracking-wide text-navy-700">On this page</p>
          <ol className="mt-3 space-y-2 text-sm">
            {document.sections.map((section, index) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="text-navy-800 hover:text-teal-700">
                  {index + 1}. {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-3xl">
          <p className="text-lg leading-relaxed text-navy-700">{document.intro}</p>
          {document.sections.map((section, index) => (
            <section key={section.id} id={section.id} className="mt-10 scroll-mt-28">
              <h2 className="text-2xl font-bold">
                {index + 1}. {section.heading}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-relaxed text-navy-700">
                  {paragraph}
                </p>
              ))}
              {section.points && (
                <ul className="mt-3 space-y-2 text-navy-700">
                  {section.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-relaxed">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
          <p className="mt-12 border-t border-line pt-6 text-sm text-navy-700">
            See also our{" "}
            <Link href={related.href} className="font-bold text-teal-700 hover:underline">
              {related.label}
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
