import SectionHeading from "@/components/common/SectionHeading";
import { companyDetails } from "@/data/about";

export default function CompanyDetails() {
  return (
    <section className="bg-mist py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          title="Company details"
          text="StrongHold is a properly registered South African company, so you know exactly who you are dealing with."
        />
        <dl className="divide-y divide-line rounded-xl border border-line bg-white">
          {companyDetails.map((detail) => (
            <div key={detail.label} className="grid gap-1 p-5 sm:grid-cols-[1fr_1.6fr] sm:gap-6">
              <dt className="text-sm font-semibold text-navy-700">{detail.label}</dt>
              <dd className="font-bold">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
