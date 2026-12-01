import Link from "next/link";

type Props = {
  title?: string;
  text?: string;
};

export default function CtaBand({
  title = "Tell us what you need",
  text = "Send us a message and we will reply with the next steps.",
}: Props) {
  return (
    <section className="bg-teal-100">
      <div data-anim className="container-x flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
        <div>
          <h2 className="text-2xl font-bold md:text-3xl">{title}</h2>
          <p className="mt-2 max-w-xl text-navy-800">{text}</p>
        </div>
        <Link href="/contact" className="btn btn-primary shrink-0">
          Get in touch
        </Link>
      </div>
    </section>
  );
}
