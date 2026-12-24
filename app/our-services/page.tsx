import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { OG_IMAGE, siteConfig } from "@/config/site";
import { SERVICES_LIST, SITE_URL } from "@/data/services";

const TITLE = "خدمات لغة البيت بالرياض | كشف تسربات وعوازل وصيانة";
const DESCRIPTION =
  "جميع خدمات لغة البيت بالرياض: كشف تسربات المياه والمسابح بدون تكسير، عوازل مائية، تمديد غاز مركزي، مكافحة حشرات، تسليك مجاري ونقل أثاث مع الضمان.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/our-services" },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/our-services",
    siteName: siteConfig.brandName,
    locale: "ar_SA",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

const serviceHref = (slug: string) => `/our-services/${encodeURI(slug)}`;

export default function OurServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "خدمات لغة البيت",
    itemListElement: SERVICES_LIST.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.shortTitle,
      url: `${SITE_URL}${serviceHref(service.slug)}`,
    })),
  };

  return (
    <main
      id="main-content"
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-[#001233] text-white px-4 sm:px-8 pt-32 pb-20"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-6xl mx-auto space-y-10">
        <header className="text-center space-y-4">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#eff8ff]">
            خدمات لغة البيت بالرياض
          </h1>
          <p className="max-w-2xl mx-auto text-[#d6ecff] leading-8 text-base sm:text-lg">
            14 خدمة منزلية متخصصة بأجهزة إلكترونية حديثة وفنيين معتمدين، مع ضمان
            معتمد على إصلاح التسربات. اختر الخدمة لمعرفة التفاصيل والأسعار وطريقة العمل.
          </p>
        </header>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.map((service) => (
            <li key={service.slug}>
              <Link
                href={serviceHref(service.slug)}
                title={service.shortTitle}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#38c6ff]/25 bg-[#001d4a]/85 transition hover:border-[#38c6ff]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#001233]">
                  <Image
                    src={encodeURI(service.image)}
                    alt={service.imageAlt}
                    title={service.imageAlt}
                    width={896}
                    height={1200}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h2 className="text-xl font-extrabold text-white group-hover:text-[#7fe0ff]">
                    {service.shortTitle}
                  </h2>
                  <p className="text-sm leading-7 text-[#d6ecff] line-clamp-3">
                    {service.seo.description}
                  </p>
                  <span className="mt-auto text-sm font-bold text-[#38c6ff]">
                    تفاصيل الخدمة ←
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
