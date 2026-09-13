import { siteConfig } from "@/config/site";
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
    title: `${siteConfig.name} Headquarters`,
    address: "205 North Michigan Avenue, Suite 810, Chicago, 60601, USA",
    // The pin is built from these coordinates; change them and the map moves.
    coordinates: { latitude: 41.8864, longitude: -87.6244 },
    zoom: 15,
  },
  locations: [
    {
      id: "loc-office",
      name: "Office",
      addressLines: [
        "205 North Michigan Avenue, Suite 810",
        "Chicago, 60601, USA",
      ],
      phone: siteConfig.supportPhone,
      email: siteConfig.supportEmail,
      coordinates: { latitude: 41.8864, longitude: -87.6244 },
    },
    {
      id: "loc-studio",
      name: "Studio",
      addressLines: ["1201 Fillmore Street, Floor 3", "San Francisco, CA 94115, USA"],
      phone: siteConfig.supportPhone,
      email: siteConfig.supportEmail,
      coordinates: { latitude: 37.7836, longitude: -122.4325 },
    },
    {
      id: "loc-shop",
      name: "Shop",
      addressLines: ["48 Greek Street, Soho", "London W1D 4EF, United Kingdom"],
      phone: siteConfig.supportPhone,
      email: siteConfig.supportEmail,
      coordinates: { latitude: 51.5145, longitude: -0.1319 },
    },
  ],
  formBadge: "Contact form",
  formHeadline: "Drop Us a Line",
  formSubtitle:
    "Your email address will not be published. Required fields are marked *",
  bannerImage: "/second/images/contact/contact-banner.png",
  team: { ...initialAboutPageData.team },
};
