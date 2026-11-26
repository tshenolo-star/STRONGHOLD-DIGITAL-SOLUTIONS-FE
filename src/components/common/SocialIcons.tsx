import { FacebookIcon, InstagramIcon, LinkedInIcon, XIcon } from "./Icons";
import { socials } from "@/data/site";

const iconMap = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
};

export default function SocialIcons() {
  return (
    <ul className="flex gap-3">
      {socials.map((social) => {
        const Icon = iconMap[social.id as keyof typeof iconMap];
        return (
          <li key={social.id}>
            <a
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-teal-500 hover:bg-teal-500 hover:text-navy-900"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
