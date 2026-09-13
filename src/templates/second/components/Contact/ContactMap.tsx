"use client";

import { useState } from "react";
import type { ContactMapData } from "@/templates/second/types/contact";
import { siteConfig } from "@/config/site";
import { mapEmbedUrl } from "@/templates/second/lib/maps";

interface ContactMapProps {
  data: ContactMapData;
  className?: string;
}

export default function ContactMap({ data, className = "" }: ContactMapProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  // The pin follows the location data rather than a hardcoded query string.
  const embedSrc = mapEmbedUrl({
    embedUrl: data.embedUrl,
    coordinates: data.coordinates,
    address: data.address,
    zoom: data.zoom,
  });

  return (
    <section
      aria-label="Headquarters Location Map"
      className={`w-full bg-surface px-4 py-4 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] ${className}`}
    >
      <div className="relative mx-auto h-[360px] sm:h-[440px] lg:h-[477px] w-full max-w-[1440px] overflow-hidden rounded-2xl sm:rounded-3xl border border-border/40 bg-surface-alt shadow-sm">
        {/* Instant Skeleton & Location Badge (Visible immediately while iframe initializes) */}
        {!isLoaded && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-surface-alt/90 backdrop-blur-xs animate-pulse p-6 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-soft text-brand mb-3 shadow-sm">
              <svg
                className="h-7 w-7 animate-bounce"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h4 className="text-base font-bold text-ink">{data.title}</h4>
            <p className="text-xs text-muted max-w-sm mt-1">{data.address}</p>
            <span className="text-[11px] font-semibold text-brand mt-3 inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-brand animate-ping" />
              Loading Interactive Map...
            </span>
          </div>
        )}

        {/* Embedded Map iframe */}
        <iframe
          src={embedSrc}
          title={data.title || `${siteConfig.name} Location Map`}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="eager"
          onLoad={() => setIsLoaded(true)}
          referrerPolicy="no-referrer-when-downgrade"
          className={`h-full w-full grayscale-[20%] contrast-[105%] transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </section>
  );
}
