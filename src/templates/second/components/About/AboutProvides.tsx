import Link from "next/link";
import Image from "next/image";
import type { AboutProvidesData } from "@/templates/second/types/about";
import HighlightedHeading from "@/templates/second/components/ui/HighlightedHeading";

interface AboutProvidesProps {
  data: AboutProvidesData;
  className?: string;
}

export default function AboutProvides({ data, className = "" }: AboutProvidesProps) {
  const { title, titleHighlight, items } = data;
  if (!items.length) return null;

  return (
    <section
      aria-label="What We Provide"
      className={`w-full bg-surface px-4 py-12 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-16 ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-10 sm:gap-14">
        {/* Section Heading with orange 'Provide?' */}
        <HighlightedHeading
          text={title}
          highlight={titleHighlight}
          className="text-center text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-[36px]"
        />

        {/* 3-Column Responsive Feature Card Grid */}
        <div className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center rounded-2xl border border-border bg-white p-8 sm:p-10 shadow-[0_2px_12px_rgba(0,0,0,0.02)] transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:shadow-lg group"
            >
              {/* Feature Icon (90x90px) */}
              <div className="relative mb-4 flex h-[90px] w-[90px] items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={90}
                  height={90}
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-[22px] font-bold text-ink tracking-tight">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-2 text-sm sm:text-base text-subtle leading-relaxed line-clamp-3">
                {item.description}
              </p>

              {/* Read More Link */}
              <Link
                href={item.href}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand transition-colors hover:text-brand-strong"
              >
                <span>{item.linkText || "Read more"}</span>
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
