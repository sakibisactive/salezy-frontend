export interface TermsTOCItem {
  id: string;
  label: string;
}

export interface TermsBulletItem {
  id: string;
  text: string;
}

export interface TermsSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: TermsBulletItem[];
}

export interface TermsHeaderData {
  lastUpdated: string;
  summary: string;
}

export interface TermsPageData {
  title: string;
  breadcrumbCurrent: string;
  header: TermsHeaderData;
  toc: TermsTOCItem[];
  sections: TermsSection[];
  contactInfo?: {
    email: string;
    address: string;
    responseTime: string;
  };
}
