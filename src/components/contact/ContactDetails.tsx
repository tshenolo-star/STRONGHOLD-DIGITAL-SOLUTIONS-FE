import { ClockIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/common/Icons";
import { site } from "@/data/site";

export default function ContactDetails({ onDark = false }: { onDark?: boolean }) {
  const items = [
    { Icon: MailIcon, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { Icon: PhoneIcon, label: "Phone", value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    { Icon: WhatsAppIcon, label: "WhatsApp", value: "Message us on WhatsApp", href: `https://wa.me/${site.whatsapp}` },
    { Icon: PinIcon, label: "Service area", value: site.location, href: "" },
    { Icon: ClockIcon, label: "Opening hours", value: site.hours, href: "" },
  ];

  return (
    <ul className="space-y-5">
      {items.map(({ Icon, label, value, href }) => (
        <li key={label} className="flex gap-4">
          <Icon className={`mt-0.5 h-6 w-6 shrink-0 ${onDark ? "text-teal-500" : "text-teal-700"}`} />
          <div>
            <p className="font-bold">{label}</p>
            {href ? (
              <a href={href} className={onDark ? "text-white/80 hover:text-teal-500" : "text-navy-700 hover:text-teal-700"}>
                {value}
              </a>
            ) : (
              <p className={onDark ? "text-white/80" : "text-navy-700"}>{value}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
