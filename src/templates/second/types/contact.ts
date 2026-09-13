export interface ContactServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface ContactHeroData {
  badge: string;
  headline: string;
  paragraphs: string[];
  services: ContactServiceItem[];
}

export interface GeoPoint {
  latitude: number;
  longitude: number;
}

export interface ContactLocationItem {
  id: string;
  name: string;
  addressLines: string[];
  phone: string;
  email: string;
  /** Explicit link; derived from `coordinates`/address when omitted. */
  mapUrl?: string;
  coordinates?: GeoPoint;
}

export interface ContactMapData {
  title: string;
  address: string;
  /** Explicit embed URL wins; otherwise one is built from the pin below. */
  embedUrl?: string;
  /** The map pin. Move these and the embedded map follows. */
  coordinates?: GeoPoint;
  zoom?: number;
}

export interface ContactFormData {
  firstName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

import type { AboutTeamSectionData } from "@/templates/second/types/about";

export interface ContactPageData {
  hero: ContactHeroData;
  map: ContactMapData;
  locations: ContactLocationItem[];
  formBadge: string;
  formHeadline: string;
  formSubtitle: string;
  bannerImage: string;
  team: AboutTeamSectionData;
}
