import Link from "next/link";
import Image from "next/image";
import type { ContactLocationItem } from "@/templates/second/types/contact";
import { mapLinkUrl } from "@/templates/second/lib/maps";

interface ContactLocationsProps {
  locations: ContactLocationItem[];
  className?: string;
}

export default function ContactLocations({
  locations,
  className = "",
}: ContactLocationsProps) {
  return (
    <section
      aria-label="Branch Locations"
      className={`w-full bg-surface px-4 py-10 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-16 ${className}`}
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {locations.map((loc) => (
          <div
            key={loc.id}
            className="flex flex-col items-start gap-4 p-2 transition-transform duration-200 hover:-translate-y-1"
          >
            {/* Branch Title in Orange */}
            <h2 className="text-2xl sm:text-[26px] font-bold text-brand tracking-tight">
              {loc.name}
            </h2>

            {/* Address & Contact Information */}
            <div className="flex flex-col gap-1.5 text-sm sm:text-base text-ink-deep-slate leading-relaxed">
              {loc.addressLines.map((line, idx) => (
                <span key={idx}>{line}</span>
              ))}
              <span className="pt-1">
                <strong>Phone:</strong> {loc.phone}
              </span>
              <span>
                <strong>Email:</strong> {loc.email}
              </span>
            </div>

            {/* View Map Button (138x47px in Figma) */}
            <Link
              href={mapLinkUrl({
                mapUrl: loc.mapUrl,
                coordinates: loc.coordinates,
                address: loc.addressLines.join(", "),
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex h-12 items-center justify-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#E05300] hover:shadow active:scale-95"
            >
              <Image
                src="/second/icons/contact/map-pin.svg"
                alt="Map Pin"
                width={15}
                height={15}
                className="h-4 w-4 object-contain brightness-0 invert"
              />
              <span>View map</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
