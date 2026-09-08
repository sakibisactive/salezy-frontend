import type { PrivacyPageData } from "@/templates/second/types/privacy";
import PrivacySidebar from "@/templates/second/components/Privacy/PrivacySidebar";
import PrivacyContent from "@/templates/second/components/Privacy/PrivacyContent";

interface PrivacyContainerProps {
  data: PrivacyPageData;
}

export default function PrivacyContainer({ data }: PrivacyContainerProps) {
  return (
    <main className="w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row items-start gap-8 xl:gap-10">
        {/* Left Column: Sticky Table of Contents */}
        <PrivacySidebar items={data.toc} />

        {/* Right Column: Main Content Sections */}
        <PrivacyContent header={data.header} sections={data.sections} />
      </div>
    </main>
  );
}
