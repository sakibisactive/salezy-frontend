import type { ContactHeroData } from "@/templates/second/types/contact";

interface ContactHeroProps {
  data: ContactHeroData;
  className?: string;
}

export default function ContactHero({ data, className = "" }: ContactHeroProps) {
  // Format headline with exactly 4 words per line: "Let us know how" / "we can help you"
  const renderHeadline = (rawText: string) => {
    const words = rawText.split(" ");
    if (words.length >= 8) {
      return (
        <>
          {words.slice(0, 4).join(" ")}
          <br />
          {words.slice(4).join(" ")}
        </>
      );
    }
    return rawText;
  };

  return (
    <section
      aria-label="How can we help you"
      className={`w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-14 ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row items-start gap-8 lg:gap-12 xl:gap-16">
        {/* Left Column: Headline & Overview (Expanded to 460-480px width) */}
        <div className="flex w-full lg:w-[440px] xl:w-[480px] flex-col items-start gap-4 shrink-0">
          <span className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#FF6900]">
            {data.badge}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1E202C] leading-[1.22] tracking-tight">
            {renderHeadline(data.headline)}
          </h1>

          <div className="flex flex-col gap-3.5 text-sm sm:text-base text-[#454A5F] leading-relaxed pt-1 w-full">
            {data.paragraphs.map((p, idx) => (
              <p key={idx} className="w-full">
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Right Column: 2x2 Services Grid (Expands to fill all remaining width seamlessly) */}
        <div className="grid w-full flex-1 grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10 xl:gap-12">
          {data.services.map((srv) => (
            <div
              key={srv.id}
              className="flex flex-col items-start gap-2.5 p-1 transition-transform duration-200 hover:translate-x-1 w-full"
            >
              <h3 className="text-lg sm:text-xl font-bold text-[#1E202C] tracking-tight">
                {srv.title}
              </h3>
              <p className="text-sm sm:text-base text-[#454A5F] leading-relaxed w-full">
                {srv.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
