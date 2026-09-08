export interface PrivacyTOCItem {
  id: string;
  label: string;
}

export interface PrivacyBulletItem {
  id: string;
  text: string;
}

export interface PrivacySection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: PrivacyBulletItem[];
}

export interface PrivacyHeaderData {
  lastUpdated: string;
  summary: string;
}

export interface PrivacyPageData {
  title: string;
  breadcrumbCurrent: string;
  header: PrivacyHeaderData;
  toc: PrivacyTOCItem[];
  sections: PrivacySection[];
  contactInfo?: {
    email: string;
    note: string;
  };
}
