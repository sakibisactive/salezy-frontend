import Image from "next/image";
import Link from "next/link";
import type { AboutTeamSectionData } from "@/templates/second/types/about";
import SocialIcon from "@/templates/second/components/ui/SocialIcon";
import HighlightedHeading from "@/templates/second/components/ui/HighlightedHeading";

interface AboutTeamProps {
  data: AboutTeamSectionData;
  className?: string;
}

export default function AboutTeam({ data, className = "" }: AboutTeamProps) {
  return (
    <section
      aria-label="Our Expert Team"
      className={`w-full bg-surface px-4 pt-2 pb-12 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:pt-4 sm:pb-16 ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row items-start gap-8 lg:gap-12 xl:gap-16">
        {/* Left Column: Narrative (Single cohesive unit aligned flush with bottom of 392px photo) */}
        <div className="flex w-full lg:w-[480px] xl:w-[540px] lg:h-[392px] flex-col justify-end items-start shrink-0">
          <div className="flex flex-col items-start gap-4 sm:gap-5 w-full">
            <div className="flex flex-col items-start gap-2">
              <span className="text-sm sm:text-base font-bold uppercase tracking-wider text-brand">
                {data.badge}
              </span>

              <HighlightedHeading
                text={data.headline}
                highlight={data.headlineHighlight}
                className="text-3xl font-bold leading-[1.2] tracking-tight text-ink sm:text-4xl lg:text-[40px]"
              />
            </div>

            {/* Paragraphs spanning full width, bottom line aligned with bottom edge of photo */}
            <div className="flex flex-col gap-3.5 text-sm sm:text-base text-[#7E7E7E] leading-relaxed w-full">
              {data.paragraphs.map((p, idx) => (
                <p key={idx} className="w-full">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Team Member Profile Cards */}
        <div className="grid w-full flex-1 grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
          {data.members.map((member) => (
            <div
              key={member.id}
              className="group relative flex flex-col items-center w-full"
            >
              {/* Photo Area (374px x 392px in Figma) */}
              <div className="relative h-[340px] sm:h-[392px] w-full overflow-hidden rounded-2xl border border-border/40 bg-surface-soft shadow-xs">
                <Image
                  src={member.image}
                  alt={member.imageAlt ?? member.name}
                  fill
                  sizes="(max-width: 640px) 100vw, 375px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Floating White Profile Card (299px x 146px in Figma) */}
              <div className="relative -mt-14 sm:-mt-16 mx-auto w-[88%] sm:w-[299px] rounded-2xl bg-white p-5 shadow-xl border border-line-soft flex flex-col items-center text-center z-10 transition-transform duration-300 group-hover:-translate-y-1">
                <h3 className="text-xl font-bold text-ink tracking-tight">
                  {member.name}
                </h3>
                <span className="mt-1 text-sm font-medium text-subtle">
                  {member.role}
                </span>

                {/* Social Icon Links (Brand Orange #FF6900 in Figma) */}
                <div className="mt-4 flex items-center gap-3">
                  {member.socials.map((soc) => (
                    <Link
                      key={soc.platform}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} on ${soc.platform}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-wash text-brand transition-transform hover:scale-110 hover:bg-brand hover:text-white"
                    >
                      <SocialIcon platform={soc.platform} className="h-4 w-4" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
