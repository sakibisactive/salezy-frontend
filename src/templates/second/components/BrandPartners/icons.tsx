import Image from "next/image";
import type { IconProps } from "@/templates/second/types/icon";

export function ArrowRightIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PartnerIcon01({ className = "h-10 w-10 sm:h-12 sm:w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image src="/second/images/partners/partner-01.svg" alt="Partner 1" width={48} height={48} className="h-full w-full object-contain" />
    </div>
  );
}
export function PartnerIcon02({ className = "h-10 w-10 sm:h-12 sm:w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image src="/second/images/partners/partner-02.svg" alt="Partner 2" width={48} height={48} className="h-full w-full object-contain" />
    </div>
  );
}
export function PartnerIcon03({ className = "h-10 w-10 sm:h-12 sm:w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image src="/second/images/partners/partner-03.svg" alt="Partner 3" width={48} height={48} className="h-full w-full object-contain" />
    </div>
  );
}
export function PartnerIcon04({ className = "h-10 w-10 sm:h-12 sm:w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image src="/second/images/partners/partner-04.svg" alt="Partner 4" width={48} height={48} className="h-full w-full object-contain" />
    </div>
  );
}
export function PartnerIcon05({ className = "h-10 w-10 sm:h-12 sm:w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image src="/second/images/partners/partner-05.svg" alt="Partner 5" width={48} height={48} className="h-full w-full object-contain" />
    </div>
  );
}
export function PartnerIcon06({ className = "h-10 w-10 sm:h-12 sm:w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image src="/second/images/partners/partner-06.svg" alt="Partner 6" width={48} height={48} className="h-full w-full object-contain" />
    </div>
  );
}
export function PartnerIcon07({ className = "h-10 w-10 sm:h-12 sm:w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image src="/second/images/partners/partner-07.svg" alt="Partner 7" width={48} height={48} className="h-full w-full object-contain" />
    </div>
  );
}
export function PartnerIcon08({ className = "h-10 w-10 sm:h-12 sm:w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image src="/second/images/partners/partner-08.svg" alt="Partner 8" width={48} height={48} className="h-full w-full object-contain" />
    </div>
  );
}
export function PartnerIcon09({ className = "h-10 w-10 sm:h-12 sm:w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image src="/second/images/partners/partner-09.svg" alt="Partner 9" width={48} height={48} className="h-full w-full object-contain" />
    </div>
  );
}
