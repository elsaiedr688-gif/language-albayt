"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "@/components/useInView";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarBlank,
  CaretLeft,
  CaretRight,
  Newspaper,
} from "@phosphor-icons/react";

export type SliderPost = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  imageUrl: string;
  imageAlt: string;
};

type Props = {
  posts: SliderPost[];
};

const AUTOPLAY_MS = 3800;

export default function LatestPostsSlider({ posts }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  // Autoplay reads layout (offsetWidth/scrollWidth), so only run it on screen.
  const visible = useInView(trackRef);

  const scrollStep = (direction: "next" | "prev") => {
    const el = trackRef.current;
    if (!el) return;

    const cardWidth =
      el.querySelector<HTMLElement>("[data-slide-card]")?.offsetWidth ?? 340;
    const step = cardWidth + 20;

    // في RTL: الاتجاه السالب يحرك للأمام (اليسار) والموجب للخلف (اليمين)
    const maxScroll = el.scrollWidth - el.clientWidth;
    const current = Math.abs(el.scrollLeft);

    if (direction === "next") {
      if (current >= maxScroll - 16) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: -step, behavior: "smooth" });
      }
    } else {
      if (current <= 16) {
        el.scrollTo({ left: -maxScroll, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    if (paused || !visible || posts.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      scrollStep("next");
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [paused, visible, posts.length]);

  if (posts.length === 0) return null;

  return (
    <section
      dir="rtl"
      lang="ar"
      aria-labelledby="home-blog-heading"
      className="relative overflow-hidden py-16 sm:py-24 px-4 sm:px-8 bg-gradient-to-b from-[#001d4a] via-[#00163a] to-[#001233] border-t border-[#38c6ff]/20"
    >
      {/* إضاءة خلفية خفيفة */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 w-96 h-96 rounded-full bg-[#00a8f3]/15 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto space-y-8">
        {/* رأس السكشن وأزرار التحكم */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="space-y-2.5">
            <span className="inline-flex items-center gap-2 text-xs font-bold text-[#7fe0ff] bg-[#001233]/80 border border-[#38c6ff]/35 px-3.5 py-1.5 rounded-full">
              <Newspaper size={16} weight="duotone" aria-hidden="true" />
              <span>مدونة لغة البيت</span>
            </span>

            <h2
              id="home-blog-heading"
              className="text-3xl sm:text-4xl font-extrabold text-white leading-tight"
            >
              أحدث المقالات والنصائح الفنية
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start sm:self-end">
            <button
              type="button"
              onClick={() => scrollStep("prev")}
              aria-label="المقال السابق"
              className="w-11 h-11 rounded-2xl grid place-items-center text-white bg-gradient-to-b from-[#1b5ec9] to-[#003f8c] border border-[#7fe0ff]/40 shadow-[0_4px_0_#002052] hover:brightness-110 active:translate-y-0.5 transition cursor-pointer"
            >
              <CaretRight size={20} weight="bold" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollStep("next")}
              aria-label="المقال التالي"
              className="w-11 h-11 rounded-2xl grid place-items-center text-white bg-gradient-to-b from-[#1b5ec9] to-[#003f8c] border border-[#7fe0ff]/40 shadow-[0_4px_0_#002052] hover:brightness-110 active:translate-y-0.5 transition cursor-pointer"
            >
              <CaretLeft size={20} weight="bold" aria-hidden="true" />
            </button>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-sm font-extrabold text-white bg-gradient-to-b from-[#2f8dff] to-[#0052b4] border border-[#7fe0ff]/45 shadow-[0_4px_0_#002b6b] hover:brightness-110 transition"
            >
              <span>كل المقالات</span>
              <ArrowLeft size={16} weight="bold" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* الشريط المتحرك */}
        <div
          ref={trackRef}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
          className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {posts.map((post) => {
            const formattedDate = post.publishedAt
              ? new Date(post.publishedAt).toLocaleDateString("ar-SA", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })
              : "";

            return (
              <article
                key={post._id}
                data-slide-card
                className="snap-start shrink-0 w-[85%] sm:w-[330px] lg:w-[355px] rounded-3xl overflow-hidden flex flex-col justify-between bg-gradient-to-b from-[#0b337a] via-[#062257] to-[#04183f] border border-[#38c6ff]/30 shadow-[0_6px_0_#001b47,0_20px_32px_rgba(0,0,0,0.45)] hover:-translate-y-1.5 hover:border-[#38c6ff] transition duration-300 group"
              >
                <Link
                  href={`/blog/${encodeURI(post.slug)}`}
                  className="block flex-1"
                >
                  {/* الصورة البارزة */}
                  <div className="aspect-[16/10] w-full bg-[#001233] overflow-hidden border-b border-[#38c6ff]/25">
                    <img
                      src={post.imageUrl}
                      alt={post.imageAlt}
                      title={post.imageAlt}
                      width={720}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover block group-hover:scale-105 transition duration-500"
                    />
                  </div>

                  {/* العنوان والتفاصيل */}
                  <div className="p-5 space-y-2.5">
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

                    <h3 className="text-lg font-extrabold text-white group-hover:text-[#7fe0ff] leading-snug line-clamp-2">
                      {post.title}
                    </h3>

                    {post.excerpt && (
                      <p className="text-sm text-[#d6ecff] leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                </Link>

                <div className="px-5 pb-5 pt-1">
                  <Link
                    href={`/blog/${encodeURI(post.slug)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#38c6ff] group-hover:text-[#7fe0ff]"
                  >
                    <span>اقرأ المقال</span>
                    <ArrowLeft size={15} weight="bold" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}