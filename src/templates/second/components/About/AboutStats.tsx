import Image from "next/image";
import type { AboutStatItem } from "@/templates/second/types/about";

interface AboutStatsProps {
  stats: AboutStatItem[];
  className?: string;
}

export default function AboutStats({ stats, className = "" }: AboutStatsProps) {
  return (
    <section
      aria-label="Key Milestones and Statistics"
      className={`w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-12 ${className}`}
    >
      <div className="relative mx-auto flex w-full max-w-[1440px] overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg">
        {/* Background Image */}
        <Image
          src="/second/images/about/stats-bg.png"
          alt="Salezy Achievements"
          fill
          sizes="100vw"
          className="object-cover"
        />

        {/* Deep Brand Color Overlay (#280900 / 85% opacity) */}
        <div className="absolute inset-0 bg-[#280900]/85 backdrop-blur-[1px]" />

        {/* 5-Column Stats Grid */}
        <div className="relative z-10 grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 px-6 py-12 sm:px-10 sm:py-16 text-center text-white">
          {stats.map((stat, idx) => (
            <div
              key={stat.id || idx}
              className="flex flex-col items-center justify-center gap-1.5"
            >
              <span className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-white drop-shadow-xs">
                {stat.number}
              </span>
              <span className="text-xs sm:text-sm lg:text-base font-medium text-white/90">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
