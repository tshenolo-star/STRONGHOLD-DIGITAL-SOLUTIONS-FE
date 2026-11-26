import Image from "next/image";
import { contactContent } from "@/data/contact";

export default function ContactPanel() {
  const { image, title, text } = contactContent.panel;

  return (
    <div
      data-reveal
      className="relative min-h-[280px] overflow-hidden rounded-2xl border border-line bg-navy-900 sm:min-h-[340px] h-full"
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/70 to-navy-900/10" />
      <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
        <p className="text-2xl font-bold text-white">{title}</p>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/80">{text}</p>
      </div>
    </div>
  );
}
