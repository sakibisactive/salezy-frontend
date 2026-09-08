import Link from "next/link";
import type { FooterLinkColumn as ColumnType } from "@/templates/second/types/footer";

export default function FooterLinkColumn({ column }: { column: ColumnType }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="text-base font-semibold text-white sm:text-lg">{column.heading}</h3>
      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-[#A6ACC4]">
        {column.links.map((link, index) => (
          <div key={link.label} className="flex items-center gap-2.5">
            <Link href={link.href} className="transition-colors hover:text-white">
              {link.label}
            </Link>
            {index < column.links.length - 1 && (
              <span className="text-xs text-[#A6ACC4]/60">•</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
