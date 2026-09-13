import { siteConfig } from "@/config/site";
import { PrivacyPageData } from "@/templates/second/types/privacy";

export const mockPrivacyData: PrivacyPageData = {
  title: "Privacy Policy",
  breadcrumbCurrent: "Privacy Policy",
  header: {
    lastUpdated: "12 August 2026",
    summary:
      `This policy sets out what personal information ${siteConfig.name} collects, why we collect it, and the control you have over it. We keep it deliberately short and specific.`,
  },
  toc: [
    { id: "information-we-collect", label: "Information We Collect" },
    { id: "how-we-use-it", label: "How We Use It" },
    { id: "cookies", label: "Cookies" },
    { id: "third-party-sharing", label: "Third-Party Sharing" },
    { id: "data-security", label: "Data Security" },
    { id: "your-rights", label: "Your Rights" },
    {
      id: "contact-for-privacy-concerns",
      label: "Contact for Privacy Concerns",
    },
  ],
  sections: [
    {
      id: "information-we-collect",
      title: "Information We Collect",
      paragraphs: [
        "We collect the information you give us directly — your name, email address, mobile number, delivery addresses, and order history — along with technical information such as device type, browser, and approximate location derived from your IP address.",
      ],
      bullets: [
        {
          id: "bullet-1",
          text: "Account details you provide when signing up or updating your profile.",
        },
        {
          id: "bullet-2",
          text: "Order, payment, and delivery information needed to fulfil purchases.",
        },
        {
          id: "bullet-3",
          text: `Usage data about the pages and products you view on ${siteConfig.name}.`,
        },
      ],
    },
    {
      id: "how-we-use-it",
      title: "How We Use It",
      paragraphs: [
        "Your information is used to process orders, provide customer support, keep your account secure, and improve the shopping experience. With your consent we also send product updates and offers, which you can unsubscribe from at any time.",
        "We never sell your personal data. Any profiling we carry out is limited to product recommendations and is never used to make legally significant automated decisions about you.",
      ],
    },
    {
      id: "cookies",
      title: "Cookies",
      paragraphs: [
        "Cookies keep you signed in, remember your cart, and help us understand which parts of the site are useful. Essential cookies are always active; analytics and marketing cookies run only where you have opted in.",
        "You can clear or block cookies through your browser settings, though some features such as saved carts and one-click checkout may stop working.",
      ],
    },
    {
      id: "third-party-sharing",
      title: "Third-Party Sharing",
      paragraphs: [
        "We share the minimum data required with payment processors, delivery partners, and support tooling providers. Each partner is contractually bound to use that data only to deliver services on our behalf.",
        "We may also disclose information where required by law, to enforce our terms, or to protect the rights and safety of our customers.",
      ],
    },
    {
      id: "data-security",
      title: "Data Security",
      paragraphs: [
        `All traffic to ${siteConfig.name} is encrypted in transit with TLS, and payment details are tokenised by our payment provider — we never store full card numbers on our systems. Access to customer records is restricted to staff who need it and is logged.`,
      ],
    },
    {
      id: "your-rights",
      title: "Your Rights",
      paragraphs: [
        "You can access, correct, export, or delete your personal data at any time from your account settings, or by contacting us. You may also object to marketing communications and withdraw consent for optional cookies.",
        "We retain order records for as long as required for tax and warranty purposes, after which they are permanently deleted.",
      ],
    },
    {
      id: "contact-for-privacy-concerns",
      title: "Contact for Privacy Concerns",
      paragraphs: [
        "Our data protection team can be reached at privacy@salezy.com. If you are not satisfied with our response, you have the right to lodge a complaint with your local data protection authority.",
      ],
    },
  ],
  contactInfo: {
    email: "privacy@salezy.com",
    note: "If you are not satisfied with our response, you have the right to lodge a complaint with your local data protection authority.",
  },
};
