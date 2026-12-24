"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import {
  ArrowLeft,
  CaretDown,
  CaretLeft,
  CheckCircle,
  Clock,
  MapPin,
  PhoneCall,
  SealCheck,
  ShieldCheck,
  Sparkle,
  WhatsappLogo,
} from "@phosphor-icons/react";
import {
  SERVICE_PHONE_DISPLAY,
  SERVICE_PHONE_E164,
  SITE_URL,
  buildServiceWhatsAppUrl,
} from "@/data/services";
import { JAZAN_LINE } from "@/data/contactLines";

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

const SERVICE_OPTIONS = [
  "تنسيق حدائق بالرياض",
  "كشف تسربات المياه",
  "كشف تسريب المسابح",
  "غسيل خزانات مع التعقيم",
  "شركة عوازل مائية",
  "شركة تسليك مجاري",
  "تركيب جبس وديكورات",
  "كشف خطوط الحريق",
  "شركة مكافحة الحشرات",
  "نقل أثاث مع التخزين",
  "تمديد غاز مركزي",
  "لحام خزانات",
  "تنظيف أفران الغاز",
  "عزل مواسير حراري",
];

const COVERAGE_AREAS = [
  {
    region: "شمال الرياض",
    areas: "الياسمين، النرجس، الملقا، حطين، العارض، القيروان، الصحافة، والنفل.",
  },
  {
    region: "شرق الرياض",
    areas: "قرطبة، الرمال، المونسية، اليرموك، إشبيلية، الحمراء، والروضة.",
  },
  {
    region: "غرب وجنوب الرياض",
    areas: "ظهرة لبن، طويق، السويدي، الشفا، العزيزية، ونمار.",
  },
  {
    region: "الضواحي والمنطقة الشرقية",
    areas: "الدرعية، العمارية، بنبان، الخرج، بالإضافة إلى الدمام والخبر والظهران.",
  },
];

const CONTACT_FAQS = [
  {
    question: "ما هي أسرع طريقة لحجز موعد أو طلب معاينة من لغة البيت؟",
    answer:
      "يمكنك إرسال تفاصيل الخدمة والحي عبر نموذج التواصل أو الضغط المباشر على زر الواتساب أو الاتصال الهاتفي على الرقم 055 118 4634 لتنسيق أقرب موعد متاح.",
  },
  {
    question: "هل تغطون جميع أحياء الرياض والمناطق المجاورة؟",
    answer:
      "نعم، نغطي شمال وشرق وغرب وجنوب الرياض بالإضافة إلى الاستراحات والضواحي المجاورة والدمام والمنطقة الشرقية حسب طبيعة الخدمة.",
  },
  {
    question: "هل يتم توضيح التكلفة قبل بدء العمل؟",
    answer:
      "نعم، نحرص على توضيح تفاصيل الخدمة ونطاق العمل والتكلفة بشفافية ووضوح قبل البدء في التنفيذ.",
  },
  {
    question: "ماذا أحتاج لإرساله عند طلب خدمة عبر واتساب؟",
    answer:
      "يكفي إرسال اسم الخدمة المطلوبة، الحي أو الموقع في الرياض، ووصف مختصر للمشكلة أو المساحة لتسهيل تسعير وتنسيق الموعد بسرعة.",
  },
];

const CONTACT_CSS = `
.cup {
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

.cup *,
.cup *::before,
.cup *::after {
  box-sizing: border-box;
}

.cup a:focus-visible,
.cup button:focus-visible,
.cup input:focus-visible,
.cup select:focus-visible,
.cup textarea:focus-visible {
  outline: 3px solid var(--sky-light);
  outline-offset: 3px;
}

.cup-container {
  position: relative;
  width: 100%;
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: clamp(1rem, 4.5vw, 3rem);
}

.cup-section {
  position: relative;
  padding-block: clamp(3.5rem, 6.5vw, 5rem);
  border-top: 1px solid rgba(56, 198, 255, 0.14);
}

.cup-hero {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: 7.75rem 0 3.75rem;
  background:
    radial-gradient(52% 45% at 24% 40%, rgba(0, 168, 243, 0.3), transparent 70%),
    radial-gradient(45% 45% at 88% 85%, rgba(0, 82, 180, 0.45), transparent 70%),
    linear-gradient(160deg, #002b6b 0%, #001d4a 58%, #001233 100%);
}

.cup-hero-floor {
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

.cup-breadcrumb {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.5rem;
  padding: 0.45rem 0.95rem;
  border-radius: 14px;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--ice);
  background: rgba(0, 18, 51, 0.55);
  border: 1px solid rgba(56, 198, 255, 0.28);
}

.cup-breadcrumb a {
  color: #ffffff;
  text-decoration: none;
  transition: color 0.2s ease;
}

.cup-breadcrumb a:hover {
  color: var(--sky-light);
}

.cup-pill {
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

.cup-pill i {
  width: 0.52rem;
  height: 0.52rem;
  border-radius: 50%;
  background: var(--wa);
  box-shadow: 0 0 0 4px rgba(37, 211, 102, 0.25);
}

.cup-h1 {
  margin: 1rem 0 0.85rem;
  max-width: 780px;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(2.35rem, 4.8vw, 3.75rem);
  line-height: 1.16;
  color: #eff8ff;
  text-wrap: balance;
  text-shadow:
    0 1px 0 #7fcfff,
    0 2px 0 #38c6ff,
    0 3px 0 #00a8f3,
    0 4px 0 #0077d4,
    0 5px 0 #0052b4,
    0 6px 0 #002b6b,
    0 16px 24px rgba(0, 0, 0, 0.5);
}

.cup-hero-sub {
  max-width: 720px;
  margin: 0;
  color: var(--ice);
  font-size: clamp(1.02rem, 1.45vw, 1.14rem);
  line-height: 1.95;
  text-wrap: pretty;
}

.cup-main-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: clamp(1.75rem, 4vw, 3rem);
  align-items: start;
}

.cup-channels-stack {
  display: grid;
  gap: 1.15rem;
}

.cup-channel-card {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.35rem;
  border-radius: 24px;
  text-decoration: none;
  color: #ffffff;
  background: linear-gradient(155deg, #104296 0%, #072863 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.34);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.42),
    0 4px 0 #002b6b,
    0 20px 32px rgba(0, 0, 0, 0.44);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease;
}

.cup-channel-card:hover {
  transform: translateY(-4px);
  border-color: rgba(56, 198, 255, 0.88);
}

.cup-channel-icon {
  flex: none;
  width: 52px;
  height: 52px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  background: linear-gradient(180deg, #38c6ff, #0052b4);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.55), 0 3px 0 #002b6b;
}

.cup-channel-icon-wa {
  background: linear-gradient(180deg, #4cf08c, #128c4a);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.55), 0 3px 0 #0b5d33;
}

.cup-channel-body {
  flex: 1;
}

.cup-channel-body h2 {
  margin: 0 0 0.3rem;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.2rem;
  color: #ffffff;
}

.cup-channel-body p {
  margin: 0;
  color: var(--ice);
  font-size: 0.94rem;
  line-height: 1.75;
}

.cup-num {
  direction: ltr;
  unicode-bidi: isolate;
}

.cup-form-card {
  border-radius: 30px;
  padding: clamp(1.5rem, 3.2vw, 2.35rem);
  background: linear-gradient(160deg, rgba(16, 66, 150, 0.88) 0%, rgba(7, 40, 99, 0.94) 55%, rgba(4, 27, 71, 0.98) 100%);
  border: 1px solid rgba(127, 224, 255, 0.38);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    0 5px 0 #002b6b,
    0 28px 46px rgba(0, 0, 0, 0.48);
}

.cup-form-head h2 {
  margin: 0.75rem 0 0.45rem;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.55rem, 2.6vw, 2.05rem);
  color: #7fe0ff;
}

.cup-form-head p {
  margin: 0 0 1.5rem;
  color: var(--ice);
  font-size: 0.98rem;
  line-height: 1.85;
}

.cup-fields-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}

.cup-field {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
}

.cup-field-full {
  grid-column: 1 / -1;
}

.cup-field label {
  font-size: 0.9rem;
  font-weight: 700;
  color: #eff8ff;
}

.cup-input,
.cup-select,
.cup-textarea {
  width: 100%;
  padding: 0.82rem 1rem;
  border-radius: 15px;
  border: 1px solid rgba(127, 224, 255, 0.32);
  background: rgba(0, 18, 51, 0.72);
  color: #ffffff;
  font-family: var(--font-body), system-ui, sans-serif;
  font-size: 0.96rem;
  transition: border-color 0.2s ease, background 0.2s ease;
}

.cup-input:focus,
.cup-select:focus,
.cup-textarea:focus {
  border-color: var(--sky-light);
  background: rgba(0, 18, 51, 0.92);
}

.cup-textarea {
  min-height: 118px;
  resize: vertical;
}

.cup-submit-row {
  margin-top: 1.35rem;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.9rem;
}

.cup-btn {
  --face-top: #4cf08c;
  --face-bot: #1fb457;
  --edge: var(--wa-dark);
  --edge-deep: var(--wa-deep);
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.92rem 1.65rem;
  border-radius: 18px;
  border: 0;
  text-decoration: none;
  cursor: pointer;
  color: #ffffff;
  font: 800 1.05rem/1.2 var(--font-display), var(--font-body), sans-serif;
  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.25);
  background: linear-gradient(180deg, var(--face-top), var(--face-bot));
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.6),
    inset 0 -3px 6px rgba(0, 0, 0, 0.18),
    0 1px 0 var(--edge),
    0 2px 0 var(--edge),
    0 3px 0 var(--edge),
    0 4px 0 var(--edge-deep),
    0 5px 0 var(--edge-deep),
    0 16px 22px rgba(0, 0, 0, 0.42);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s ease;
}

.cup-btn:hover {
  transform: translateY(-3px);
  filter: brightness(1.06);
}

.cup-btn-blue {
  --face-top: #38c6ff;
  --face-bot: #0052b4;
  --edge: #003f8c;
  --edge-deep: #002b6b;
}

.cup-sent-note {
  margin-top: 1rem;
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.8rem 1rem;
  border-radius: 14px;
  font-size: 0.92rem;
  font-weight: 700;
  color: #d8ffe7;
  background: rgba(18, 140, 74, 0.22);
  border: 1px solid rgba(76, 240, 140, 0.42);
}

.cup-section-head {
  text-align: center;
  max-width: 720px;
  margin: 0 auto clamp(2rem, 4vw, 2.75rem);
}

.cup-h2 {
  margin: 0.85rem 0 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(2rem, 4.2vw, 3.1rem);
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

.cup-bar {
  width: 88px;
  height: 8px;
  margin: 0.9rem auto 0;
  border-radius: 8px;
  background: linear-gradient(90deg, #38c6ff, #0052b4);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.6),
    0 2px 0 #003f8c,
    0 3px 0 #002b6b,
    0 10px 14px rgba(0, 0, 0, 0.4);
}

.cup-areas-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.cup-area-card {
  padding: 1.45rem;
  border-radius: 24px;
  background: linear-gradient(155deg, #104296 0%, #072863 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.32);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.38), 0 4px 0 #002b6b, 0 20px 30px rgba(0, 0, 0, 0.42);
}

.cup-area-card h3 {
  margin: 0 0 0.5rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.2rem;
  color: #7fe0ff;
}

.cup-area-card p {
  margin: 0;
  color: var(--ice);
  font-size: 0.96rem;
  line-height: 1.85;
}

.cup-faq-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  align-items: start;
}

.cup-faq-item {
  border-radius: 22px;
  overflow: hidden;
  background: linear-gradient(155deg, rgba(16, 66, 150, 0.78), rgba(4, 27, 71, 0.95));
  border: 1px solid rgba(127, 224, 255, 0.28);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 4px 0 #002052;
}

.cup-faq-item[data-open="true"] {
  border-color: rgba(56, 198, 255, 0.82);
}

.cup-faq-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.9rem;
  width: 100%;
  padding: 1.1rem 1.2rem;
  border: 0;
  background: transparent;
  color: #ffffff;
  text-align: right;
  cursor: pointer;
  font: 800 1.02rem/1.5 var(--font-display), var(--font-body), sans-serif;
}

.cup-faq-chev {
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  background: rgba(0, 168, 243, 0.2);
  border: 1px solid rgba(127, 224, 255, 0.32);
  transition: transform 0.25s ease;
}

.cup-faq-item[data-open="true"] .cup-faq-chev {
  transform: rotate(180deg);
  background: linear-gradient(180deg, #38c6ff, #0052b4);
}

.cup-faq-body {
  padding: 0 1.2rem 1.2rem;
  color: var(--ice);
  font-size: 0.95rem;
  line-height: 1.9;
}

.cup-cta-box {
  border-radius: 32px;
  padding: clamp(1.75rem, 4vw, 2.85rem);
  text-align: center;
  background: linear-gradient(150deg, #1853b8 0%, #0a2e78 55%, #051b45 100%);
  border: 1px solid rgba(127, 224, 255, 0.42);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.48),
    0 6px 0 #001d4a,
    0 32px 54px rgba(0, 0, 0, 0.52);
}

.cup-cta-box h2 {
  margin: 0.85rem auto 0.7rem;
  max-width: 680px;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.85rem, 3.8vw, 2.7rem);
  line-height: 1.25;
}

.cup-cta-box p {
  margin: 0 auto 1.65rem;
  max-width: 620px;
  color: var(--ice);
  font-size: 1.02rem;
  line-height: 1.9;
}

.cup-cta-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.95rem;
}

@media (max-width: 980px) {
  .cup-main-grid,
  .cup-areas-grid,
  .cup-faq-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 640px) {
  .cup-hero {
    padding-top: 6.75rem;
    padding-bottom: 3rem;
  }

  .cup-fields-grid {
    grid-template-columns: 1fr;
  }

  .cup-submit-row,
  .cup-cta-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .cup-btn {
    width: 100%;
  }
}
`;

export default function ContactUsPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [district, setDistrict] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const quickWhatsappUrl = buildServiceWhatsAppUrl(
    "السلام عليكم، أرغب في التواصل مع شركة لغة البيت وحجز خدمة منزلية."
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const lines = [
      "السلام عليكم، أرغب في طلب خدمة من شركة لغة البيت:",
      `• الخدمة: ${service}`,
      name.trim() ? `• الاسم: ${name.trim()}` : "",
      phone.trim() ? `• رقم الجوال: ${phone.trim()}` : "",
      district.trim() ? `• الحي / الموقع: ${district.trim()}` : "",
      notes.trim() ? `• التفاصيل: ${notes.trim()}` : "",
    ].filter(Boolean);

    const url = buildServiceWhatsAppUrl(lines.join("\n"));
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const contactSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": `${SITE_URL}/contact-us#webpage`,
        url: `${SITE_URL}/contact-us`,
        name: "اتصل بنا | شركة لغة البيت للخدمات المنزلية",
        description:
          "تواصل مع شركة لغة البيت لحجز الخدمات المنزلية والفنية في الرياض وجازان والدمام عبر الاتصال المباشر أو واتساب.",
        inLanguage: "ar-SA",
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/contact-us#breadcrumb`,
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
            name: "اتصل بنا",
            item: `${SITE_URL}/contact-us`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/contact-us#faq`,
        mainEntity: CONTACT_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <main
      id="main-content"
      className={`cup ${display.variable} ${body.variable}`}
      dir="rtl"
      lang="ar"
    >
      <style dangerouslySetInnerHTML={{ __html: CONTACT_CSS }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />

      <section className="cup-hero" aria-labelledby="contact-h1">
        <div className="cup-hero-floor" aria-hidden="true" />
        <div className="cup-container">
          <nav className="cup-breadcrumb" aria-label="مسار التنقل">
            <Link href="/" title="العودة إلى الرئيسية - لغة البيت">
              الرئيسية
            </Link>
            <CaretLeft size={14} weight="bold" aria-hidden="true" />
            <span aria-current="page">اتصل بنا</span>
          </nav>

          <span className="cup-pill">
            <i aria-hidden="true" />
            <span>تواصل مباشر مع شركة لغة البيت</span>
          </span>

          <h1 id="contact-h1" className="cup-h1">
            اتصل بنا واحجز خدمتك المنزلية في الرياض بأسرع وقت
          </h1>

          <p className="cup-hero-sub">
            يسعد فريق شركة لغة البيت باستقبال استفساراتك وطلبات المعاينة والحجز
            لجميع الخدمات المنزلية والفنية في الرياض وجازان والدمام عبر الاتصال
            المباشر أو واتساب.
          </p>
        </div>
      </section>

      <section className="cup-section" aria-label="قنوات التواصل ونموذج الطلب">
        <div className="cup-container">
          <div className="cup-main-grid">
            <div className="cup-channels-stack">
              <a
                href={`tel:${SERVICE_PHONE_E164}`}
                title={`اتصال مباشر على ${SERVICE_PHONE_DISPLAY}`}
                className="cup-channel-card"
              >
                <div className="cup-channel-icon" aria-hidden="true">
                  <PhoneCall size={25} weight="duotone" />
                </div>
                <div className="cup-channel-body">
                  <h2>الاتصال الهاتفي المباشر</h2>
                  <p>
                    تواصل هاتفياً لتنسيق موعد المعاينة أو الاستفسار الفوري على
                    الرقم: <strong className="cup-num">{SERVICE_PHONE_DISPLAY}</strong>
                  </p>
                </div>
              </a>

              <a
                href={`tel:${JAZAN_LINE.e164}`}
                title={`اتصال مباشر بفرع جازان على ${JAZAN_LINE.display}`}
                className="cup-channel-card"
              >
                <div className="cup-channel-icon" aria-hidden="true">
                  <PhoneCall size={25} weight="duotone" />
                </div>
                <div className="cup-channel-body">
                  <h2>رقم جازان</h2>
                  <p>
                    لعملاء جازان، اتصال أو واتساب على الرقم:{" "}
                    <strong className="cup-num">{JAZAN_LINE.display}</strong>
                  </p>
                </div>
              </a>

              <a
                href={quickWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="تواصل فوري عبر واتساب - لغة البيت"
                className="cup-channel-card"
              >
                <div
                  className="cup-channel-icon cup-channel-icon-wa"
                  aria-hidden="true"
                >
                  <WhatsappLogo size={25} weight="fill" />
                </div>
                <div className="cup-channel-body">
                  <h2>واتساب الحجز والاستفسار</h2>
                  <p>
                    أرسل موقعك والخدمة المطلوبة أو صوراً للموقع عبر واتساب للحصول
                    على رد وتنسيق سريع.
                  </p>
                </div>
              </a>

              <div className="cup-channel-card">
                <div className="cup-channel-icon" aria-hidden="true">
                  <MapPin size={25} weight="duotone" />
                </div>
                <div className="cup-channel-body">
                  <h2>نطاق التغطية الجغرافية</h2>
                  <p>
                    نخدم جميع أحياء الرياض (شمال، شرق، غرب، جنوب) والاستراحات
                    المجاورة بالإضافة إلى الدمام والمنطقة الشرقية.
                  </p>
                </div>
              </div>

              <div className="cup-channel-card">
                <div className="cup-channel-icon" aria-hidden="true">
                  <Clock size={25} weight="duotone" />
                </div>
                <div className="cup-channel-body">
                  <h2>المواعيد والالتزام</h2>
                  <p>
                    جدولة مرنة للمواعيد وتوضيح واضح للتفاصيل والتكلفة قبل البدء
                    مع معايير جودة وضمان معتمد.
                  </p>
                </div>
              </div>
            </div>

            <div className="cup-form-card">
              <div className="cup-form-head">
                <span className="cup-pill">
                  <Sparkle size={16} weight="duotone" aria-hidden="true" />
                  <span>إرسال طلب خدمة سريع</span>
                </span>
                <h2>جهّز رسالتك وأرسلها عبر واتساب</h2>
                <p>
                  اختر الخدمة المطلوبة واكتب الحي وأي تفاصيل إضافية ليتم تجهيز
                  رسالتك وإرسالها مباشرة لفريق لغة البيت.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <div className="cup-fields-grid">
                  <div className="cup-field">
                    <label htmlFor="cu-name">الاسم الكريم</label>
                    <input
                      id="cu-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="مثال: أبو محمد"
                      className="cup-input"
                    />
                  </div>

                  <div className="cup-field">
                    <label htmlFor="cu-phone">رقم الجوال</label>
                    <input
                      id="cu-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XXXXXXXX"
                      className="cup-input"
                    />
                  </div>

                  <div className="cup-field">
                    <label htmlFor="cu-service">الخدمة المطلوبة</label>
                    <select
                      id="cu-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="cup-select"
                    >
                      {SERVICE_OPTIONS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="cup-field">
                    <label htmlFor="cu-district">الحي / المنطقة</label>
                    <input
                      id="cu-district"
                      type="text"
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      placeholder="مثال: حي الياسمين - الرياض"
                      className="cup-input"
                    />
                  </div>

                  <div className="cup-field cup-field-full">
                    <label htmlFor="cu-notes">تفاصيل إضافية أو ملاحظات</label>
                    <textarea
                      id="cu-notes"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="اكتب وصفاً مختصراً للمساحة أو المشكلة أو الموعد المناسب..."
                      className="cup-textarea"
                    />
                  </div>
                </div>

                <div className="cup-submit-row">
                  <button type="submit" className="cup-btn">
                    <WhatsappLogo size={21} weight="fill" aria-hidden="true" />
                    <span>إرسال الطلب عبر واتساب</span>
                  </button>

                  <a
                    href={`tel:${SERVICE_PHONE_E164}`}
                    title={`اتصال مباشر على ${SERVICE_PHONE_DISPLAY}`}
                    className="cup-btn cup-btn-blue"
                  >
                    <PhoneCall size={20} weight="duotone" aria-hidden="true" />
                    <span className="cup-num">{SERVICE_PHONE_DISPLAY}</span>
                  </a>
                </div>

                {submitted && (
                  <div className="cup-sent-note" role="status">
                    <CheckCircle size={20} weight="duotone" aria-hidden="true" />
                    <span>
                      تم تجهيز رسالتك وفتح واتساب؛ يمكنك أيضاً الاتصال مباشرة
                      على {SERVICE_PHONE_DISPLAY}.
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="cup-section" aria-labelledby="coverage-h2">
        <div className="cup-container">
          <header className="cup-section-head">
            <span className="cup-pill">
              <ShieldCheck size={17} weight="duotone" aria-hidden="true" />
              <span>نطاق الخدمة الميدانية</span>
            </span>
            <h2 id="coverage-h2" className="cup-h2">
              المناطق والأحياء التي نخدمها
            </h2>
            <div className="cup-bar" aria-hidden="true" />
          </header>

          <div className="cup-areas-grid">
            {COVERAGE_AREAS.map((item) => (
              <article key={item.region} className="cup-area-card">
                <h3>
                  <MapPin size={20} weight="duotone" aria-hidden="true" />
                  <span>{item.region}</span>
                </h3>
                <p>{item.areas}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cup-section" aria-labelledby="contact-faq-h2">
        <div className="cup-container">
          <header className="cup-section-head">
            <span className="cup-pill">
              <SealCheck size={17} weight="duotone" aria-hidden="true" />
              <span>أسئلة شائعة</span>
            </span>
            <h2 id="contact-faq-h2" className="cup-h2">
              استفسارات شائعة حول التواصل والحجز
            </h2>
            <div className="cup-bar" aria-hidden="true" />
          </header>

          <div className="cup-faq-grid">
            {CONTACT_FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <article
                  key={faq.question}
                  data-open={isOpen}
                  className="cup-faq-item"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    className="cup-faq-btn"
                  >
                    <span>{faq.question}</span>
                    <span className="cup-faq-chev" aria-hidden="true">
                      <CaretDown size={18} weight="bold" />
                    </span>
                  </button>
                  {isOpen && <div className="cup-faq-body">{faq.answer}</div>}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cup-section" aria-label="استعراض الخدمات">
        <div className="cup-container">
          <div className="cup-cta-box">
            <span className="cup-pill">
              <Sparkle size={17} weight="duotone" aria-hidden="true" />
              <span>14 خدمة منزلية متخصصة</span>
            </span>
            <h2>تصفح تفاصيل جميع خدمات شركة لغة البيت</h2>
            <p>
              تعرف على تفاصيل كل خدمة وخطوات تنفيذها والأسئلة الشائعة الخاصة
              بها قبل حجز موعد المعاينة.
            </p>
            <div className="cup-cta-actions">
              <Link
                href="/#services"
                title="تصفح خدمات لغة البيت"
                className="cup-btn cup-btn-blue"
              >
                <span>استعراض الخدمات</span>
                <ArrowLeft size={18} weight="bold" aria-hidden="true" />
              </Link>
              <a
                href={quickWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="تواصل عبر واتساب - لغة البيت"
                className="cup-btn"
              >
                <WhatsappLogo size={21} weight="fill" aria-hidden="true" />
                <span>تواصل عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}