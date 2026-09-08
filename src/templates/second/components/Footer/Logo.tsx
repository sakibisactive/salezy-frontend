import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3">
      <Image
        src="/second/icons/logo/logo-mark.svg"
        alt="Salezy Logo"
        width={36}
        height={40}
        className="h-9 w-8 object-contain brightness-0 invert"
      />
      <span className="font-logo text-2xl font-black tracking-widest text-white uppercase sm:text-3xl">
        SALEZY
      </span>
    </Link>
  );
}
