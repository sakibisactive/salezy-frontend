import { SITE_NAME } from "@/templates/first/lib/constants";
import type { FooterContent } from '@/templates/first/types';

export const mockFooterContent: FooterContent = {
  brand: {
    tagline:
      "Lorem ipsum dolor sit amet consectetur adipiscing elit aliquam mauris sed ma",
    newsletterHeading: "Get the latest news and updates",
    emailPlaceholder: "Enter your email address",
    subscribeLabel: "Subscribe",
  },

  columns: [
    {
      id: "about-us",
      title: "About us",
      links: [
        { id: "mission", label: "Mission", href: "/mission" },
        { id: "our-team", label: "Our team", href: "/team" },
        { id: "awards", label: "Awards", href: "/awards" },
        { id: "testimonials", label: "Testimonials", href: "/testimonials" },
        { id: "privacy-policy", label: "Privacy policy", href: "/privacy" },
      ],
    },
    {
      id: "contact-us",
      title: "Contact us",
      links: [
        { id: "information", label: "Information", href: "/information" },
        { id: "request-a-quote", label: "Request a quote", href: "/quote" },
        { id: "consultation", label: "Consultation", href: "/consultation" },
        { id: "help-center", label: "Help center", href: "/help" },
        { id: "terms", label: "Terms and conditions", href: "/terms" },
      ],
    },
  ],

  instagram: {
    title: "Follow us on Instagram",
    posts: [
      {
        id: "cloud-technology",
        src: "/first/images/instagram/cloud-technology.jpg",
        width: 177,
        height: 177,
        alt: "A hand touching a glowing cloud-technology interface",
      },
      {
        id: "data-center",
        src: "/first/images/instagram/data-center.jpg",
        width: 177,
        height: 177,
        alt: "An engineer working on a laptop in a server room",
      },
      {
        id: "ai-robot-cloud",
        src: "/first/images/instagram/ai-robot-cloud.jpg",
        width: 177,
        height: 177,
        alt: "A robot standing before a cloud made of circuitry",
      },
      {
        id: "5g-network",
        src: "/first/images/instagram/5g-network.jpg",
        width: 177,
        height: 177,
        alt: "A 5G network globe ringed with connected-device icons",
      },
    ],
  },

  copyrightNotice: `Copyright © 2026 ${SITE_NAME}`,
  rightsNotice: "All Rights Reserved",

  legalLinks: [
    { id: "terms", label: "Terms and Conditions", href: "/terms" },
    { id: "privacy", label: "Privacy Policy", href: "/privacy" },
  ],

  socialLinks: [
    {
      id: "facebook",
      network: "facebook",
      label: `${SITE_NAME} on Facebook`,
      href: "https://facebook.com",
    },
    {
      id: "twitter",
      network: "twitter",
      label: `${SITE_NAME} on X`,
      href: "https://x.com",
    },
    {
      id: "instagram",
      network: "instagram",
      label: `${SITE_NAME} on Instagram`,
      href: "https://instagram.com",
    },
    {
      id: "linkedin",
      network: "linkedin",
      label: `${SITE_NAME} on LinkedIn`,
      href: "https://linkedin.com",
    },
    {
      id: "youtube",
      network: "youtube",
      label: `${SITE_NAME} on YouTube`,
      href: "https://youtube.com",
    },
  ],
};
