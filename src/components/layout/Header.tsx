import Link from "next/link";
import Logo from "@/components/common/Logo";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";
import { ctaLink } from "@/data/nav";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="container-x flex h-[76px] items-center justify-between gap-4">
        <Logo />
        <div className="flex shrink-0 items-center xl:gap-8">
          <nav aria-label="Main" className="hidden xl:block">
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
