import { resolveMock } from "@/templates/first/lib/api/client";
import { mockFooterContent } from "@/templates/first/lib/mock/footer";
import type { FooterContent } from '@/templates/first/types';

export async function getFooterContent(): Promise<FooterContent> {

  return resolveMock(mockFooterContent);
}

export async function subscribeToNewsletter(email: string): Promise<void> {

  await resolveMock(email);
}
