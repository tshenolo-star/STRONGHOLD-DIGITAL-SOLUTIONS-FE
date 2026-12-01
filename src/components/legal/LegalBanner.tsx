type Props = {
  title: string;
  text: string;
  updated: string;
  tone: "light" | "dark";
};

export default function LegalBanner({ title, text, updated, tone }: Props) {
  const dark = tone === "dark";

  return (
    <section
      className={
        dark
          ? "bg-navy-800 bg-[url('/images/footer-pattern.svg')] text-white"
          : "border-b border-line bg-mist text-navy-900"
      }
    >
      <div className="container-x py-14 md:py-20">
        <h1 data-anim className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
        <p className={`mt-5 max-w-2xl text-lg leading-relaxed ${dark ? "text-white/80" : "text-navy-700"}`}>{text}</p>
        <p data-anim className={`mt-5 text-sm font-semibold ${dark ? "text-teal-500" : "text-teal-700"}`}>Last updated: {updated}</p>
      </div>
    </section>
  );
}
