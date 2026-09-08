import Image from "next/image";
import type { IconProps } from "@/templates/second/types/icon";

export function DeliveryIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image
        src="/second/icons/trust-badges/trust-delivery.svg"
        alt="Fast Delivery"
        width={48}
        height={48}
        className="h-full w-full object-contain"
      />
    </div>
  );
}

export function ReturnIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image
        src="/second/icons/trust-badges/trust-return.svg"
        alt="24 Hours Return"
        width={48}
        height={48}
        className="h-full w-full object-contain"
      />
    </div>
  );
}

export function PaymentIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image
        src="/second/icons/trust-badges/trust-payment.svg"
        alt="Secure Payment"
        width={48}
        height={48}
        className="h-full w-full object-contain"
      />
    </div>
  );
}

export function SupportIcon({ className = "h-12 w-12" }: IconProps) {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      <Image
        src="/second/icons/trust-badges/trust-support.svg"
        alt="Support 24/7"
        width={48}
        height={48}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
