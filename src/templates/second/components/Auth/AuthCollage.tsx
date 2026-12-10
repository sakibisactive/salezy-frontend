import Image from "next/image";

interface AuthCollageProps {
  className?: string;
}

export default function AuthCollage({ className = "" }: AuthCollageProps) {
  return (
    <div
      className={`relative hidden lg:flex flex-1 items-center justify-center min-h-[640px] max-w-[560px] xl:max-w-[590px] ${className}`}
    >
      <div className="relative w-full h-[640px] flex items-center justify-center">
        <Image
          src="/second/images/auth/auth-collage.webp"
          alt="Salezy Shopping & Lifestyle Collage"
          fill
          priority
          sizes="(max-width: 1024px) 0vw, (max-width: 1440px) 50vw, 590px"
          className="object-contain"
        />
      </div>
    </div>
  );
}
