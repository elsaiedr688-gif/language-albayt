"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import {
  ArrowLeft,
  CaretLeft,
  MapPin,
  PhoneCall,
  ShieldCheck,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  SITE_URL,
  buildServiceWhatsAppUrl,
} from "@/data/services";
import { lineForCity } from "@/data/contactLines";

const display = Baloo_Bhaijaan_2({
  subsets: ["arabic", "latin"],
  weight: ["600", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["500", "700"],
  variable: "--font-body",
  display: "swap",
});

type BranchTabItem = {
  id: string;
  label: string;
  region: string;
  image: string;
  imageAlt: string;
  description: string;
  ctaHref: string;
  ctaLabel: string;
};

const BRANCH_ITEMS: BranchTabItem[] = [
  {
    id: "jizan-leak",
    label: "كشف تسربات بجازان",
    region: "جازان",
    image: "/c.webp",
    imageAlt: "كشف تسربات المياه بجازان بأجهزة حديثة بدون تكسير - شركة لغة البيت",
    description:
      "تقدم شركة لغة البيت خدمات كشف تسربات المياه في جازان بأجهزة فحص متطورة بدون تكسير لتحديد مواقع التسرب بدقة وحل مشاكل الرطوبة وارتفاع الفاتورة بأفضل جودة وأسعار مناسبة.",
    ctaHref: "/branches/كشف-تسربات-بجازان",
    ctaLabel: "أعرف أكثر",
  },
  {
    id: "jizan-insulation",
    label: "شركه عوازل بجازان",
    region: "جازان",
    image: "/Insulators.webp",
    imageAlt: "شركة عوازل مائية بجازان لحماية الأسطح والخزانات - شركة لغة البيت",
    description:
      "شركة عوازل بجازان ليست مجرد شركة تعمل على تنفيذ عملية العزل بهدف الحصول على الأرباح المادية ولكنها من الشركات التي تهدف دائماً إلى البحث عن كل ما يجعل العميل يشعر بالرضا تجاه عملية العزل التي تقوم بها الشركة.",
    ctaHref: "/branches/شركه-عوازل-بجازان",
    ctaLabel: "أعرف أكثر",
  },
  {
    id: "jizan-drain",
    label: "شركه تسليك بجازان",
    region: "جازان",
    image: "/sewerdrainage.webp",
    imageAlt: "شركة تسليك مجاري بجازان ومعالجة الانسدادات - شركة لغة البيت",
    description:
      "تقوم شركة لغة البيت بإصلاح الأعطال وتسليك المجاري ولديها كافة الوسائل والخبرات التي تجعلها تؤدي مهمتها على أكمل وجه وبأفضل الأسعار وأقل التكاليف وبأفضل جودة وتقوم تسليك كافة الأعطال التي تنجم عن انسداد المجاري.",
    ctaHref: "/branches/شركه-تسليك-بجازان",
    ctaLabel: "أعرف أكثر",
  },
  {
    id: "dammam-leak",
    label: "شركه كشف تسربات المياه بالدمام",
    region: "الدمام",
    image: "/b.webp",
    imageAlt: "شركة كشف تسربات المياه بالدمام وفحص الشبكات - شركة لغة البيت",
    description:
      "شركة كشف تسربات المياه بالدمام شركتنا من أفضل شركات خدمات كشف التسربات والتي هي أفضل شركة للكشف عن تسرب المياه، فهناك الكثير من أنواع تسربات المياه التي توجد في المنزل والتي تتعدد وتختلف مصادرها، والتي تسبب في حدوث خطورة كبيرة جداً على هيكل المبنى بالكامل.",
    ctaHref: "/our-services/كشف-تسربات-المياه",
    ctaLabel: "أعرف أكثر",
  },
  {
    id: "qassim-leak",
    label: "شركه كشف تسربات المياه بالقصيم",
    region: "القصيم",
    image: "/a.webp",
    imageAlt: "شركة كشف تسربات المياه بالقصيم ومعالجة التسربات - شركة لغة البيت",
    description:
      "شركة كشف تسربات المياه بالقصيم عزيزي العميل إن مشكلة تسربات المياه من أخطر المشاكل التي تواجهنا في حياتنا اليومية لأن لا يوجد بيت أو منشأة أو أي مبنى إلا وتواجهنا فيه مشكلة تسربات المياه ويرجع سبب ذلك العديد من الأسباب مثل مشاكل الأساسيات الآن تم بنائها في البداية.",
    ctaHref: "/our-services/كشف-تسربات-المياه",
    ctaLabel: "أعرف أكثر",
  },
  {
    id: "kharj-leak",
    label: "شركه كشف تسربات المياه بالخرج",
    region: "الخرج",
    image: "/leakdetection.webp",
    imageAlt: "شركة كشف تسربات المياه بالخرج وحماية المباني - شركة لغة البيت",
    description:
      "شركة كشف تسربات المياه بالخرج شركة لغة البيت هي شركة متخصصة في كشف تسربات المياه وتقديم خدمات متميزة في هذا المجال. تعمل الشركة على توفير حلول فعالة للكشف عن التسربات المائية بالخرج يضم فريق العمل بالشركة مهندسين وفنيين متخصصين في مجال الكشف.",
    ctaHref: "/our-services/كشف-تسربات-المياه",
    ctaLabel: "أعرف أكثر",
  },
];

const BRANCHES_CSS = `
.brp {
  --navy-950: #001233;
  --navy-900: #001d4a;
  --navy-700: #002b6b;
  --royal: #0052b4;
  --sky: #00a8f3;
  --sky-light: #38c6ff;
  --ice: #d6ecff;
  --wa: #25d366;
  --wa-dark: #128c4a;
  --wa-deep: #0b5d33;

  position: relative;
  overflow-x: clip;
  direction: rtl;
  color: #ffffff;
  font-family: var(--font-body), system-ui, sans-serif;
  background: linear-gradient(180deg, #002b6b 0%, #001d4a 38%, #001233 74%, #001d4a 100%);
}

.brp *,
.brp *::before,
.brp *::after {
  box-sizing: border-box;
}

.brp a:focus-visible,
.brp button:focus-visible {
  outline: 3px solid var(--sky-light);
  outline-offset: 3px;
}

.brp-container {
  position: relative;
  width: 100%;
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: clamp(1rem, 4.5vw, 3rem);
}

.brp-hero {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: 7.75rem 0 3.25rem;
  background:
    radial-gradient(52% 45% at 24% 40%, rgba(0, 168, 243, 0.3), transparent 70%),
    radial-gradient(45% 45% at 88% 85%, rgba(0, 82, 180, 0.45), transparent 70%),
    linear-gradient(160deg, #002b6b 0%, #001d4a 58%, #001233 100%);
}

.brp-hero-floor {
  position: absolute;
  inset: auto -20% -14% -20%;
  height: 55%;
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(rgba(0, 168, 243, 0.26) 1px, transparent 1px) 0 0 / 64px 64px,
    linear-gradient(90deg, rgba(0, 168, 243, 0.26) 1px, transparent 1px) 0 0 / 64px 64px;
  transform: perspective(900px) rotateX(68deg);
  transform-origin: 50% 100%;
  -webkit-mask-image: linear-gradient(to top, #000 12%, transparent 88%);
  mask-image: linear-gradient(to top, #000 12%, transparent 88%);
}

.brp-breadcrumb {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.4rem;
  padding: 0.45rem 0.95rem;
  border-radius: 14px;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--ice);
  background: rgba(0, 18, 51, 0.55);
  border: 1px solid rgba(56, 198, 255, 0.28);
}

.brp-breadcrumb a {
  color: #ffffff;
  text-decoration: none;
}

.brp-breadcrumb a:hover {
  color: var(--sky-light);
}

.brp-head {
  text-align: center;
  max-width: 760px;
  margin: 0 auto;
}

.brp-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.42rem 1rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--ice);
  border: 1px solid rgba(56, 198, 255, 0.34);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 8px 18px rgba(0, 0, 0, 0.25);
}

.brp-pill i {
  width: 0.52rem;
  height: 0.52rem;
  border-radius: 50%;
  background: var(--wa);
  box-shadow: 0 0 0 4px rgba(37, 211, 102, 0.25);
}

.brp-h1 {
  margin: 0.9rem 0 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(2.25rem, 4.6vw, 3.6rem);
  line-height: 1.18;
  color: #eff8ff;
  text-shadow:
    0 1px 0 #7fcfff,
    0 2px 0 #38c6ff,
    0 3px 0 #00a8f3,
    0 4px 0 #0052b4,
    0 5px 0 #002b6b,
    0 14px 20px rgba(0, 0, 0, 0.45);
}

.brp-bar {
  width: 88px;
  height: 8px;
  margin: 0.9rem auto 1.1rem;
  border-radius: 8px;
  background: linear-gradient(90deg, #38c6ff, #0052b4);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.6),
    0 2px 0 #003f8c,
    0 3px 0 #002b6b,
    0 10px 14px rgba(0, 0, 0, 0.4);
}

.brp-lead {
  margin: 0 auto;
  max-width: 680px;
  color: var(--ice);
  font-size: clamp(1rem, 1.4vw, 1.12rem);
  line-height: 1.9;
}

.brp-section {
  position: relative;
  padding-block: clamp(2.5rem, 5vw, 4.25rem);
  border-top: 1px solid rgba(56, 198, 255, 0.14);
}

.brp-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: clamp(1.5rem, 3.5vw, 2.75rem);
  align-items: start;
}

.brp-tablist {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.brp-tab {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  padding: 0.95rem 1.2rem;
  border-radius: 20px;
  border: 1px solid rgba(127, 224, 255, 0.28);
  background: linear-gradient(155deg, rgba(16, 66, 150, 0.72), rgba(4, 27, 71, 0.92));
  color: #eff8ff;
  text-align: right;
  cursor: pointer;
  font: 800 1.02rem/1.4 var(--font-display), var(--font-body), sans-serif;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 4px 0 #001f4f, 0 14px 24px rgba(0, 0, 0, 0.35);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, background 0.2s ease;
}

.brp-tab:hover {
  transform: translateY(-2px);
  border-color: rgba(56, 198, 255, 0.72);
}

.brp-tab[aria-selected="true"] {
  background: linear-gradient(155deg, #2b8cff 0%, #0052b4 55%, #002b6b 100%);
  border-color: rgba(168, 232, 255, 0.92);
  color: #ffffff;
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.55),
    0 4px 0 #00245c,
    0 18px 32px rgba(0, 168, 243, 0.28);
}

.brp-tab-thumb {
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  object-fit: cover;
  border: 2px solid rgba(127, 224, 255, 0.45);
  background: #001233;
}

.brp-panel-card {
  border-radius: 30px;
  overflow: hidden;
  background: linear-gradient(160deg, rgba(16, 66, 150, 0.88) 0%, rgba(7, 40, 99, 0.94) 55%, rgba(4, 27, 71, 0.98) 100%);
  border: 1px solid rgba(127, 224, 255, 0.38);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    0 6px 0 #00245c,
    0 28px 48px rgba(0, 0, 0, 0.5);
}

.brp-panel-img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  background: #001233;
}

.brp-panel-body {
  padding: clamp(1.4rem, 3vw, 2rem);
}

.brp-panel-meta {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.88rem;
  font-weight: 700;
  color: #7fe0ff;
  margin-bottom: 0.5rem;
}

.brp-panel-body h2 {
  margin: 0 0 0.75rem;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.5rem, 2.6vw, 2.05rem);
  color: #ffffff;
}

.brp-panel-body p {
  margin: 0 0 1.4rem;
  color: var(--ice);
  font-size: 1rem;
  line-height: 1.9;
}

.brp-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.brp-btn {
  --face-top: #4cf08c;
  --face-bot: #1fb457;
  --edge: var(--wa-dark);
  --edge-deep: var(--wa-deep);
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  padding: 0.85rem 1.5rem;
  border-radius: 17px;
  border: 0;
  text-decoration: none;
  cursor: pointer;
  color: #ffffff;
  font: 800 1rem/1.2 var(--font-display), var(--font-body), sans-serif;
  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.25);
  background: linear-gradient(180deg, var(--face-top), var(--face-bot));
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.6),
    0 4px 0 var(--edge-deep),
    0 14px 22px rgba(0, 0, 0, 0.42);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s ease;
}

.brp-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
}

.brp-btn-blue {
  --face-top: #38c6ff;
  --face-bot: #0052b4;
  --edge: #003f8c;
  --edge-deep: #002b6b;
}

.brp-num {
  direction: ltr;
  unicode-bidi: isolate;
}

@media (max-width: 960px) {
  .brp-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .brp-hero {
    padding-top: 6.75rem;
    padding-bottom: 2.5rem;
  }

  .brp-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .brp-btn {
    width: 100%;
  }
}
`;

export default function BranchesPage() {
  const [activeIndex, setActiveIndex] = useState<number>(2);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BRANCH_ITEMS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = BRANCH_ITEMS[activeIndex] ?? BRANCH_ITEMS[0];
  const line = lineForCity(current.region);
  const whatsappUrl = buildServiceWhatsAppUrl(
    `السلام عليكم، أرغب في الاستفسار عن خدمة (${current.label}) مع شركة لغة البيت.`,
    line.whatsapp
  );

  const branchesJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/branches#webpage`,
        url: `${SITE_URL}/branches`,
        name: "فروعنا | شركة لغة البيت للخدمات المنزلية",
        description:
          "تعرف على فروع وتغطية شركة لغة البيت لكشف التسربات والعوازل وتسليك المجاري في جازان والدمام والقصيم والخرج.",
        inLanguage: "ar-SA",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/branches#breadcrumb`,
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
            name: "فروعنا",
            item: `${SITE_URL}/branches`,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/branches#list`,
        itemListElement: BRANCH_ITEMS.map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.label,
          url: `${SITE_URL}${item.ctaHref}`,
        })),
      },
    ],
  };

  return (
    <main
      id="main-content"
      className={`brp ${display.variable} ${body.variable}`}
      dir="rtl"
      lang="ar"
    >
      <style dangerouslySetInnerHTML={{ __html: BRANCHES_CSS }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(branchesJsonLd) }}
      />

      <section className="brp-hero" aria-labelledby="branches-h1">
        <div className="brp-hero-floor" aria-hidden="true" />
        <div className="brp-container">
          <nav className="brp-breadcrumb" aria-label="مسار التنقل">
            <Link href="/" title="العودة إلى الرئيسية - لغة البيت">
              الرئيسية
            </Link>
            <CaretLeft size={14} weight="bold" aria-hidden="true" />
            <span aria-current="page">فروعنا</span>
          </nav>

          <header className="brp-head">
            <span className="brp-pill">
              <i aria-hidden="true" />
              <span>تغطية إقليمية وخدمات متكاملة</span>
            </span>
            <h1 id="branches-h1" className="brp-h1">
              فروعنا
            </h1>
            <div className="brp-bar" aria-hidden="true" />
            <p className="brp-lead">
              اختر الفرع أو المنطقة من القائمة لاستعراض تفاصيل الخدمة ومواصفات
              التنفيذ مع شركة لغة البيت.
            </p>
          </header>
        </div>
      </section>

      <section className="brp-section" aria-label="قائمة الفروع والخدمات">
        <div className="brp-container">
          <div className="brp-grid">
            <div
              role="tablist"
              aria-label="فروع شركة لغة البيت"
              className="brp-tablist"
            >
              {BRANCH_ITEMS.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`branch-tab-${item.id}`}
                    aria-selected={selected}
                    aria-controls={`branch-panel-${item.id}`}
                    onClick={() => setActiveIndex(idx)}
                    className="brp-tab"
                  >
                    <span>{item.label}</span>
                    <img
                      src={encodeURI(item.image)}
                      alt={item.label}
                      title={item.label}
                      width={44}
                      height={44}
                      className="brp-tab-thumb"
                    />
                  </button>
                );
              })}
            </div>

            <div
              role="tabpanel"
              id={`branch-panel-${current.id}`}
              aria-labelledby={`branch-tab-${current.id}`}
              className="brp-panel-card"
            >
              <img
                src={encodeURI(current.image)}
                alt={current.imageAlt}
                title={current.imageAlt}
                width={1376}
                height={768}
                className="brp-panel-img"
              />
              <div className="brp-panel-body">
                <div className="brp-panel-meta">
                  <MapPin size={17} weight="duotone" aria-hidden="true" />
                  <span>{current.region}</span>
                  <span>·</span>
                  <ShieldCheck size={17} weight="duotone" aria-hidden="true" />
                  <span>شركة لغة البيت</span>
                </div>

                <h2>{current.label}</h2>
                <p>{current.description}</p>

                <div className="brp-actions">
                  <Link
                    href={current.ctaHref}
                    title={`${current.label} - لغة البيت`}
                    className="brp-btn brp-btn-blue"
                  >
                    <span>{current.ctaLabel}</span>
                    <ArrowLeft size={17} weight="bold" aria-hidden="true" />
                  </Link>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`استفسر عن ${current.label} عبر واتساب`}
                    className="brp-btn"
                  >
                    <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                    <span>تواصل عبر واتساب</span>
                  </a>

                  <a
                    href={`tel:${line.e164}`}
                    title={`اتصال مباشر على ${line.display}`}
                    className="brp-btn brp-btn-blue"
                  >
                    <PhoneCall size={19} weight="duotone" aria-hidden="true" />
                    <span className="brp-num">{line.display}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}