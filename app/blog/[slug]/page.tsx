import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import {
  ArrowLeft,
  CalendarBlank,
  CaretLeft,
  Newspaper,
  PhoneCall,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { client, urlFor } from "@/sanity/lib/client";
import {
  POST_OVERRIDES,
  POST_SERVICES,
  applyPostOverrides,
  isMergedPost,
  normalizePostSlug,
} from "@/data/blogOverrides";
import { LIVE_POST, POST_UPDATED_AT, nowParam } from "@/data/posts";
import { JAZAN_LINE, MAIN_LINE } from "@/data/contactLines";
import {
  SITE_URL,
  buildServiceWhatsAppUrl,
} from "@/data/services";

type PostItem = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  updatedAt?: string;
  contentMode?: "editor" | "html";
  body?: unknown[];
  htmlContent?: string;
  seoTitle?: string;
  seoDescription?: string;
  mainImage?: {
    asset?: { _ref?: string };
    alt?: string;
  };
};

type PageProps = {
  params: Promise<{ slug: string }>;
};

// Sanity asset refs encode the original size: "image-<id>-843x468-png".
function scaledHeight(ref: string | undefined, width: number) {
  const m = ref?.match(/-(\d+)x(\d+)-[a-z]+$/);
  return m ? Math.round((width * Number(m[2])) / Number(m[1])) : Math.round((width * 9) / 16);
}

async function getPostBySlug(rawSlug: string): Promise<PostItem | null> {
  "use cache";
  cacheLife("hours");

  const clean = normalizePostSlug(rawSlug);
  const withPrefix = `المقالات/${clean}`;
  const withLeadingSlash = `/المقالات/${clean}`;

  // Slugs typed by hand in Sanity sometimes carry a stray space at either end;
  // links and the sitemap use the trimmed form, so match those documents too.
  const candidates = [clean, withPrefix, withLeadingSlash, rawSlug].flatMap(
    (value) => [value, `${value} `, ` ${value}`, ` ${value} `]
  );

  const query = `*[${LIVE_POST} && slug.current in $candidates][0]{
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    "updatedAt": ${POST_UPDATED_AT},
    contentMode,
    body,
    htmlContent,
    seoTitle,
    seoDescription,
    mainImage
  }`;

  const post: PostItem | null = await client.fetch(query, {
    candidates,
    now: nowParam(),
  });
  return post && applyPostOverrides(post);
}

async function getLatestFivePosts(excludeId?: string): Promise<PostItem[]> {
  "use cache";
  cacheLife("hours");

  const query = `*[${LIVE_POST} && _id != $excludeId] | order(publishedAt desc){
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    mainImage
  }`;
  const posts: PostItem[] = await client.fetch(query, {
    excludeId: excludeId || "",
    now: nowParam(),
  });
  return posts
    .filter((post) => !isMergedPost(post))
    .slice(0, 5)
    .map(applyPostOverrides);
}

// Prerender every published post at build time. Posts published later are
// rendered on their first visit and then cached.
export async function generateStaticParams() {
  "use cache";
  cacheLife("hours");

  const slugs: string[] = await client.fetch(
    `*[${LIVE_POST}].slug.current`,
    { now: nowParam() }
  );
  const params = (slugs || [])
    .map((slug) => normalizePostSlug(slug))
    .filter((slug) => slug && !isMergedPost({ slug }))
    .map((slug) => ({ slug }));
  // Cache Components requires at least one param.
  return params.length > 0 ? params : [{ slug: "placeholder" }];
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: "المقال غير موجود | لغة البيت",
      robots: { index: false, follow: false },
    };
  }

  const title = post.seoTitle || `${post.title} | لغة البيت`;
  const description = post.seoDescription || post.excerpt || post.title;
  const cleanSlug = normalizePostSlug(post.slug);
  const fullUrl = `${SITE_URL}/blog/${encodeURI(cleanSlug)}`;
  const ogImage = post.mainImage?.asset
    ? urlFor(post.mainImage).width(1200).height(630).url()
    : undefined;

  return {
    title,
    description,
    alternates: { canonical: fullUrl },
    openGraph: {
      title,
      description,
      url: fullUrl,
      siteName: "لغة البيت",
      locale: "ar_SA",
      type: "article",
      ...(ogImage ? { images: [{ url: ogImage, alt: post.title }] } : {}),
    },
  };
}

/*
 * The page title is the only <h1>. Headings written inside a post (HTML or the
 * visual editor) are remapped so they start at <h2> and never skip a level:
 * levels are first ranked (h1/h3/h4 -> h2/h3/h4), then, in document order, a
 * heading may go at most one level deeper than the one before it.
 */
function sequentialLevels(levels: number[]): number[] {
  const distinct = [...new Set(levels)].sort((a, b) => a - b);
  const rank = new Map(distinct.map((level, i) => [level, Math.min(2 + i, 6)]));
  let prev = 1; // the page <h1>
  return levels.map((level) => {
    const next = Math.min(rank.get(level) ?? level, prev + 1);
    prev = next;
    return next;
  });
}

// Give images in pasted HTML a title (copied from alt) when they have none.
function addImageTitles(html: string): string {
  return html.replace(/<img\b[^>]*>/gi, (tag) => {
    if (/\stitle=/i.test(tag)) return tag;
    const alt = tag.match(/\salt="([^"]*)"/i)?.[1];
    return alt ? tag.replace(/<img\b/i, `<img title="${alt}"`) : tag;
  });
}

function normalizeHtmlHeadings(html: string): string {
  html = addImageTitles(html);
  const levels = [...html.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  if (levels.length === 0) return html;
  const mapped = sequentialLevels(levels);
  // Headings never nest, so each closing tag belongs to the last opened heading.
  let index = -1;
  return html.replace(/<(\/?)h([1-6])\b/gi, (_, slash: string) => {
    if (!slash) index += 1;
    return `<${slash}h${mapped[Math.max(index, 0)]}`;
  });
}

function normalizeBodyHeadings(body: unknown[]): unknown[] {
  const isHeading = (style: unknown) =>
    typeof style === "string" && /^h[1-6]$/.test(style);
  const levels = body
    .map((block) => (block as { style?: unknown }).style)
    .filter(isHeading)
    .map((style) => Number((style as string).slice(1)));
  if (levels.length === 0) return body;
  const mapped = sequentialLevels(levels);
  let index = -1;
  return body.map((block) => {
    const style = (block as { style?: unknown }).style;
    if (!isHeading(style)) return block;
    index += 1;
    return { ...(block as object), style: `h${mapped[index]}` };
  });
}

const portableComponents: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#7fe0ff] mt-8 mb-3">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-6 mb-2">
        {children}
      </h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-lg font-bold text-[#d6ecff] mt-5 mb-2">{children}</h4>
    ),
    h5: ({ children }) => (
      <h5 className="text-base font-bold text-[#d6ecff] mt-4 mb-2">{children}</h5>
    ),
    h6: ({ children }) => (
      <h6 className="text-base font-bold text-[#d6ecff] mt-4 mb-2">{children}</h6>
    ),
    normal: ({ children }) => (
      <p className="text-[#e6f4ff] leading-9 text-base sm:text-lg mb-4">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-r-4 border-[#38c6ff] bg-[#001233]/70 rounded-xl p-4 my-5 text-[#d6ecff] font-bold">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc pr-6 space-y-2 text-[#e6f4ff] mb-5">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal pr-6 space-y-2 text-[#e6f4ff] mb-5">
        {children}
      </ol>
    ),
  },
  marks: {
    link: ({ children, value }) => {
      const href = value?.href || "#";
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          target={value?.blank || isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-[#38c6ff] underline hover:text-[#7fe0ff] font-bold"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      return (
        <figure className="my-6 rounded-2xl overflow-hidden border border-[#38c6ff]/30">
          <img
            src={urlFor(value).width(1000).url()}
            alt={value.alt || "صورة داخل المقال"}
            title={value.alt || "صورة داخل المقال"}
            width={1000}
            height={scaledHeight(value.asset?._ref, 1000)}
            loading="lazy"
            decoding="async"
            className="w-full h-auto block"
          />
        </figure>
      );
    },
  },
};

async function BlogPostContent({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const latestPosts = await getLatestFivePosts(post._id);
  const cleanSlug = normalizePostSlug(post.slug);
  const line = cleanSlug.includes("جازان") ? JAZAN_LINE : MAIN_LINE;
  const whatsappUrl = buildServiceWhatsAppUrl(
    `السلام عليكم، قرأت مقال (${post.title}) وأرغب في الاستفسار عن خدمات شركة لغة البيت.`,
    line.whatsapp
  );

  const featuredUrl = post.mainImage?.asset
    ? urlFor(post.mainImage).width(1200).height(700).url()
    : null;

  const formattedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("ar-SA", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "";

  const serviceLink = POST_OVERRIDES[cleanSlug]?.service ?? POST_SERVICES[cleanSlug];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.excerpt || post.title,
    url: `${SITE_URL}/blog/${encodeURI(cleanSlug)}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    inLanguage: "ar-SA",
    author: { "@type": "Organization", name: "لغة البيت", url: SITE_URL },
    ...(featuredUrl ? { image: featuredUrl } : {}),
    publisher: {
      "@type": "Organization",
      name: "لغة البيت",
      url: SITE_URL,
    },
  };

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

      <div className="max-w-7xl mx-auto space-y-12">
        <nav
          aria-label="مسار التنقل"
          className="inline-flex items-center flex-wrap gap-2 text-sm font-bold text-[#d6ecff] bg-[#001d4a]/80 border border-[#38c6ff]/30 px-4 py-2 rounded-xl"
        >
          <Link href="/" className="hover:text-[#38c6ff]">
            الرئيسية
          </Link>
          <CaretLeft size={14} weight="bold" aria-hidden="true" />
          <Link href="/blog" className="hover:text-[#38c6ff]">
            المقالات
          </Link>
          <CaretLeft size={14} weight="bold" aria-hidden="true" />
          <span aria-current="page" className="line-clamp-1">
            {post.title}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* المقال الرئيسي */}
          <article className="lg:col-span-8 bg-[#001d4a]/80 border border-[#38c6ff]/30 rounded-3xl p-6 sm:p-10 space-y-6">
            <header className="space-y-4">
              {formattedDate && (
                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#7fe0ff] bg-[#001233]/80 border border-[#38c6ff]/35 px-3.5 py-1.5 rounded-full">
                  <CalendarBlank size={15} weight="duotone" aria-hidden="true" />
                  <span>{formattedDate}</span>
                </span>
              )}

              <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight text-white">
                {post.title}
              </h1>

              {post.excerpt && (
                <p className="text-[#d6ecff] text-base sm:text-lg leading-relaxed">
                  {post.excerpt}
                </p>
              )}
            </header>

            {featuredUrl && (
              <div className="rounded-2xl overflow-hidden border border-[#38c6ff]/35 bg-[#001233]">
                <img
                  src={featuredUrl}
                  alt={post.mainImage?.alt || post.title}
                  title={post.mainImage?.alt || post.title}
                  width={1200}
                  height={700}
                  fetchPriority="high"
                  className="w-full aspect-[16/9] object-cover block"
                />
              </div>
            )}

            {/* محتوى المقال: HTML أو محرر مرئي */}
            <div className="pt-2">
              {post.contentMode === "html" && post.htmlContent ? (
                <div
                  className="space-y-4 text-[#e6f4ff] leading-9 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-[#7fe0ff] [&_h2]:mt-7 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-white [&_h3]:mt-5 [&_ul]:list-disc [&_ul]:pr-6 [&_ol]:list-decimal [&_ol]:pr-6 [&_a]:text-[#38c6ff] [&_a]:underline [&_img]:rounded-2xl [&_img]:my-4"
                  dangerouslySetInnerHTML={{ __html: normalizeHtmlHeadings(post.htmlContent) }}
                />
              ) : post.body ? (
                <PortableText
                  value={
                    normalizeBodyHeadings(post.body) as Parameters<typeof PortableText>[0]["value"]
                  }
                  components={portableComponents}
                />
              ) : null}
            </div>

            {serviceLink && (
              <p className="text-[#e6f4ff] leading-9 text-base sm:text-lg">
                تفاصيل الخدمة وخطوات العمل:{" "}
                <Link
                  href={serviceLink.href}
                  className="text-[#38c6ff] underline hover:text-[#7fe0ff] font-bold"
                >
                  {serviceLink.label}
                </Link>
              </p>
            )}

            {/* شريط التواصل داخل المقال */}
            <div className="mt-8 pt-6 border-t border-[#38c6ff]/25 flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-extrabold text-white bg-[#1fb457] hover:brightness-110 transition"
              >
                <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                <span>استفسر عبر واتساب</span>
              </a>
              <a
                href={`tel:${line.e164}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-extrabold text-white bg-[#0052b4] hover:brightness-110 transition"
              >
                <PhoneCall size={19} weight="duotone" aria-hidden="true" />
                <span dir="ltr">{line.display}</span>
              </a>
            </div>
          </article>

          {/* الشريط الجانبي: أحدث 5 مقالات بالصورة البارزة */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-28">
            <div className="bg-[#001d4a]/85 border border-[#38c6ff]/30 rounded-3xl p-5 space-y-4">
              {/* Widget label, not a content heading (it repeats on every post). */}
              <p className="text-xl font-extrabold text-[#7fe0ff] flex items-center gap-2">
                <Newspaper size={22} weight="duotone" aria-hidden="true" />
                <span>أحدث 5 مقالات</span>
              </p>

              <div className="space-y-3">
                {latestPosts.map((item) => {
                  const thumb = item.mainImage?.asset
                    ? urlFor(item.mainImage).width(220).height(150).url()
                    : "/Logo.webp";
                  return (
                    <Link
                      key={item._id}
                      href={`/blog/${encodeURI(normalizePostSlug(item.slug))}`}
                      className="flex items-center gap-3 p-2.5 rounded-2xl bg-[#001233]/75 border border-[#38c6ff]/20 hover:border-[#38c6ff] transition group"
                    >
                      <img
                        src={thumb}
                        alt={item.mainImage?.alt || item.title}
                        title={item.mainImage?.alt || item.title}
                        width={220}
                        height={150}
                        loading="lazy"
                        decoding="async"
                        className="w-20 h-16 rounded-xl object-cover shrink-0 bg-[#001233]"
                      />
                      <span className="text-sm font-bold text-[#eff8ff] group-hover:text-[#7fe0ff] line-clamp-2 leading-snug">
                        {item.title}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </aside>
        </div>

        {/* أسفل المقال: آخر 5 مقالات بالصورة البارزة */}
        {latestPosts.length > 0 && (
          <section className="space-y-5 pt-4">
            <h2 className="text-2xl font-extrabold text-[#7fe0ff]">
              آخر 5 مقالات من مدونة لغة البيت
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {latestPosts.map((item) => {
                const cardImg = item.mainImage?.asset
                  ? urlFor(item.mainImage).width(480).height(300).url()
                  : "/Logo.webp";
                return (
                  <Link
                    key={item._id}
                    href={`/blog/${encodeURI(normalizePostSlug(item.slug))}`}
                    className="bg-[#001d4a]/80 border border-[#38c6ff]/25 hover:border-[#38c6ff] rounded-2xl overflow-hidden flex flex-col justify-between transition group"
                  >
                    <div>
                      <img
                        src={cardImg}
                        alt={item.mainImage?.alt || item.title}
                        title={item.mainImage?.alt || item.title}
                        width={480}
                        height={300}
                        loading="lazy"
                        decoding="async"
                        className="w-full aspect-[16/10] object-cover block bg-[#001233]"
                      />
                      <div className="p-4">
                        <h3 className="font-extrabold text-sm text-white group-hover:text-[#7fe0ff] line-clamp-2 leading-relaxed">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <div className="px-4 pb-4 inline-flex items-center gap-1 text-xs font-bold text-[#7fe0ff]">
                      <span>اقرأ المقال</span>
                      <ArrowLeft size={14} weight="bold" aria-hidden="true" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}

// No Suspense here: params are known at build time (generateStaticParams), so the
// page is prerendered with its content in document order (before the footer).
export default function BlogPostPage({ params }: PageProps) {
  return <BlogPostContent params={params} />;
}