export type BranchSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type BranchFaq = {
  question: string;
  answer: string;
};

export type BranchData = {
  slug: string;
  city: string;
  serviceName: string;
  title: string;
  shortTitle: string;
  badge: string;
  heroLead: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  serviceHref: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  highlights: string[];
  sections: BranchSection[];
  faqs: BranchFaq[];
  relatedSlugs: string[];
};