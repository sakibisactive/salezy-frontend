import { resource, mutation } from "@/lib/api/resource";
import { initialContactPageData } from "@/templates/second/lib/mock/contact";
import type {
  ContactPageData,
  ContactFormData,
} from "@/templates/second/types/contact";

export async function getContactPageData(): Promise<ContactPageData> {
  return resource<ContactPageData>("/contact", initialContactPageData, {
    validate: (data) => Boolean(data.hero),
  });
}

export async function submitContactMessage(
  formData: ContactFormData
): Promise<{ success: boolean; message: string }> {
  const res = await mutation<{ message: string }, ContactFormData>("/contact/submit", formData, {
    simulate: {
      message:
        "Thank you! Your message has been sent successfully. We will get back to you shortly.",
    },
  });

  return {
    success: res.success,
    message:
      res.data?.message ??
      res.message ??
      (res.success
        ? "Thank you! Your message has been sent successfully."
        : "We could not send your message. Please try again."),
  };
}
