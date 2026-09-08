import Image from "next/image";

export interface IconProps {

  src: string;

  width: number;

  height: number;

  alt?: string;

  className?: string;
}

export function Icon({ src, width, height, alt = "", className }: IconProps) {
  return (
    <span
      className={`flex shrink-0 items-center justify-center ${className ?? ""}`}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        unoptimized
        className="block max-h-full max-w-full object-contain"
      />
    </span>
  );
}
