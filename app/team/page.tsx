import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  CaretLeft,
  MapPin,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import { SITE_URL } from "@/data/services";
import { getAllTeamSlugs, getTeamMemberBySlug } from "@/data/team";
import type { TeamMemberData } from "@/data/team/types";
import { OG_IMAGE } from "@/config/site";

export const metadata: Metadata = {
  title: "فريق العمل ومندوبو المناطق | لغة البيت",
  description:
    "تعرّف على فرق العمل الفنية ومندوبي شركة لغة البيت المعتمدين في مختلف أحياء ومناطق الرياض لخدمات كشف التسربات والعوازل والصيانة المنزلية.",
  alternates: {
    canonical: `${SITE_URL}/team`,
  },
  openGraph: {
    title: "فريق العمل ومندوبو المناطق | لغة البيت",
    description:
      "تعرّف على فرق العمل الفنية ومندوبي شركة لغة البيت المعتمدين في مختلف أحياء ومناطق الرياض.",
    url: `${SITE_URL}/team`,
    siteName: "لغة البيت",
    locale: "ar_SA",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "فريق العمل ومندوبو المناطق | لغة البيت",
    description: "تعرّف على فرق العمل الفنية ومندوبي شركة لغة البيت المعتمدين في مختلف أحياء ومناطق الرياض.",
    images: [OG_IMAGE.url],
  },
};

export default function TeamIndexPage() {
  const members = getAllTeamSlugs()
    .map((slug) => getTeamMemberBySlug(slug))
    .filter((member): member is TeamMemberData => Boolean(member));

  return (
    <main
      id="main-content"
      dir="rtl"
      lang="ar"
      className="min-h-screen bg-[#001233] text-white pt-28 pb-20 px-4 sm:px-8"
    >
      <div className="max-w-6xl mx-auto space-y-10">
        <nav
          aria-label="مسار التنقل"
          className="inline-flex items-center flex-wrap gap-2 text-sm font-bold text-[#d6ecff] bg-[#001d4a]/80 border border-[#38c6ff]/30 px-4 py-2 rounded-xl"
        >
          <Link href="/" className="hover:text-[#38c6ff]">
            الرئيسية
          </Link>
          <CaretLeft size={14} weight="bold" aria-hidden="true" />
          <span aria-current="page">فريق العمل</span>
        </nav>

        <header className="bg-[#001d4a]/80 border border-[#38c6ff]/30 rounded-3xl p-6 sm:p-10 space-y-4">
          <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#7fe0ff] bg-[#001233]/80 border border-[#38c6ff]/35 px-4 py-1.5 rounded-full">
            <ShieldCheck size={16} weight="duotone" aria-hidden="true" />
            <span>كوادر فنية معتمدة في الرياض</span>
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight text-white">
            فريق العمل ومندوبو المناطق
          </h1>

          <p className="text-[#d6ecff] text-base sm:text-lg leading-relaxed max-w-3xl">
            اختر المنطقة أو الفريق الأقرب إليك للاطلاع على تفاصيل التغطية
            الميدانية والخدمات المتاحة وطلب المعاينة الفورية.
          </p>
        </header>

        <section
          aria-label="قائمة فرق العمل"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {members.map((member) => (
            <Link
              key={member.slug}
              href={`/team/${encodeURI(member.slug)}`}
              className="group overflow-hidden bg-[#001d4a]/80 border border-[#38c6ff]/25 hover:border-[#38c6ff] rounded-3xl flex flex-col justify-between transition"
            >
              <div className="w-full aspect-[4/3] overflow-hidden bg-[#001233] border-b border-[#38c6ff]/20">
                <img
                  src={encodeURI(member.image)}
                  alt={member.imageAlt}
                  title={member.imageAlt}
                  width={1024}
                  height={764}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-center block group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-6 flex flex-col justify-between flex-1 gap-5">
                <div className="space-y-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7fe0ff] bg-[#001233]/80 border border-[#38c6ff]/30 px-3 py-1 rounded-full">
                    <MapPin size={14} weight="duotone" aria-hidden="true" />
                    <span>{member.zone}</span>
                  </span>

                  <h2 className="text-xl font-extrabold text-white group-hover:text-[#38c6ff] transition">
                    {member.shortTitle}
                  </h2>

                  <p className="text-sm text-[#d6ecff] leading-relaxed line-clamp-3">
                    {member.heroLead}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7fe0ff]">
                  <span>عرض التفاصيل</span>
                  <ArrowLeft size={16} weight="bold" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
}