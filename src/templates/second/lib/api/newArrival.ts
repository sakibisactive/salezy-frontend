import type { NewArrivalData } from "@/templates/second/types/newArrival";
import { NEW_ARRIVAL_DATA } from "@/templates/second/lib/mock/newArrival";
export async function getNewArrivalData(): Promise<NewArrivalData> {
  return NEW_ARRIVAL_DATA;
}
