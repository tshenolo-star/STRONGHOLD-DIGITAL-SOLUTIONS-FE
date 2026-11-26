import Link from "next/link";
import Image from "next/image";
import { images } from "@/data/images";

export default function Logo() {
  const { src, alt, width, height } = images.logoHeader;

  return (
    <Link href="/" aria-label="StrongHold Digital Solutions home" className="block shrink-0">
      <Image src={src} alt={alt} width={width} height={height} priority className="h-10 w-auto sm:h-11" />
    </Link>
  );
}
