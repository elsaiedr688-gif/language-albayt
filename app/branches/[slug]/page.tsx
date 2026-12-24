import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CaretLeft,
  CheckCircle,
  MapPin,
  PhoneCall,
  ShieldCheck,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import {
  SITE_URL,
  buildServiceWhatsAppUrl,
} from "@/data/services";
import { lineForCity } from "@/data/contactLines";
import { getPostsForPage } from "@/data/posts";
import {
  getAllBranchSlugs,
  getBranchBySlug,
  getRelatedBranches,
} from "@/data/branches";
import type { BranchData } from "@/data/branches/types";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllBranchSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);

  if (!branch) {
    return {
      title: "الفرع غير موجود | لغة البيت",
      robots: { index: false, follow: false },
    };
  }

  const fullUrl = `${SITE_URL}/branches/${encodeURI(branch.slug)}`;
  const imageUrl = encodeURI(branch.image);

  return {
    title: branch.seo.title,
    description: branch.seo.description,
    keywords: branch.seo.keywords,
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      title: branch.seo.title,
      description: branch.seo.description,
      url: fullUrl,
      siteName: "لغة البيت",
      locale: "ar_SA",
      type: "website",
      images: [{ url: imageUrl, alt: branch.imageAlt }],
    },
  };
}

function buildBranchJsonLd(branch: BranchData) {
  const pageUrl = `${SITE_URL}/branches/${encodeURI(branch.slug)}`;
  const imageUrl = `${SITE_URL}${encodeURI(branch.image)}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: branch.title,
        description: branch.seo.description,
        image: imageUrl,
        url: pageUrl,
        areaServed: { "@type": "City", name: branch.city },
        provider: {
          "@type": "Organization",
          name: "لغة البيت",
          url: SITE_URL,
          telephone: lineForCity(branch.city).e164,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "الرئيسية", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "فروعنا",
            item: `${SITE_URL}/branches`,
          },
          { "@type": "ListItem", position: 3, name: branch.shortTitle, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: branch.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}

async function BranchContent({ params }: PageProps) {
  const { slug } = await params;
  const branch = getBranchBySlug(slug);

  if (!branch) {
    notFound();
  }

  const related = getRelatedBranches(branch);
  const line = lineForCity(branch.city);
  const whatsappUrl = buildServiceWhatsAppUrl(
    branch.whatsappMessage,
    line.whatsapp
  );
  const jsonLd = buildBranchJsonLd(branch);
  const posts = await getPostsForPage(`/branches/${branch.slug}`);

  return (
    <main
      id="main-content"
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-[#001233] text-white pt-28 pb-20 px-4 sm:px-8"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-6xl mx-auto space-y-12">
        <nav
          aria-label="مسار التنقل"
          className="inline-flex items-center flex-wrap gap-2 text-sm font-bold text-[#d6ecff] bg-[#001d4a]/80 border border-[#38c6ff]/30 px-4 py-2 rounded-xl"
        >
          <Link href="/" className="hover:text-[#38c6ff]">
            الرئيسية
          </Link>
          <CaretLeft size={14} weight="bold" aria-hidden="true" />
          <Link href="/branches" className="hover:text-[#38c6ff]">
            فروعنا
          </Link>
          <CaretLeft size={14} weight="bold" aria-hidden="true" />
          <span aria-current="page">{branch.shortTitle}</span>
        </nav>

        <header className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#001d4a]/80 border border-[#38c6ff]/30 rounded-3xl p-6 sm:p-10">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7fe0ff] bg-[#001233]/80 border border-[#38c6ff]/35 px-4 py-1.5 rounded-full">
              <MapPin size={16} weight="duotone" aria-hidden="true" />
              <span>{branch.badge}</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight text-white">
              {branch.title}
            </h1>

            <p className="text-[#d6ecff] text-base sm:text-lg leading-relaxed">
              {branch.heroLead}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {branch.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm font-bold text-[#eff8ff] bg-[#001233]/65 border border-[#38c6ff]/20 rounded-2xl p-3"
                >
                  <CheckCircle
                    size={18}
                    weight="duotone"
                    className="text-[#38c6ff] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-extrabold text-white bg-[#1fb457] hover:brightness-110 transition"
              >
                <WhatsappLogo size={21} weight="fill" aria-hidden="true" />
                <span>اطلب الخدمة عبر واتساب</span>
              </a>

              <a
                href={`tel:${line.e164}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-extrabold text-white bg-[#0052b4] hover:brightness-110 transition"
              >
                <PhoneCall size={20} weight="duotone" aria-hidden="true" />
                <span dir="ltr">{line.display}</span>
              </a>

              <Link
                href={branch.serviceHref}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl font-extrabold text-[#d6ecff] bg-[#001233] border border-[#38c6ff]/35 hover:border-[#38c6ff] transition"
              >
                <span>تفاصيل الخدمة الأساسية</span>
                <ArrowLeft size={17} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#38c6ff]/35 bg-[#001233]">
              <img
                src={encodeURI(branch.image)}
                alt={branch.imageAlt}
                title={branch.imageAlt}
                width={1376}
                height={768}
                className="w-full aspect-[16/11] object-cover block"
              />
              <div className="p-4 flex items-center justify-between text-sm font-bold text-[#7fe0ff] bg-[#041b47]">
                <span>{branch.shortTitle}</span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={18} weight="duotone" aria-hidden="true" />
                  <span>لغة البيت</span>
                </span>
              </div>
            </div>
          </div>
        </header>

        <section className="space-y-6">
          {branch.sections.map((section) => (
            <article
              key={section.heading}
              className="bg-[#001d4a]/75 border border-[#38c6ff]/25 rounded-3xl p-6 sm:p-8 space-y-4"
            >
              <h2 className="text-2xl font-extrabold text-[#7fe0ff]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p) => (
                <p key={p} className="text-[#e6f4ff] leading-relaxed">
                  {p}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#eff8ff] bg-[#001233]/65 border border-[#38c6ff]/20 rounded-2xl p-3.5"
                    >
                      <CheckCircle
                        size={18}
                        weight="duotone"
                        className="text-[#38c6ff] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </section>

        <section className="bg-[#001d4a]/75 border border-[#38c6ff]/25 rounded-3xl p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-extrabold text-[#7fe0ff]">
            الأسئلة الشائعة
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {branch.faqs.map((faq) => (
              <div
                key={faq.question}
                className="bg-[#001233]/75 border border-[#38c6ff]/20 rounded-2xl p-4 space-y-2"
              >
                <h3 className="font-extrabold text-white">{faq.question}</h3>
                <p className="text-sm text-[#d6ecff] leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {posts.length > 0 && (
          <section className="bg-[#001d4a]/75 border border-[#38c6ff]/25 rounded-3xl p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-extrabold text-[#7fe0ff]">
              مقالات تفيدك قبل الحجز
            </h2>
            {posts.map((post) => (
              <p key={post.href}>
                <Link
                  href={post.href}
                  className="font-bold text-[#7fe0ff] underline"
                >
                  {post.title}
                </Link>
              </p>
            ))}
          </section>
        )}

        {related.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-2xl font-extrabold text-[#7fe0ff]">
              فروع وخدمات أخرى
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/branches/${encodeURI(item.slug)}`}
                  className="bg-[#001d4a]/80 border border-[#38c6ff]/25 hover:border-[#38c6ff] rounded-2xl p-5 flex flex-col justify-between gap-3 transition"
                >
                  <div>
                    <h3 className="font-extrabold text-lg text-white">
                      {item.shortTitle}
                    </h3>
                    <p className="text-sm text-[#d6ecff] mt-1 line-clamp-3">
                      {item.heroLead}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7fe0ff]">
                    <span>استعرض الفرع</span>
                    <ArrowLeft size={15} weight="bold" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

// No Suspense here: params are known at build time (generateStaticParams), so the
// page is prerendered with its content in document order (before the footer).
export default function BranchDetailPage({ params }: PageProps) {
  return <BranchContent params={params} />;
}