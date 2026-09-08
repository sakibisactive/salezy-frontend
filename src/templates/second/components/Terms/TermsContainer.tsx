import type { TermsPageData } from "@/templates/second/types/terms";
import TermsSidebar from "@/templates/second/components/Terms/TermsSidebar";
import TermsContent from "@/templates/second/components/Terms/TermsContent";

interface TermsContainerProps {
  data: TermsPageData;
}

export default function TermsContainer({ data }: TermsContainerProps) {
  return (
    <main className="w-full bg-surface px-4 py-8 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-12">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row items-start gap-8 xl:gap-10">
        {/* Left Column: Sticky Table of Contents */}
        <TermsSidebar items={data.toc} />

        {/* Right Column: Main Content Sections */}
        <TermsContent header={data.header} sections={data.sections} />
      </div>
    </main>
  );
}
