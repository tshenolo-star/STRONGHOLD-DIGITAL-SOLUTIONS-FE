import Link from "next/link";
import Logo from "@/components/common/Logo";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";
import { ctaLink } from "@/data/nav";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="container-x relative flex h-[76px] items-center justify-between gap-6">
        <Logo />
        <div className="flex items-center gap-8">
          <nav aria-label="Main">
            <NavLinks />
          </nav>
          <Link href={ctaLink.href} className="btn btn-primary hidden xl:inline-flex">
            {ctaLink.label}
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
