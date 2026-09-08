import { Icon } from "@/templates/first/components/ui/Icon";
import { READ_MORE_LABEL } from "@/templates/first/lib/constants";

export function ReadMoreCue() {
  return (
    <span
      aria-hidden="true"
      className="flex items-center justify-end gap-[6.93px] rounded-[3.465px] bg-surface px-[10.395px] py-[5.197px] text-xs font-semibold whitespace-nowrap text-brand"
    >
      {READ_MORE_LABEL}
      <Icon
        src="/first/images/icons/arrow-right-brand.svg"
        width={17}
        height={17}
        className="size-[17.325px]"
      />
    </span>
  );
}
