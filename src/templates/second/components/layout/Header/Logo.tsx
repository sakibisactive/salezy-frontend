import Image from "next/image";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <Image
        src="/second/icons/logo/logo-mark.svg"
        alt="Salezy Logo"
        width={25}
        height={29}
        className="h-[29px] w-[25px] object-contain"
        loading="eager"
      />
      <span className="font-logo text-[23px] tracking-wider text-ink uppercase">Salezy</span>
    </Link>
  );
}
