export type TeamSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type TeamFaq = {
  question: string;
  answer: string;
};

export type TeamMemberData = {
  slug: string;
  zone: string;
  title: string;
  shortTitle: string;
  badge: string;
  heroLead: string;
  image: string;
  imageAlt: string;
  whatsappMessage: string;
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  highlights: string[];
  sections: TeamSection[];
  faqs: TeamFaq[];
  relatedSlugs: string[];
};