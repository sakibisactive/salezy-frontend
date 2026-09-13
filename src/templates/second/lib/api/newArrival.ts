import { resource } from "@/lib/api/resource";
import type { NewArrivalData } from "@/templates/second/types/newArrival";
import { NEW_ARRIVAL_DATA } from "@/templates/second/lib/mock/newArrival";

export async function getNewArrivalData(): Promise<NewArrivalData> {
  return resource<NewArrivalData>("/sections/new-arrivals", NEW_ARRIVAL_DATA, {
    validate: (data) => Array.isArray(data.products),
  });
}
