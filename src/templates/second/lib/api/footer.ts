import type { FooterData } from "@/templates/second/types/footer";
import { FOOTER_DATA } from "@/templates/second/lib/mock/footer";
export async function getFooterData(): Promise<FooterData> {
  return FOOTER_DATA;
}
