export type ServiceSectionBlock = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  links?: { href: string; label: string }[];
};

export type ServiceStep = {
  number: string;
  title: string;
  description: string;
};

export type ServiceComparisonRow = {
  criterion: string;
  albayt: string;
  traditional: string;
};

export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceGalleryImage = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type ServiceData = {
  slug: string;
  title: string;
  shortTitle: string;
  badge: string;
  heroLead: string;
  image: string;
  imageAlt: string;
  heroVideo?: string;
  whatsappMessage: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  highlights: string[];
  sections: ServiceSectionBlock[];
  steps: ServiceStep[];
  comparison: ServiceComparisonRow[];
  faqs: ServiceFaq[];
  relatedSlugs: string[];
  // Set when the service is sold without a warranty: hides the generic warranty claims.
  noWarranty?: boolean;
  // Cities served, when they differ from the default (Riyadh, Jazan, Dammam and the Eastern Province).
  cities?: string[];
  gallery?: ServiceGalleryImage[];
};