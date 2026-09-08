export interface CategoryBadgeProps {
  label: string;
}

export function CategoryBadge({ label }: CategoryBadgeProps) {
  return (
    <span className="flex min-w-[66.944px] shrink-0 justify-center rounded-md border-[0.797px] border-brand/40 bg-info-light p-1 text-center text-2xs font-semibold text-info">
      {label}
    </span>
  );
}
