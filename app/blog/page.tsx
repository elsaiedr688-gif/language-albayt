import type { Metadata } from "next";
import Link from "next/link";
import { cacheLife } from "next/cache";
import {
  ArrowLeft,
  CalendarBlank,
  CaretLeft,
  Newspaper,
  PhoneCall,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { client, urlFor } from "@/sanity/lib/client";
import { MERGED_POSTS } from "@/data/blogOverrides";
import { OG_IMAGE } from "@/config/site";
import {
  SERVICE_PHONE_DISPLAY,
  SERVICE_PHONE_E164,
  SITE_URL,
  buildServiceWhatsAppUrl,
} from "@/data/services";

type BlogPostSummary = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  mainImage?: {
    asset?: { _ref?: string };
    alt?: string;
  };
};

export const metadata: Metadata = {
  title: "المقالات والمدونة | شركة لغة البيت للخدمات المنزلية",
  description:
    "مقالات ونصائح لغة البيت عن كشف تسربات المياه بدون تكسير، العوازل المائية، تنظيف الخزانات، تسليك المجاري ومكافحة الحشرات في الرياض والدمام.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
  },
  openGraph: {
    title: "المقالات والمدونة | لغة البيت",
    description:
      "دليلك الشامل للحفاظ على منزلك من تسربات المياه والرطوبة ومشاكل الصيانة مع خبراء لغة البيت.",
    url: `${SITE_URL}/blog`,
    siteName: "لغة البيت",
    locale: "ar_SA",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "المقالات والمدونة | لغة البيت",
    description: "دليلك الشامل للحفاظ على منزلك من تسربات المياه والرطوبة ومشاكل الصيانة مع خبراء لغة البيت.",
    images: [OG_IMAGE.url],
  },
};

function normalizeSlug(slug: string) {
  return decodeURIComponent(slug).replace(/^\/?المقالات\//, "").trim();
}

async function getAllPosts(): Promise<BlogPostSummary[]> {
  "use cache";
  cacheLife("hours");

  const query = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    mainImage
  }`;

  const posts: BlogPostSummary[] = await client.fetch(query);
  return posts.filter((post) => !(normalizeSlug(post.slug) in MERGED_POSTS));
}

async function BlogListContent() {
  const posts = await getAllPosts();
  const whatsappUrl = buildServiceWhatsAppUrl(
    "السلام عليكم، أتصفح مدونة شركة لغة البيت وأرغب في الاستفسار عن خدماتكم."
  );

  return (
    <main
      id="main-content"
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-[#001233] text-white pt-28 pb-20 px-4 sm:px-8"
    >
      <div className="max-w-7xl mx-auto space-y-10">
        {/* مسار التنقل */}
        <nav
          aria-label="مسار التنقل"
          className="inline-flex items-center flex-wrap gap-2 text-sm font-bold text-[#d6ecff] bg-[#001d4a]/80 border border-[#38c6ff]/30 px-4 py-2 rounded-xl"
        >
          <Link href="/" className="hover:text-[#38c6ff]">
            الرئيسية
          </Link>
          <CaretLeft size={14} weight="bold" aria-hidden="true" />
          <span aria-current="page">المقالات</span>
        </nav>

        {/* رأس الصفحة */}
        <header className="bg-[#001d4a]/85 border border-[#38c6ff]/30 rounded-3xl p-6 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-[#7fe0ff] bg-[#001233]/80 border border-[#38c6ff]/35 px-3.5 py-1.5 rounded-full">
              <Newspaper size={16} weight="duotone" aria-hidden="true" />
              <span>مدونة لغة البيت</span>
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
              أحدث المقالات والنصائح الفنية
            </h1>
            <p className="text-[#d6ecff] text-base sm:text-lg leading-relaxed">
              مقالات عملية وإرشادات من خبراء لغة البيت حول كشف تسربات المياه
              والغاز، العوازل المائية، تنظيف الخزانات، وحلول ارتفاع فاتورة
              المياه.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-extrabold text-white bg-[#1fb457] hover:brightness-110 transition"
            >
              <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
              <span>تواصل واتساب</span>
            </a>
            <a
              href={`tel:${SERVICE_PHONE_E164}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl font-extrabold text-white bg-[#0052b4] hover:brightness-110 transition"
            >
              <PhoneCall size={19} weight="duotone" aria-hidden="true" />
              <span dir="ltr">{SERVICE_PHONE_DISPLAY}</span>
            </a>
          </div>
        </header>

        {/* شبكة المقالات */}
        {posts.length === 0 ? (
          <div className="bg-[#001d4a]/75 border border-[#38c6ff]/25 rounded-3xl p-10 text-center space-y-3">
            <p className="text-xl font-extrabold text-[#7fe0ff]">
              لا توجد مقالات منشورة حالياً
            </p>
            <p className="text-[#d6ecff] text-sm">
              تأكد من الضغط على زر Publish بعد كتابة المقال داخل لوحة التحكم.
            </p>
          </div>
        ) : (
          <section
            aria-label="قائمة المقالات"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {posts.map((post) => {
              const cleanSlug = normalizeSlug(post.slug);
              const imageUrl = post.mainImage?.asset
                ? urlFor(post.mainImage).width(720).height(450).url()
                : "/Logo.webp";
              const formattedDate = post.publishedAt
                ? new Date(post.publishedAt).toLocaleDateString("ar-SA", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })
                : "";

              return (
                <article
                  key={post._id}
                  className="bg-[#001d4a]/85 border border-[#38c6ff]/25 hover:border-[#38c6ff] rounded-3xl overflow-hidden flex flex-col justify-between transition group"
                >
                  <Link
                    href={`/blog/${encodeURI(cleanSlug)}`}
                    className="block flex-1"
                  >
                    <div className="aspect-[16/10] bg-[#001233] overflow-hidden border-b border-[#38c6ff]/20">
                      <img
                        src={imageUrl}
                        alt={post.mainImage?.alt || post.title}
                        title={post.mainImage?.alt || post.title}
                        width={720}
                        height={450}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500 block"
                      />
                    </div>

                    <div className="p-5 space-y-3">
                      {formattedDate && (
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7fe0ff]">
                          <CalendarBlank
                            size={14}
                            weight="duotone"
                            aria-hidden="true"
                          />
                          <span>{formattedDate}</span>
                        </span>
                      )}

                      <h2 className="text-xl font-extrabold text-white group-hover:text-[#7fe0ff] leading-snug line-clamp-2">
                        {post.title}
                      </h2>

                      {post.excerpt && (
                        <p className="text-sm text-[#d6ecff] leading-relaxed line-clamp-3">
                          {post.excerpt}
                        </p>
                      )}
                    </div>
                  </Link>

                  <div className="px-5 pb-5 pt-1">
                    <Link
                      href={`/blog/${encodeURI(cleanSlug)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#38c6ff] hover:text-[#7fe0ff]"
                    >
                      <span>اقرأ المقال بالكامل</span>
                      <ArrowLeft size={16} weight="bold" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </div>
    </main>
  );
}

export default function BlogIndexPage() {
  return <BlogListContent />;
}