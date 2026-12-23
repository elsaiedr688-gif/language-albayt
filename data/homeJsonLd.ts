import { SITE_URL, siteConfig } from "@/config/site";
import { OPENING_HOURS_JSON_LD } from "@/data/workHours";

// Same @id values as the about-us page, so search engines merge both into one entity.
export function buildHomeJsonLd() {
  const organizationId = `${SITE_URL}/#organization`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: siteConfig.brandName,
        inLanguage: "ar-SA",
        publisher: { "@id": organizationId },
      },
      {
        "@type": "Organization",
        "@id": organizationId,
        name: siteConfig.brandName,
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}${siteConfig.logoPath}`,
        },
        telephone: siteConfig.contact.phoneRaw,
        sameAs: [
          "https://x.com/albayt2002",
          "https://www.tiktok.com/@albayt2002",
          "https://www.youtube.com/channel/UCg4Y_om2DMB3KnGi2AZSv3g",
        ],
      },
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${SITE_URL}/#localbusiness`,
        name: siteConfig.brandName,
        description: siteConfig.seo.description,
        url: SITE_URL,
        image: `${SITE_URL}${siteConfig.logoPath}`,
        telephone: siteConfig.contact.phoneRaw,
        address: {
          "@type": "PostalAddress",
          // No street address: the team works at the customer's site.
          addressLocality: siteConfig.city,
          addressRegion: siteConfig.city,
          addressCountry: "SA",
        },
        openingHoursSpecification: OPENING_HOURS_JSON_LD,
        areaServed: [
          { "@type": "City", name: "الرياض" },
          { "@type": "City", name: "جازان" },
          { "@type": "City", name: "الدمام" },
        ],
        parentOrganization: { "@id": organizationId },
      },
    ],
  };
}
