import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";
import CheckList from "@/components/common/CheckList";
import { supportPackages, packageNotes } from "@/data/packages";

export default function ManagedPackages() {
  return (
    <section id="support-packages" className="scroll-mt-24 bg-navy-900 py-16 text-white md:py-24">
      <div className="container-x">
        <SectionHeading
          title="Monthly IT support packages"
          text="Predictable support for businesses that want their technology looked after. Choose the level that fits your team."
          light
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {supportPackages.map((pack) => (
            <div key={pack.name} data-anim className="flex flex-col rounded-lg border border-white/15 p-7">
              <h3 className="text-xl font-bold text-teal-500">{pack.name}</h3>
              <p className="mt-2 text-white/75">{pack.forWho}</p>
              <div className="mt-6 flex-1">
                <CheckList items={pack.includes} light />
              </div>
              <Link href="/quote" className="btn btn-teal mt-8">Ask about this package</Link>
            </div>
          ))}
        </div>
        <ul className="mt-8 space-y-2 text-sm text-white/70">
          {packageNotes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
