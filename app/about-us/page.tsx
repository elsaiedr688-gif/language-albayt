import type { Metadata } from "next";
import AboutUsPageClient from "@/components/AboutUsPageClient";
import {
  ABOUT_CONTACT,
  ABOUT_FAQS,
  ABOUT_SEO,
  ABOUT_SERVICES,
} from "@/data/aboutData";

export const metadata: Metadata = {
  title: ABOUT_SEO.title,
  description: ABOUT_SEO.description,
  keywords: ABOUT_SEO.keywords,
  alternates: {
    canonical: "/about-us",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: ABOUT_SEO.title,
    description: ABOUT_SEO.description,
    url: `${ABOUT_CONTACT.siteUrl}/about-us`,
    siteName: ABOUT_CONTACT.brandName,
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: ABOUT_CONTACT.logoPath,
        width: 1536,
        height: 1024,
        alt: ABOUT_CONTACT.legalName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ABOUT_SEO.title,
    description: ABOUT_SEO.description,
    images: [ABOUT_CONTACT.logoPath],
  },
};

function buildAboutJsonLd() {
  const baseUrl = ABOUT_CONTACT.siteUrl;
  const pageUrl = `${baseUrl}/about-us`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: ABOUT_CONTACT.brandName,
        legalName: ABOUT_CONTACT.legalName,
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}${ABOUT_CONTACT.logoPath}`,
        },
        telephone: ABOUT_CONTACT.phoneE164,
        areaServed: [
          { "@type": "City", name: "الرياض" },
          { "@type": "City", name: "جازان" },
          { "@type": "City", name: "الدمام" },
          { "@type": "AdministrativeArea", name: "المنطقة الشرقية" },
          { "@type": "Country", name: "المملكة العربية السعودية" },
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: ABOUT_CONTACT.phoneE164,
            contactType: "customer service",
            availableLanguage: ["Arabic"],
            areaServed: "SA",
          },
        ],
      },
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${baseUrl}/#localbusiness`,
        name: ABOUT_CONTACT.legalName,
        url: baseUrl,
        image: `${baseUrl}${ABOUT_CONTACT.logoPath}`,
        telephone: ABOUT_CONTACT.phoneE164,
        address: {
          "@type": "PostalAddress",
          addressLocality: "الرياض",
          addressRegion: "الرياض",
          addressCountry: "SA",
        },
        parentOrganization: {
          "@id": `${baseUrl}/#organization`,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "خدمات شركة لغة البيت المنزلية والهندسية",
          itemListElement: ABOUT_SERVICES.map((service, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              name: service.title,
              description: service.fullDesc,
              url: `${baseUrl}${ABOUT_CONTACT.servicesBase}/${encodeURI(
                service.slug
              )}`,
              areaServed: "الرياض",
            },
          })),
        },
      },
      {
        "@type": "AboutPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: ABOUT_SEO.title,
        description: ABOUT_SEO.description,
        inLanguage: "ar-SA",
        about: {
          "@id": `${baseUrl}/#organization`,
        },
        breadcrumb: {
          "@id": `${pageUrl}#breadcrumb`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "من نحن",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: ABOUT_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export default function AboutUsPage() {
  const jsonLd = buildAboutJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AboutUsPageClient />
    </>
  );
}