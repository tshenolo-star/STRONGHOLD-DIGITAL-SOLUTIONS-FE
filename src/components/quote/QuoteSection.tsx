import QuoteForm from "./QuoteForm";
import ContactDetails from "@/components/contact/ContactDetails";

export default function QuoteSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">Your project details</h2>
          <p className="mt-2 text-navy-700">The more you tell us, the more useful our first conversation will be.</p>
          <div className="mt-8">
            <QuoteForm />
          </div>
        </div>
        <aside className="h-fit rounded-xl bg-mist p-7">
          <h2 className="mb-6 text-2xl font-bold">Prefer to talk?</h2>
          <ContactDetails />
        </aside>
      </div>
    </section>
  );
}
