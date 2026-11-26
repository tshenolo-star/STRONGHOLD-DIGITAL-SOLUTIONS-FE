import ContactForm from "./ContactForm";
import ContactDetails from "./ContactDetails";

export default function ContactSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container-x grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">Send us a message</h2>
          <p className="mt-2 text-navy-700">The more detail you share, the better we can prepare for our first conversation.</p>
          <div className="mt-8">
            <ContactForm />
          </div>
        </div>
        <aside className="h-fit rounded-xl bg-mist p-7">
          <h2 className="mb-6 text-2xl font-bold">Contact details</h2>
          <ContactDetails />
        </aside>
      </div>
    </section>
  );
}