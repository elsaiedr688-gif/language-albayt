import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ServicePageClient from "@/components/ServicePageClient";
import { getPostsForPage } from "@/data/posts";
import {
  SERVICE_PHONE_E164,
  SITE_URL,
  getAllServiceSlugs,
  getRelatedServices,
  getServiceBySlug,
} from "@/data/services";
import type { ServiceData } from "@/data/services/types";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "الخدمة غير موجودة | لغة البيت",
      robots: { index: false, follow: false },
    };
  }

  const pagePath = `/our-services/${encodeURI(service.slug)}`;
  const fullUrl = `${SITE_URL}${pagePath}`;
  const imageUrl = encodeURI(service.image);

  return {
    title: service.seo.title,
    description: service.seo.description,
    keywords: service.seo.keywords,
    authors: [{ name: "لغة البيت", url: SITE_URL }],
    creator: "لغة البيت",
    publisher: "لغة البيت",
    alternates: {
      canonical: fullUrl,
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
      title: service.seo.title,
      description: service.seo.description,
      url: fullUrl,
      siteName: "لغة البيت",
      locale: "ar_SA",
      type: "website",
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: service.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seo.title,
      description: service.seo.description,
      images: [imageUrl],
    },
  };
}

function buildServiceJsonLd(service: ServiceData) {
  const pageUrl = `${SITE_URL}/our-services/${encodeURI(service.slug)}`;
  const imageUrl = `${SITE_URL}${encodeURI(service.image)}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "لغة البيت",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/Logo.webp`,
        },
        telephone: SERVICE_PHONE_E164,
      },
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.title,
        description: service.seo.description,
        image: [
          imageUrl,
          ...(service.gallery ?? []).map((photo) => `${SITE_URL}${photo.src}`),
        ],
        url: pageUrl,
        provider: {
          "@id": `${SITE_URL}/#organization`,
        },
        areaServed: service.cities?.map((name) => ({ "@type": "City", name })) ?? [
          { "@type": "City", name: "الرياض" },
          { "@type": "City", name: "جازان" },
          { "@type": "City", name: "الدمام" },
          { "@type": "AdministrativeArea", name: "المنطقة الشرقية" },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: service.seo.title,
        description: service.seo.description,
        inLanguage: "ar-SA",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${pageUrl}#service` },
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "الرئيسية",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "خدماتنا",
            item: `${SITE_URL}/#services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.shortTitle,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: service.faqs.map((faq) => ({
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

async function ServiceContent({ params }: PageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const relatedServices = getRelatedServices(service);
  const jsonLd = buildServiceJsonLd(service);
  const posts = await getPostsForPage(`/our-services/${service.slug}`);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ServicePageClient
        service={service}
        relatedServices={relatedServices}
        posts={posts}
      />
    </>
  );
}

// No Suspense here: params are known at build time (generateStaticParams), so the
// page is prerendered with its content in document order (before the footer).
export default function ServiceDetailPage({ params }: PageProps) {
  return <ServiceContent params={params} />;
}