type Props = {
  title: string;
  text?: string;
  align?: "left" | "center";
  light?: boolean;
};

export default function SectionHeading({ title, text, align = "left", light = false }: Props) {
  const alignment = align === "center" ? "mx-auto text-center" : "";

  return (
    <div data-anim className={`max-w-2xl ${alignment}`}>
      <h2 className={`text-3xl font-bold leading-tight md:text-4xl ${light ? "text-white" : "text-navy-900"}`}>{title}</h2>
      {text && <p className={`mt-4 text-lg leading-relaxed ${light ? "text-white/80" : "text-navy-700"}`}>{text}</p>}
    </div>
  );
}
