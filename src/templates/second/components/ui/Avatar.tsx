import Image from "next/image";

interface AvatarProps {
  src?: string;
  initials: string;
  name?: string;
  size?: number;
  className?: string;
}

export default function Avatar({
  src,
  initials,
  name,
  size = 80,
  className = "",
}: AvatarProps) {
  const dimension = { width: size, height: size };

  if (src) {
    return (
      <Image
        src={src}
        alt={name ? `${name}'s profile photo` : "Profile photo"}
        {...dimension}
        className={`shrink-0 rounded-full object-cover ${className}`.trim()}
      />
    );
  }

  return (
    <span
      aria-label={name ? `${name}'s initials` : undefined}
      style={dimension}
      className={`flex shrink-0 items-center justify-center rounded-full bg-brand-soft font-bold text-brand-strong ${className}`.trim()}
    >
      {initials}
    </span>
  );
}
