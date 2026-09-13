import { resource, mutation } from "@/lib/api/resource";
import { mockFooterContent } from "@/templates/first/lib/mock/footer";
import type { FooterContent } from "@/templates/first/types";

export async function getFooterContent(): Promise<FooterContent> {
  return resource<FooterContent>("/layout/footer", mockFooterContent, {
    validate: (data) => Array.isArray(data.columns),
  });
}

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
