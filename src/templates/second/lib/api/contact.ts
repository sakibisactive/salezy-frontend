import { apiUrl, API_BASE_URL } from "@/templates/second/lib/api/config";
import { initialContactPageData } from "@/templates/second/lib/mock/contact";
import type {
  ContactPageData,
  ContactFormData,
} from "@/templates/second/types/contact";

/**
 * Fetches verified Contact Page structure and locations.
 */
export async function getContactPageData(): Promise<ContactPageData> {
  if (API_BASE_URL) {
    try {
      const res = await fetch(apiUrl("/contact"), {
        next: { revalidate: 60 },
      });
      if (res.ok) {
        return (await res.json()) as ContactPageData;
      }
    } catch {
      // Fallback
    }
  }

  return { ...initialContactPageData };
}

/**
 * Submits a contact inquiry message to the server.
 */
export async function submitContactMessage(
  formData: ContactFormData
): Promise<{ success: boolean; message: string }> {
  if (API_BASE_URL) {
    try {
      const res = await fetch(apiUrl("/contact/submit"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Fallback
    }
  }

  // Local simulated success
  return {
    success: true,
    message: "Thank you! Your message has been sent successfully. We will get back to you shortly.",
  };
}
