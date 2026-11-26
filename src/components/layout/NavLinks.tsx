"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/data/nav";

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <ul className="hidden items-center gap-7 xl:flex">
      {navLinks.map((link) => {
        const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`text-sm font-semibold transition-colors ${
                active ? "text-teal-700 underline decoration-2 underline-offset-8" : "text-navy-800 hover:text-teal-700"
              }`}
            >
              {link.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
