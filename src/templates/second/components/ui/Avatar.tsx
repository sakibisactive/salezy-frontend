import Image from "next/image";

interface AvatarProps {
  /** Photo URL. Falls back to `initials` when absent. */
  src?: string;
  initials: string;
  name?: string;
  size?: number;
  className?: string;
}

/**
 * Profile avatar with an initials fallback.
 *
 * One component for every avatar surface, so a backend that starts returning
 * photo URLs lights them up everywhere without touching call sites.
 */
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
