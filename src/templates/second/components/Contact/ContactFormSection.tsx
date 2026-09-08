"use client";

import { useState } from "react";
import Image from "next/image";
import { submitContactMessage } from "@/templates/second/lib/api/contact";
import type { ContactFormData } from "@/templates/second/types/contact";

interface ContactFormSectionProps {
  badge?: string;
  headline?: string;
  subtitle?: string;
  bannerImage?: string;
  className?: string;
}

export default function ContactFormSection({
  badge = "Contact form",
  headline = "Drop Us a Line",
  subtitle = "Your email address will not be published. Required fields are marked *",
  bannerImage = "/second/images/contact/contact-banner.png",
  className = "",
}: ContactFormSectionProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const handleChange = (
    field: keyof ContactFormData,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName.trim() || !formData.email.trim()) {
      setFeedback({
        type: "error",
        message: "Please fill in your first name and email address.",
      });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      const res = await submitContactMessage(formData);
      if (res.success) {
        setFeedback({ type: "success", message: res.message });
        setFormData({
          firstName: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        setFeedback({
          type: "error",
          message: res.message || "Failed to send message.",
        });
      }
    } catch {
      setFeedback({
        type: "error",
        message: "An unexpected error occurred. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      aria-label="Contact Form"
      className={`w-full bg-surface px-4 py-12 sm:px-8 md:px-12 lg:px-16 xl:px-[120px] sm:py-16 ${className}`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col lg:flex-row items-center lg:items-stretch gap-8 lg:gap-10 xl:gap-12">
        {/* Left Side: Form Container (Expands fully across all available space) */}
        <div className="flex w-full flex-1 flex-col items-start gap-6">
          {/* Header Block */}
          <div className="flex flex-col items-start gap-2">
            <span className="text-sm sm:text-base font-bold uppercase tracking-wider text-[#FF6900]">
              {badge}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#1E202C] tracking-tight">
              {headline}
            </h2>
            <p className="text-xs sm:text-sm text-[#5B6178] pt-1">
              {subtitle}
            </p>
          </div>

          {/* Feedback message banner */}
          {feedback && (
            <div
              className={`w-full rounded-xl p-4 text-sm font-medium animate-fade-in ${
                feedback.type === "success"
                  ? "bg-green-50 border border-green-200 text-green-800"
                  : "bg-red-50 border border-red-200 text-red-800"
              }`}
            >
              {feedback.message}
            </div>
          )}

          {/* Contact Input Fields */}
          <form onSubmit={handleSubmit} className="flex w-full flex-col gap-4 sm:gap-5">
            {/* Row 1: First Name & Your Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={formData.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                placeholder="First Name *"
                className="h-14 sm:h-[62px] w-full rounded-xl border border-[#ECECEC] bg-white px-4 text-base text-ink placeholder:text-[#727891] transition-colors focus:border-[#FF6900] focus:outline-none"
              />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="Your Email *"
                className="h-14 sm:h-[62px] w-full rounded-xl border border-[#ECECEC] bg-white px-4 text-base text-ink placeholder:text-[#727891] transition-colors focus:border-[#FF6900] focus:outline-none"
              />
            </div>

            {/* Row 2: Your Phone & Subject */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="Your Phone"
                className="h-14 sm:h-[62px] w-full rounded-xl border border-[#ECECEC] bg-white px-4 text-base text-ink placeholder:text-[#727891] transition-colors focus:border-[#FF6900] focus:outline-none"
              />
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => handleChange("subject", e.target.value)}
                placeholder="Subject"
                className="h-14 sm:h-[62px] w-full rounded-xl border border-[#ECECEC] bg-white px-4 text-base text-ink placeholder:text-[#727891] transition-colors focus:border-[#FF6900] focus:outline-none"
              />
            </div>

            {/* Row 3: Message Textarea */}
            <textarea
              required
              rows={6}
              value={formData.message}
              onChange={(e) => handleChange("message", e.target.value)}
              placeholder="Message *"
              className="h-[180px] sm:h-[200px] w-full resize-none rounded-xl border border-[#ECECEC] bg-white p-4 text-base text-ink placeholder:text-[#727891] transition-colors focus:border-[#FF6900] focus:outline-none"
            />

            {/* Submit Button (196x64px in Figma) */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 flex h-14 sm:h-[64px] w-full sm:w-[196px] items-center justify-center rounded-xl bg-[#FF6900] px-6 text-base font-semibold text-white shadow-sm transition-all hover:bg-[#E05300] hover:shadow active:scale-[0.99] disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Sending...</span>
                </span>
              ) : (
                "Send message"
              )}
            </button>
          </form>
        </div>

        {/* Right Side: Graphic Banner (Expanded to fill row smoothly) */}
        <div className="relative w-full lg:w-[400px] xl:w-[460px] h-[340px] sm:h-[440px] lg:h-auto min-h-[500px] lg:min-h-[560px] shrink-0 overflow-hidden rounded-2xl border border-border/40 shadow-md">
          <Image
            src={bannerImage}
            alt="Contact Salezy Support"
            fill
            sizes="(max-width: 1024px) 100vw, 460px"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
