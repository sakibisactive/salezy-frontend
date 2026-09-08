import type { ContactPageData } from "@/templates/second/types/contact";
import { initialAboutPageData } from "@/templates/second/lib/mock/about";

export const initialContactPageData: ContactPageData = {
  hero: {
    badge: "How can help you ?",
    headline: "Let us know how we can help you",
    paragraphs: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididuntut labore et dolore",
      "Ius ferri velit sanctus cu, sed at soleat accusata. Dictas prompta et Ut placerat legendos",
    ],
    services: [
      {
        id: "srv-1",
        number: "01",
        title: "01. Visit Feedback",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididuntut labore et dolore",
      },
      {
        id: "srv-2",
        number: "02",
        title: "02. Employer Services",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididuntut labore et dolore",
      },
      {
        id: "srv-3",
        number: "03",
        title: "03. Billing Inquiries",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididuntut labore et dolore",
      },
      {
        id: "srv-4",
        number: "04",
        title: "04. General Inquiries",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididuntut labore et dolore",
      },
    ],
  },
  map: {
    title: "Salezy Headquarters",
    address: "205 North Michigan Avenue, Suite 810, Chicago, 60601, USA",
    embedUrl:
      "https://maps.google.com/maps?q=205%20North%20Michigan%20Avenue,%20Suite%20810%20Chicago,%2060601,%20USA&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },
  locations: [
    {
      id: "loc-office",
      name: "Office",
      addressLines: [
        "205 North Michigan Avenue, Suite 810",
        "Chicago, 60601, USA",
      ],
      phone: "(123) 456-7890",
      email: "contact@Evara.com",
      mapUrl: "https://maps.google.com/?q=205+North+Michigan+Avenue+Chicago",
    },
    {
      id: "loc-studio",
      name: "Studio",
      addressLines: [
        "205 North Michigan Avenue, Suite 810",
        "Chicago, 60601, USA",
      ],
      phone: "(123) 456-7890",
      email: "contact@Evara.com",
      mapUrl: "https://maps.google.com/?q=205+North+Michigan+Avenue+Chicago",
    },
    {
      id: "loc-shop",
      name: "Shop",
      addressLines: [
        "205 North Michigan Avenue, Suite 810",
        "Chicago, 60601, USA",
      ],
      phone: "(123) 456-7890",
      email: "contact@Evara.com",
      mapUrl: "https://maps.google.com/?q=205+North+Michigan+Avenue+Chicago",
    },
  ],
  formBadge: "Contact form",
  formHeadline: "Drop Us a Line",
  formSubtitle:
    "Your email address will not be published. Required fields are marked *",
  bannerImage: "/second/images/contact/contact-banner.png",
  team: { ...initialAboutPageData.team },
};
