import Image from "next/image";
import type { AboutPerformanceData } from "@/templates/second/types/about";
import HighlightedHeading from "@/templates/second/components/ui/HighlightedHeading";

interface AboutPerformanceProps {
  data: AboutPerformanceData;
  className?: string;
}

export default function AboutPerformance({
  data,
  className = "",
}: AboutPerformanceProps) {
  return (
    <section
      aria-label="Our Performance"
      className={`w-full bg-surface px-4 py-12 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-16 ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 sm:gap-16">
        {/* Top 2-Column Showcase */}
        <div className="flex w-full flex-col lg:flex-row items-center gap-10 lg:gap-12 xl:gap-16">
          {/* Left Dual Images Collage with Orange Borders & Staggered Heights */}
          <div className="relative flex w-full flex-1 items-center justify-center gap-4 sm:gap-6 min-h-[360px] sm:min-h-[480px] lg:min-h-[610px]">
            {data.images && data.images[0] && (
              <div className="relative h-[280px] sm:h-[380px] lg:h-[433px] w-1/2 overflow-hidden rounded-2xl border-2 border-brand shadow-sm">
                <Image
                  src={data.images[0]}
                  alt={data.imageAlts?.[0] ?? ""}
                  fill
                  sizes="(max-width: 1024px) 50vw, 285px"
                  className="object-cover"
                />
              </div>
            )}
            {data.images && data.images[1] && (
              <div className="relative h-[340px] sm:h-[460px] lg:h-[610px] w-1/2 overflow-hidden rounded-2xl border-2 border-brand shadow-sm">
                <Image
                  src={data.images[1]}
                  alt={data.imageAlts?.[1] ?? ""}
                  fill
                  sizes="(max-width: 1024px) 50vw, 370px"
                  className="object-cover"
                />
              </div>
            )}
          </div>

          {/* Right Narrative & Strategy */}
          <div className="flex w-full lg:w-[460px] xl:w-[485px] flex-col items-start gap-4">
            <span className="text-sm sm:text-base font-bold uppercase tracking-wider text-brand">
              {data.badge}
            </span>

            <HighlightedHeading
              text={data.headline}
              highlight={data.headlineHighlight}
              className="text-2xl font-bold leading-tight tracking-tight text-ink sm:text-3xl lg:text-[34px]"
            />

            <div className="flex flex-col gap-4 text-sm sm:text-base text-subtle leading-relaxed pt-2">
              {data.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 3-Pillar Row */}
        {data.pillars && data.pillars.length > 0 && (
          <div className="grid w-full grid-cols-1 md:grid-cols-3 gap-8 pt-4">
            {data.pillars.map((pillar) => (
              <div key={pillar.id} className="flex flex-col gap-3">
                <h3 className="text-xl sm:text-[22px] font-bold text-ink tracking-tight">
                  {pillar.title}
                </h3>
                <p className="text-sm sm:text-base text-subtle leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
