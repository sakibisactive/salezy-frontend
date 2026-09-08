import type { ReactNode } from "react";

export interface SectionHeadingProps {

  title: string;

  id?: string;

  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  title,
  id,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex w-full items-center justify-between gap-4 ${className ?? ""}`}
    >
      <h2
        id={id}
        className="text-section-title font-bold uppercase text-ink-title"
      >
        {title}
      </h2>
      {action}
    </div>
  );
}
