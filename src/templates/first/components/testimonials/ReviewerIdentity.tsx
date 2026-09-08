import Image from "next/image";
import type { Reviewer } from '@/templates/first/types';

export interface ReviewerIdentityProps {
  reviewer: Reviewer;
}

export function ReviewerIdentity({ reviewer }: ReviewerIdentityProps) {
  return (
    <div className="flex min-w-0 items-center gap-[6.373px]">
      <div className="relative size-[38.237px] shrink-0 overflow-clip rounded-full border-[0.382px] border-brand/40">
        <Image
          src={reviewer.avatar.src}
          alt=""
          fill
          sizes="39px"
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-col justify-center">
        <p className="text-xs font-bold break-words text-ink-black">
          {reviewer.name}
        </p>
        <p className="text-2xs break-words text-ink-60">{reviewer.role}</p>
      </div>
    </div>
  );
}
