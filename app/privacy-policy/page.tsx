import type { Metadata } from "next";
import PrivacyPolicyClient from "@/components/PrivacyPolicyClient";
import {
  PRIVACY_CONTACT,
  PRIVACY_FAQS,
  PRIVACY_SEO,
} from "@/data/privacyData";

export const metadata: Metadata = {
  title: PRIVACY_SEO.title,
  description: PRIVACY_SEO.description,
  keywords: PRIVACY_SEO.keywords,
  authors: [{ name: PRIVACY_CONTACT.brandName, url: PRIVACY_CONTACT.siteUrl }],
  creator: PRIVACY_CONTACT.brandName,
  publisher: PRIVACY_CONTACT.brandName,
  alternates: {
    canonical: PRIVACY_CONTACT.pagePath,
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
    title: PRIVACY_SEO.title,
    description: PRIVACY_SEO.description,
    url: `${PRIVACY_CONTACT.siteUrl}${PRIVACY_CONTACT.pagePath}`,
    siteName: PRIVACY_CONTACT.brandName,
    locale: "ar_SA",
    type: "website",
    images: [
      {
        url: PRIVACY_CONTACT.logoPath,
        width: 1536,
        height: 1024,
        alt: PRIVACY_SEO.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PRIVACY_SEO.title,
    description: PRIVACY_SEO.description,
    images: [PRIVACY_CONTACT.logoPath],
  },
};

function buildPrivacyJsonLd() {
  const baseUrl = PRIVACY_CONTACT.siteUrl;
  const pageUrl = `${baseUrl}${PRIVACY_CONTACT.pagePath}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${baseUrl}/#organization`,
        name: PRIVACY_CONTACT.brandName,
        legalName: PRIVACY_CONTACT.legalName,
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}${PRIVACY_CONTACT.logoPath}`,
        },
        telephone: PRIVACY_CONTACT.phoneE164,
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: PRIVACY_CONTACT.phoneE164,
            contactType: "customer service",
            availableLanguage: ["Arabic"],
            areaServed: "SA",
          },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: PRIVACY_SEO.title,
        description: PRIVACY_SEO.description,
        inLanguage: "ar-SA",
        datePublished: PRIVACY_CONTACT.lastUpdatedIso,
        dateModified: PRIVACY_CONTACT.lastUpdatedIso,
        isPartOf: {
          "@id": `${baseUrl}/#website`,
        },
        about: {
          "@id": `${baseUrl}/#organization`,
        },
        publisher: {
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
            name: "سياسة الخصوصية",
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: PRIVACY_FAQS.map((faq) => ({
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

export default function PrivacyPolicyPage() {
  const jsonLd = buildPrivacyJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PrivacyPolicyClient />
    </>
  );
}