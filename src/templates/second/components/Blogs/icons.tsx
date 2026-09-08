import type { IconProps } from "@/templates/second/types/icon";

export function ArrowCircleIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 8l4 4-4 4M8 12h8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
