"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import {
  ArrowLeft,
  MapPin,
  PhoneCall,
  ShieldCheck,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  SERVICE_PHONE_DISPLAY,
  SERVICE_PHONE_E164,
  buildServiceWhatsAppUrl,
} from "@/data/services";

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

const BRANCHES_SECTION_CSS = `
.brs {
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
  overflow: hidden;
  isolation: isolate;
  direction: rtl;
  color: #ffffff;
  font-family: var(--font-body), system-ui, sans-serif;
  padding-block: clamp(4rem, 7vw, 6.5rem);
  background:
    radial-gradient(50% 42% at 22% 18%, rgba(0, 168, 243, 0.24), transparent 70%),
    radial-gradient(45% 45% at 85% 88%, rgba(0, 82, 180, 0.4), transparent 70%),
    linear-gradient(180deg, #002b6b 0%, #001d4a 48%, #001233 100%);
}

.brs *,
.brs *::before,
.brs *::after {
  box-sizing: border-box;
}

.brs::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  opacity: 0.42;
  background:
    linear-gradient(rgba(0, 168, 243, 0.14) 1px, transparent 1px) 0 0 / 64px 64px,
    linear-gradient(90deg, rgba(0, 168, 243, 0.14) 1px, transparent 1px) 0 0 / 64px 64px;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 35%, transparent);
  mask-image: linear-gradient(180deg, transparent, #000 35%, transparent);
}

.brs a:focus-visible,
.brs button:focus-visible {
  outline: 3px solid var(--sky-light);
  outline-offset: 3px;
}

.brs-container {
  position: relative;
  width: 100%;
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: clamp(1rem, 4.5vw, 3rem);
}

.brs-head {
  text-align: center;
  max-width: 760px;
  margin: 0 auto clamp(2.25rem, 4.5vw, 3.5rem);
}

.brs-pill {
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

.brs-pill i {
  width: 0.52rem;
  height: 0.52rem;
  border-radius: 50%;
  background: var(--wa);
  box-shadow: 0 0 0 4px rgba(37, 211, 102, 0.25);
}

.brs-h2 {
  margin: 0.9rem 0 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(2.4rem, 5vw, 3.8rem);
  line-height: 1.15;
  color: #eff8ff;
  text-shadow:
    0 1px 0 #7fcfff,
    0 2px 0 #38c6ff,
    0 3px 0 #00a8f3,
    0 4px 0 #0052b4,
    0 5px 0 #002b6b,
    0 14px 20px rgba(0, 0, 0, 0.45);
}

.brs-bar {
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

.brs-lead {
  margin: 0 auto;
  max-width: 680px;
  color: var(--ice);
  font-size: clamp(1rem, 1.4vw, 1.14rem);
  line-height: 1.9;
}

.brs-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
  gap: clamp(1.5rem, 3.5vw, 2.75rem);
  align-items: start;
}

.brs-tablist {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
}

.brs-tab {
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

.brs-tab:hover {
  transform: translateY(-2px);
  border-color: rgba(56, 198, 255, 0.72);
}

.brs-tab[aria-selected="true"] {
  background: linear-gradient(155deg, #2b8cff 0%, #0052b4 55%, #002b6b 100%);
  border-color: rgba(168, 232, 255, 0.92);
  color: #ffffff;
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.55),
    0 4px 0 #00245c,
    0 18px 32px rgba(0, 168, 243, 0.28);
}

.brs-tab-thumb {
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 999px;
  object-fit: cover;
  border: 2px solid rgba(127, 224, 255, 0.45);
  background: #001233;
}

.brs-panel-card {
  border-radius: 30px;
  overflow: hidden;
  background: linear-gradient(160deg, rgba(16, 66, 150, 0.88) 0%, rgba(7, 40, 99, 0.94) 55%, rgba(4, 27, 71, 0.98) 100%);
  border: 1px solid rgba(127, 224, 255, 0.38);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    0 6px 0 #00245c,
    0 28px 48px rgba(0, 0, 0, 0.5);
}

.brs-panel-img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  background: #001233;
}

.brs-panel-body {
  padding: clamp(1.4rem, 3vw, 2rem);
}

.brs-panel-meta {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.88rem;
  font-weight: 700;
  color: #7fe0ff;
  margin-bottom: 0.5rem;
}

.brs-panel-body h3 {
  margin: 0 0 0.75rem;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.5rem, 2.6vw, 2.05rem);
  color: #ffffff;
}

.brs-panel-body p {
  margin: 0 0 1.4rem;
  color: var(--ice);
  font-size: 1rem;
  line-height: 1.9;
}

.brs-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.85rem;
}

.brs-btn {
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

.brs-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
}

.brs-btn-blue {
  --face-top: #38c6ff;
  --face-bot: #0052b4;
  --edge: #003f8c;
  --edge-deep: #002b6b;
}

.brs-num {
  direction: ltr;
  unicode-bidi: isolate;
}

@media (max-width: 960px) {
  .brs-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .brs-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .brs-btn {
    width: 100%;
  }
}
`;

export default function BranchesSection() {
  const [activeIndex, setActiveIndex] = useState<number>(2);
  const [paused, setPaused] = useState<boolean>(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BRANCH_ITEMS.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = BRANCH_ITEMS[activeIndex] ?? BRANCH_ITEMS[0];
  const whatsappUrl = buildServiceWhatsAppUrl(
    `السلام عليكم، أرغب في الاستفسار عن خدمة (${current.label}) مع شركة لغة البيت.`
  );

  return (
    <section
      id="branches"
      className={`brs ${display.variable} ${body.variable}`}
      dir="rtl"
      lang="ar"
      aria-labelledby="branches-sec-title"
    >
      <style dangerouslySetInnerHTML={{ __html: BRANCHES_SECTION_CSS }} />

      <div className="brs-container">
        <header className="brs-head">
          <span className="brs-pill">
            <i aria-hidden="true" />
            <span>تغطية إقليمية وخدمات متكاملة</span>
          </span>
          <h2 id="branches-sec-title" className="brs-h2">
            فروعنا
          </h2>
          <div className="brs-bar" aria-hidden="true" />
          <p className="brs-lead">
            اختر الفرع أو المنطقة من القائمة لاستعراض تفاصيل الخدمة ومواصفات
            التنفيذ مع شركة لغة البيت.
          </p>
        </header>

        <div
          className="brs-grid"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div
            role="tablist"
            aria-label="فروع شركة لغة البيت"
            className="brs-tablist"
          >
            {BRANCH_ITEMS.map((item, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`home-branch-tab-${item.id}`}
                  aria-selected={selected}
                  aria-controls={`home-branch-panel-${item.id}`}
                  onClick={() => setActiveIndex(idx)}
                  className="brs-tab"
                >
                  <span>{item.label}</span>
                  <img
                    src={item.image}
                    alt={item.label}
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    className="brs-tab-thumb"
                  />
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            id={`home-branch-panel-${current.id}`}
            aria-labelledby={`home-branch-tab-${current.id}`}
            className="brs-panel-card"
          >
            <img
              src={current.image}
              alt={current.imageAlt}
              loading="lazy"
              decoding="async"
              className="brs-panel-img"
            />
            <div className="brs-panel-body">
              <div className="brs-panel-meta">
                <MapPin size={17} weight="duotone" aria-hidden="true" />
                <span>{current.region}</span>
                <span>·</span>
                <ShieldCheck size={17} weight="duotone" aria-hidden="true" />
                <span>شركة لغة البيت</span>
              </div>

              <h3>{current.label}</h3>
              <p>{current.description}</p>

              <div className="brs-actions">
                <Link
                  href={current.ctaHref}
                  title={`${current.label} - لغة البيت`}
                  className="brs-btn brs-btn-blue"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowLeft size={17} weight="bold" aria-hidden="true" />
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`استفسر عن ${current.label} عبر واتساب`}
                  className="brs-btn"
                >
                  <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                  <span>تواصل عبر واتساب</span>
                </a>

                <a
                  href={`tel:${SERVICE_PHONE_E164}`}
                  title={`اتصال مباشر على ${SERVICE_PHONE_DISPLAY}`}
                  className="brs-btn brs-btn-blue"
                >
                  <PhoneCall size={19} weight="duotone" aria-hidden="true" />
                  <span className="brs-num">{SERVICE_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}