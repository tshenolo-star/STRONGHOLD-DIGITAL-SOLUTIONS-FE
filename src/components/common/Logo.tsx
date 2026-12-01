import Link from "next/link";
import Image from "next/image";
import { images } from "@/data/images";

export default function Logo() {
  const { src, alt, width, height } = images.logoHeader;

  return (
    <Link href="/" aria-label="StrongHold Digital Solutions home" className="block min-w-0 shrink">
      <Image src={src} alt={alt} width={width} height={height} priority className="h-9 w-auto max-w-full sm:h-11" />
    </Link>
  );
}
