import { WhatsAppIcon } from "./Icons";
import { site } from "@/data/site";

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${site.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-md transition-opacity hover:opacity-90"
    >
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  );
}
