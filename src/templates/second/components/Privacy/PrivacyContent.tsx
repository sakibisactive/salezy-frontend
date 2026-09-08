import type { PrivacyHeaderData, PrivacySection } from "@/templates/second/types/privacy";

interface PrivacyContentProps {
  header: PrivacyHeaderData;
  sections: PrivacySection[];
}

export default function PrivacyContent({ header, sections }: PrivacyContentProps) {
  return (
    <div className="flex flex-1 min-w-0 flex-col gap-6">
      {/* 1. Header Overview / Last Updated Card */}
      <section
        aria-labelledby="privacy-overview"
        className="rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-xs"
      >
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-muted">
            <svg
              className="h-4 w-4 text-brand"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>Last updated: {header.lastUpdated}</span>
          </div>
          <p
            id="privacy-overview"
            className="text-base sm:text-lg leading-relaxed text-ink font-medium"
          >
            {header.summary}
          </p>
        </div>
      </section>

      {/* 2. Structured Privacy Clauses */}
      {sections.map((section, idx) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={`heading-${section.id}`}
          className="rounded-xl border border-border bg-surface p-6 sm:p-8 shadow-xs scroll-mt-24 transition-colors hover:border-border/80"
        >
          <div className="flex flex-col gap-4">
            {/* Section Header */}
            <div className="flex items-center justify-between gap-4 border-b border-border/30 pb-3">
              <h2
                id={`heading-${section.id}`}
                className="text-xl sm:text-2xl font-bold text-ink tracking-tight"
              >
                {section.title}
              </h2>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-surface-alt text-muted">
                Clause 0{idx + 1}
              </span>
            </div>

            {/* Paragraphs */}
            <div className="flex flex-col gap-3.5 text-base sm:text-[17px] text-ink leading-relaxed">
              {section.paragraphs.map((para, pIdx) => (
                <p key={pIdx}>{para}</p>
              ))}
            </div>

            {/* Bullet list if available */}
            {section.bullets && section.bullets.length > 0 && (
              <ul className="mt-2 flex flex-col gap-3 pl-1">
                {section.bullets.map((bullet) => (
                  <li
                    key={bullet.id}
                    className="flex items-start gap-3 text-base sm:text-[17px] text-ink"
                  >
                    <span className="mt-1.5 flex h-2.5 w-2.5 shrink-0 items-center justify-center rounded-full bg-brand" />
                    <span>{bullet.text}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Special Contact Details Callout if it's the Contact Section */}
            {section.id === "contact-for-privacy-concerns" && (
              <div className="mt-4 rounded-lg bg-surface-alt/70 p-4 sm:p-5 border border-border/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-muted uppercase tracking-wider">
                    Data Protection Inquiries
                  </span>
                  <a
                    href="mailto:privacy@salezy.com"
                    className="text-base font-bold text-brand hover:underline"
                  >
                    privacy@salezy.com
                  </a>
                </div>
                <div className="text-xs sm:text-sm text-muted">
                  Salezy Inc. — Data Protection Office
                </div>
              </div>
            )}
          </div>
        </section>
      ))}
    </div>
  );
}
