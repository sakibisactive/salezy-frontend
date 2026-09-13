import { siteConfig } from "@/config/site";
import { TermsPageData } from "@/templates/second/types/terms";

export const mockTermsData: TermsPageData = {
  title: "Terms & Conditions",
  breadcrumbCurrent: "Terms & Conditions",
  header: {
    lastUpdated: "12 August 2026",
    summary:
      `These terms explain what you can expect from ${siteConfig.name} and what we expect from you when you shop with us. Please read them before placing an order.`,
  },
  toc: [
    { id: "introduction", label: "Introduction" },
    { id: "use-of-site", label: "Use of Site" },
    { id: "orders-payment", label: "Orders & Payment" },
    { id: "shipping", label: "Shipping" },
    { id: "returns", label: "Returns" },
    { id: "liability", label: "Liability" },
    { id: "governing-law", label: "Governing Law" },
    { id: "contact", label: "Contact" },
  ],
  sections: [
    {
      id: "introduction",
      title: "Introduction",
      paragraphs: [
        `These Terms & Conditions govern your access to and use of the ${siteConfig.name} website, mobile experience, and any related services. By browsing our catalogue, creating an account, or placing an order, you agree to be bound by the terms set out on this page.`,
        "If you do not agree with any part of these terms, please discontinue use of the site. We may update these terms from time to time, and the \"last updated\" date above always reflects the current version.",
      ],
    },
    {
      id: "use-of-site",
      title: "Use of Site",
      paragraphs: [
        `You may use ${siteConfig.name} for lawful, personal, non-commercial purposes. You agree not to interfere with the operation of the site, attempt to access accounts that are not yours, or scrape product data for resale.`,
        "You are responsible for keeping your account credentials confidential and for all activity that occurs under your account. Notify us immediately if you suspect unauthorised access.",
      ],
      bullets: [
        {
          id: "bullet-1",
          text: "Provide accurate, current information when registering or ordering.",
        },
        {
          id: "bullet-2",
          text: "Do not upload content that is unlawful, misleading, or infringing.",
        },
        {
          id: "bullet-3",
          text: "Do not use automated systems to place bulk or fraudulent orders.",
        },
      ],
    },
    {
      id: "orders-payment",
      title: "Orders & Payment",
      paragraphs: [
        `All orders are an offer to purchase and remain subject to acceptance by ${siteConfig.name}. We may decline or cancel an order where a product is out of stock, a pricing error has occurred, or payment cannot be verified.`,
        "Prices are shown in US dollars and include applicable taxes where indicated at checkout. Payment is captured at the time your order is confirmed using the method you select on the payment step.",
      ],
    },
    {
      id: "shipping",
      title: "Shipping",
      paragraphs: [
        "Orders placed before 4:00 PM on a business day are dispatched the same day where stock allows. Estimated delivery windows are shown at checkout and in your order confirmation email.",
        "Risk of loss passes to you once the carrier marks the parcel as delivered. If a shipment arrives damaged, contact support within 48 hours with photographs so we can arrange a replacement.",
      ],
    },
    {
      id: "returns",
      title: "Returns",
      paragraphs: [
        "We offer a 30-day return policy for eligible products in original, undamaged condition with all accessories, manuals, and packaging intact. Certain items like opened software or hygienic accessories are non-returnable.",
        "Once we receive and inspect your returned item, your refund will be processed to your original payment method within 5–7 business days. Return shipping fees may apply unless the return is due to our error.",
      ],
    },
    {
      id: "liability",
      title: "Liability",
      paragraphs: [
        `${siteConfig.name} provides the site on an "as is" basis. To the fullest extent permitted by law, we are not liable for indirect, incidental, or consequential losses arising from your use of the site or products purchased through it.`,
        "Nothing in these terms limits liability for death or personal injury caused by negligence, fraud, or any other liability that cannot lawfully be excluded. Manufacturer warranties remain unaffected.",
      ],
    },
    {
      id: "governing-law",
      title: "Governing Law",
      paragraphs: [
        "These terms are governed by the laws of the State of California, without regard to conflict of law principles. Any dispute arising from these terms will be brought exclusively in the state or federal courts located in San Francisco County.",
      ],
    },
    {
      id: "contact",
      title: "Contact",
      paragraphs: [
        `Questions about these terms can be sent to legal@salezy.com or posted to ${siteConfig.name} Inc., 218 Market Street, Suite 400, San Francisco, CA 94105. We aim to respond to written enquiries within five business days.`,
      ],
    },
  ],
  contactInfo: {
    email: "legal@salezy.com",
    address: `${siteConfig.name} Inc., 218 Market Street, Suite 400, San Francisco, CA 94105`,
    responseTime: "We aim to respond to written enquiries within five business days.",
  },
};
