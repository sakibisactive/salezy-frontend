export interface SubNavDividerProps {
  className?: string;
}

export function SubNavDivider({ className }: SubNavDividerProps) {
  return (
    <span
      aria-hidden
      className={`hidden h-6 w-px shrink-0 bg-white xl:block ${className ?? ""}`}
    />
  );
}
