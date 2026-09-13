import { resource, mutation } from "@/lib/api/resource";
import type { FooterData } from "@/templates/second/types/footer";
import { FOOTER_DATA } from "@/templates/second/lib/mock/footer";

export async function getFooterData(): Promise<FooterData> {
  return resource<FooterData>("/layout/footer", FOOTER_DATA, {
    validate: (data) => Array.isArray(data.linkColumns),
  });
}

/** Newsletter signup. Simulated while running on mock data. */
export async function subscribeToNewsletter(
  email: string
): Promise<{ success: boolean; message?: string }> {
  const res = await mutation<{ message?: string }, { email: string }>(
    "/newsletter/subscribe",
    { email },
    { simulate: { message: "Subscribed." } }
  );
  return { success: res.success, message: res.data?.message ?? res.message };
}
