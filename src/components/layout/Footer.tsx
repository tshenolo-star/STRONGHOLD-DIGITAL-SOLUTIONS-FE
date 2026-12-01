import Link from "next/link";
import Image from "next/image";
import SocialIcons from "@/components/common/SocialIcons";
import { images } from "@/data/images";
import { navLinks, ctaLink } from "@/data/nav";
import { serviceGroups } from "@/data/services";
import { site } from "@/data/site";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/common/Icons";
import CompanyProfile from "./CompanyProfile";
import { legalLinks } from "@/data/nav";

export default function Footer() {
  const { src, alt, width, height } = images.logoFull;

  return (
    <footer className="bg-navy-900 bg-[url('/images/footer-pattern.svg')] text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.3fr_1.2fr]">
        <div data-anim>
          <div className="inline-block rounded-lg bg-white p-3">
            <Image src={src} alt={alt} width={width} height={height} className="h-auto w-[180px]" />
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/75">{site.tagline}</p>
          <div className="mt-5">
            <SocialIcons />
          </div>
        </div>

        <div data-anim>
          <h2 className="text-base font-bold">Pages</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[...navLinks, ctaLink].map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-white/80 hover:text-teal-500">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-anim>
          <h2 className="text-base font-bold">Services</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {serviceGroups.map((group) => (
              <li key={group.id}>
                <Link href={`/services#${group.id}`} className="text-white/80 hover:text-teal-500">
                  {group.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div data-anim>
          <h2 className="text-base font-bold">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/80">
            <li className="flex gap-3">
              <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" />
              <a href={`mailto:${site.email}`} className="hover:text-teal-500">{site.email}</a>
            </li>
            <li className="flex gap-3">
              <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" />
              <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-teal-500">{site.phone}</a>
            </li>
            <li className="flex gap-3">
              <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" />
              <span>{site.location}</span>
            </li>
          </ul>
        </div>
      </div>
      <CompanyProfile />
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-teal-500">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
