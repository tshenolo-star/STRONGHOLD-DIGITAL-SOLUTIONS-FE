import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/common/Icons";
import { site } from "@/data/site";

const items = [
  { Icon: MailIcon, label: "Email", value: site.email, href: `mailto:${site.email}` },
  { Icon: PhoneIcon, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
  { Icon: WhatsAppIcon, label: "WhatsApp", value: "Message us on WhatsApp", href: `https://wa.me/${site.whatsapp}` },
  { Icon: PinIcon, label: "Service area", value: site.location, href: "" },
  { Icon: ClockIcon, label: "Opening hours", value: site.hours, href: "" },
];

export default function ContactChips() {
  return (
    <ul className="mt-12 grid gap-4 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ Icon, label, value, href }) => (
        <li key={label} data-reveal className="flex gap-4 rounded-xl bg-mist p-5">
          <Icon className="mt-0.5 h-6 w-6 shrink-0 text-teal-700" />
          <div className="min-w-0">
            <p className="font-bold">{label}</p>
            {href ? (
              <a
                href={href}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="break-words text-navy-700 hover:text-teal-700"
              >
                {value}
              </a>
            ) : (
              <p className="text-navy-700">{value}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
