import Image from "next/image";
import type { AboutStatsData } from "@/templates/second/types/about";
import { formatCompact } from "@/lib/format";

interface AboutStatsProps {
  data: AboutStatsData;
  className?: string;
}

export default function AboutStats({ data, className = "" }: AboutStatsProps) {
  if (!data.items.length) return null;

  return (
    <section
      aria-label="Key milestones and statistics"
      className={`w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-12 ${className}`}
    >
      <div className="relative mx-auto flex w-full max-w-[1440px] overflow-hidden rounded-2xl shadow-lg sm:rounded-3xl">
        <Image
          src={data.backgroundImage}
          alt={data.backgroundAlt ?? ""}
          fill
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-[#280900]/85 backdrop-blur-[1px]" />

        {/* The grid tracks the number of stats, so adding or removing one
            re-flows instead of leaving a gap. */}
        <div className="relative z-10 grid w-full grid-cols-2 gap-6 px-6 py-12 text-center text-white sm:gap-8 sm:px-10 sm:py-16 md:grid-cols-3 lg:grid-cols-5">
          {data.items.map((stat) => (
            <div key={stat.id} className="flex flex-col items-center justify-center gap-1.5">
              <span className="text-3xl font-extrabold tracking-tight text-white drop-shadow-xs sm:text-4xl lg:text-[44px]">
                {formatCompact(stat.value)}
                {stat.suffix}
              </span>
              <span className="text-xs font-medium text-white/90 sm:text-sm lg:text-base">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
