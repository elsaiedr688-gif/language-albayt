"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
} from "react";
import Image from "next/image";
import { useInView } from "@/components/useInView";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import {
  Buildings,
  CaretLeft,
  CaretRight,
  CheckCircle,
  Cpu,
  Drop,
  PhoneCall,
  SealCheck,
  ShieldCheck,
  WhatsappLogo,
} from "@phosphor-icons/react";

const display = Baloo_Bhaijaan_2({
  subsets: ["arabic"],
  weight: ["600", "800"],
  variable: "--font-display",
  display: "swap",
  preload: false, // below the fold
});

const body = Tajawal({
  subsets: ["arabic"],
  weight: ["500", "700"],
  variable: "--font-body",
  display: "swap",
  preload: false, // below the fold
});

const PHONE_DISPLAY = "055 118 4634";
const PHONE_E164 = "+966551184634";
const WHATSAPP_URL =
  "https://wa.me/966551184634?text=" +
  encodeURIComponent(
    "السلام عليكم، أرغب في الاستفسار عن خدمات شركة لغة البيت بالرياض"
  );
const AUTOPLAY_MS = 5500;

type AboutSlide = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  img: string; // اتركه فارغاً لعرض المجسم ثلاثي الأبعاد، أو ضع مسار صورة مثل "/about/slide1.webp"
  Icon: typeof Drop;
  accentTop: string;
  accentBot: string;
  accentEdge: string;
};

const SLIDES: AboutSlide[] = [
  {
    id: "electronic-detection",
    badge: "أحدث الأجهزة العالمية",
    title: "كشف تسربات المياه بدون تكسير",
    subtitle: "تحديد دقيق لموقع التسريب وحل نهائي لمشكلة ارتفاع فاتورة المياه.",
    img: "",
    Icon: Drop,
    accentTop: "#38c6ff",
    accentBot: "#0052b4",
    accentEdge: "#002b6b",
  },
  {
    id: "contracting",
    badge: "الرياض وجميع أنحاء المملكة",
    title: "المقاولات العامة والإنشاءات",
    subtitle:
      "فريق مدرب ومتخصص ينفذ كافة أعمال الصيانة والإنشاءات حسب الاتفاق بدقة.",
    img: "",
    Icon: Buildings,
    accentTop: "#5cd6ff",
    accentBot: "#003f8c",
    accentEdge: "#001d4a",
  },
  {
    id: "safety-systems",
    badge: "فحص شامل ومعتمد",
    title: "خطوط الحريق والمسابح والغاز المركزي",
    subtitle:
      "كشف متقن لتمديدات الحريق والمسابح والغاز المركزي بفنيين على أعلى مستوى.",
    img: "",
    Icon: ShieldCheck,
    accentTop: "#2f8dff",
    accentBot: "#002b6b",
    accentEdge: "#00163a",
  },
  {
    id: "fair-pricing",
    badge: "شفافية تامة في السعر",
    title: "أسعار منافسة بدون رسوم إضافية",
    subtitle:
      "أفضل خدمة بأقل تكلفة داخل الرياض مع التزام كامل بما تم الاتفاق عليه.",
    img: "",
    Icon: SealCheck,
    accentTop: "#7fe0ff",
    accentBot: "#0a4cc4",
    accentEdge: "#002b6b",
  },
];

const HIGHLIGHTS = [
  "كشف إلكتروني دقيق بدون تكسير",
  "التزام بالسعر المتفق عليه بدون رسوم إضافية",
  "فنيون مدربون على أعلى مستوى",
  "تغطية شاملة بالرياض وجميع أنحاء المملكة",
];

const ABOUT_STYLES = `
.albayt-ab3d {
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
  padding: clamp(4rem, 8vw, 7rem) clamp(1.25rem, 6vw, 5.5rem) clamp(4.5rem, 8vw, 7.5rem);
  background:
    radial-gradient(48% 42% at 18% 25%, rgba(0, 168, 243, 0.28), transparent 70%),
    radial-gradient(42% 42% at 86% 85%, rgba(0, 82, 180, 0.44), transparent 70%),
    linear-gradient(180deg, #002b6b 0%, #001d4a 55%, #001233 100%);
  border-top: 1px solid rgba(56, 198, 255, 0.16);
}

.albayt-ab3d *,
.albayt-ab3d *::before,
.albayt-ab3d *::after {
  box-sizing: border-box;
}

.albayt-ab3d-grid-bg {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: -1;
  opacity: 0.45;
  background:
    linear-gradient(rgba(0, 168, 243, 0.13) 1px, transparent 1px) 0 0 / 64px 64px,
    linear-gradient(90deg, rgba(0, 168, 243, 0.13) 1px, transparent 1px) 0 0 / 64px 64px;
  -webkit-mask-image: linear-gradient(180deg, transparent, #000 30%, #000 72%, transparent);
  mask-image: linear-gradient(180deg, transparent, #000 30%, #000 72%, transparent);
}

/* ---------- العنوان العلوي ---------- */
.albayt-ab3d-head {
  position: relative;
  text-align: center;
  max-width: 680px;
  margin: 0 auto clamp(2.5rem, 5vw, 4rem);
}

.albayt-ab3d-h2 {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(2.8rem, 6.2vw, 4.8rem);
  line-height: 1.1;
  color: #eff8ff;
  text-shadow:
    0 1px 0 #7fcfff,
    0 2px 0 #38c6ff,
    0 3px 0 #00a8f3,
    0 4px 0 #0077d4,
    0 5px 0 #0052b4,
    0 6px 0 #003f8c,
    0 7px 0 #002b6b,
    0 8px 0 #001d4a,
    0 16px 20px rgba(0, 0, 0, 0.5),
    0 0 48px rgba(0, 168, 243, 0.38);
}

.albayt-ab3d-bar {
  width: 96px;
  height: 9px;
  margin: 1rem auto 0;
  border-radius: 9px;
  background: linear-gradient(90deg, #38c6ff, #0052b4);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.6),
    0 1px 0 #003f8c,
    0 2px 0 #003f8c,
    0 3px 0 #002b6b,
    0 10px 14px rgba(0, 0, 0, 0.4),
    0 0 22px rgba(0, 168, 243, 0.5);
}

/* ---------- الشبكة الرئيسية (عمودان) ---------- */
.albayt-ab3d-layout {
  position: relative;
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: clamp(2rem, 4.5vw, 4rem);
  align-items: center;
}

/* ---------- عمود النص 3D ---------- */
.albayt-ab3d-copy-card {
  position: relative;
  border-radius: 30px;
  padding: clamp(1.5rem, 3.2vw, 2.5rem);
  background: linear-gradient(155deg, rgba(16, 66, 150, 0.82) 0%, rgba(7, 40, 99, 0.9) 55%, rgba(4, 27, 71, 0.96) 100%);
  border: 1px solid rgba(127, 224, 255, 0.32);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.4),
    0 1px 0 #003f8c,
    0 2px 0 #003f8c,
    0 3px 0 #002b6b,
    0 4px 0 #002b6b,
    0 5px 0 #001d4a,
    0 6px 0 #001d4a,
    0 30px 48px rgba(0, 0, 0, 0.48),
    0 0 46px rgba(0, 168, 243, 0.18);
}

.albayt-ab3d-kicker {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.38rem 0.95rem;
  border-radius: 999px;
  margin-bottom: 1.15rem;
  font-size: 0.9rem;
  font-weight: 700;
  color: var(--ice);
  background: rgba(0, 168, 243, 0.18);
  border: 1px solid rgba(56, 198, 255, 0.35);
}

.albayt-ab3d-paragraphs {
  display: grid;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.albayt-ab3d-paragraphs p {
  margin: 0;
  color: #e6f4ff;
  font-size: clamp(1rem, 1.35vw, 1.1rem);
  line-height: 1.95;
  text-wrap: pretty;
}

.albayt-ab3d-paragraphs strong {
  color: #7fe0ff;
  font-weight: 700;
}

.albayt-ab3d-points {
  list-style: none;
  margin: 0 0 1.85rem;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.albayt-ab3d-points li {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.65rem 0.85rem;
  border-radius: 14px;
  font-size: 0.92rem;
  font-weight: 700;
  color: #eff8ff;
  background: rgba(0, 29, 74, 0.55);
  border: 1px solid rgba(56, 198, 255, 0.24);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
}

.albayt-ab3d-points svg {
  flex: none;
  color: #38c6ff;
}

.albayt-ab3d-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.95rem;
  align-items: center;
}

.albayt-ab3d-btn {
  --face-top: #4cf08c;
  --face-bot: #1fb457;
  --edge: var(--wa-dark);
  --edge-deep: var(--wa-deep);
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.9rem 1.65rem;
  border-radius: 18px;
  text-decoration: none;
  cursor: pointer;
  font: 800 1.08rem/1.2 var(--font-display), var(--font-body), sans-serif;
  color: #ffffff;
  background: linear-gradient(180deg, var(--face-top), var(--face-bot));
  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.25);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.58),
    inset 0 -3px 6px rgba(0, 0, 0, 0.18),
    0 1px 0 var(--edge),
    0 2px 0 var(--edge),
    0 3px 0 var(--edge),
    0 4px 0 var(--edge-deep),
    0 5px 0 var(--edge-deep),
    0 14px 20px rgba(0, 0, 0, 0.4);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s ease, filter 0.2s;
}

.albayt-ab3d-btn::after {
  content: "";
  position: absolute;
  inset: 2px 2px 52% 2px;
  border-radius: 16px 16px 40% 40%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.36), rgba(255, 255, 255, 0));
  pointer-events: none;
}

.albayt-ab3d-btn:hover {
  transform: translateY(-3px);
  filter: brightness(1.06);
}

.albayt-ab3d-btn:active {
  transform: translateY(4px);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.4),
    0 1px 0 var(--edge),
    0 2px 0 var(--edge-deep),
    0 6px 10px rgba(0, 0, 0, 0.45);
}

.albayt-ab3d-btn:focus-visible,
.albayt-ab3d-arrow:focus-visible,
.albayt-ab3d-dot:focus-visible {
  outline: 3px solid var(--sky-light);
  outline-offset: 4px;
}

.albayt-ab3d-btn-call {
  --face-top: #38c6ff;
  --face-bot: #0052b4;
  --edge: #003f8c;
  --edge-deep: #002b6b;
}

/* ---------- عمود السلايدر ثلاثي الأبعاد (مع أسهم < و > مثل الصورة المرجعية) ---------- */
.albayt-ab3d-stage-col {
  position: relative;
  perspective: 1500px;
}

.albayt-ab3d-slider-row {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.albayt-ab3d-arrow {
  position: relative;
  z-index: 25;
  flex: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: 1px solid rgba(127, 224, 255, 0.48);
  display: grid;
  place-items: center;
  cursor: pointer;
  color: #ffffff;
  background: linear-gradient(180deg, #2f8dff, #0052b4);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.55),
    0 3px 0 #003f8c,
    0 5px 0 #002b6b,
    0 14px 20px rgba(0, 0, 0, 0.42);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s;
}

.albayt-ab3d-arrow:hover {
  transform: translateY(-3px) scale(1.05);
  filter: brightness(1.08);
}

.albayt-ab3d-arrow:active {
  transform: translateY(3px) scale(0.97);
}

.albayt-ab3d-card {
  position: relative;
  flex: 1;
  min-width: 0;
  transform-style: preserve-3d;
  will-change: transform;
  transform: rotateY(calc(var(--tx, 0) * 14deg)) rotateX(calc(var(--ty, 0) * -10deg));
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.albayt-ab3d-card-body {
  position: relative;
  border-radius: 32px;
  transform-style: preserve-3d;
  background: linear-gradient(160deg, #1652b5 0%, #082b6e 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.36);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    0 1px 0 #0052b4,
    0 2px 0 #003f8c,
    0 3px 0 #003f8c,
    0 4px 0 #002b6b,
    0 5px 0 #002b6b,
    0 6px 0 #001d4a,
    0 7px 0 #001d4a,
    0 36px 54px rgba(0, 0, 0, 0.52),
    0 0 56px rgba(0, 168, 243, 0.28);
}

.albayt-ab3d-visual {
  position: relative;
  height: clamp(300px, 34vw, 390px);
  transform-style: preserve-3d;
}

.albayt-ab3d-plate {
  position: absolute;
  inset: 10px 10px 0 10px;
  border-radius: 24px 24px 0 0;
  background: radial-gradient(
    72% 62% at 50% 44%,
    rgba(127, 224, 255, 0.56),
    rgba(0, 120, 230, 0.26) 56%,
    rgba(255, 255, 255, 0.04)
  );
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.48),
    inset 0 -28px 38px rgba(0, 29, 74, 0.38);
}

.albayt-ab3d-disc {
  position: absolute;
  bottom: 18px;
  left: 50%;
  width: 66%;
  height: 40px;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(0, 0, 0, 0.55), transparent 70%);
  transform: translateX(-50%) translateZ(10px);
}

.albayt-ab3d-slide-tag {
  position: absolute;
  top: 22px;
  right: 22px;
  z-index: 10;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 700;
  color: #002b6b;
  background: linear-gradient(180deg, #ffffff, #d6ecff);
  box-shadow: 0 3px 0 #8db8e8, 0 10px 16px rgba(0, 0, 0, 0.3);
  transform: translateZ(75px);
}

.albayt-ab3d-fig {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding-top: 22px;
  transform: translateZ(68px);
  transform-style: preserve-3d;
}

.albayt-ab3d-img {
  height: 88%;
  width: auto;
  max-width: 88%;
  object-fit: contain;
  filter: drop-shadow(0 24px 20px rgba(0, 0, 0, 0.45));
  animation: albaytAbIn 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

.albayt-ab3d-emblem {
  position: relative;
  width: 214px;
  height: 214px;
  border-radius: 48px;
  display: grid;
  place-items: center;
  color: #ffffff;
  background: linear-gradient(155deg, var(--acc-top, #38c6ff), var(--acc-bot, #0052b4));
  border: 2px solid rgba(255, 255, 255, 0.55);
  box-shadow:
    inset 0 4px 0 rgba(255, 255, 255, 0.62),
    inset 0 -10px 18px rgba(0, 0, 0, 0.22),
    0 2px 0 var(--acc-edge, #002b6b),
    0 4px 0 var(--acc-edge, #002b6b),
    0 6px 0 var(--acc-edge, #002b6b),
    0 8px 0 var(--acc-edge, #002b6b),
    0 10px 0 #00163a,
    0 32px 42px rgba(0, 0, 0, 0.52),
    0 0 60px rgba(0, 168, 243, 0.52);
  animation:
    albaytAbIn 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    albaytAbFloat 4.8s ease-in-out infinite 0.55s;
}

.albayt-ab3d-emblem::after {
  content: "";
  position: absolute;
  inset: 6px 6px 52% 6px;
  border-radius: 42px 42px 42% 42%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.38), rgba(255, 255, 255, 0));
  pointer-events: none;
}

.albayt-ab3d-emblem svg {
  width: 120px;
  height: 120px;
  filter: drop-shadow(0 8px 10px rgba(0, 22, 58, 0.42));
}

@keyframes albaytAbIn {
  from {
    opacity: 0;
    transform: translateX(38px) rotateY(-24deg) scale(0.92);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes albaytAbFloat {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.albayt-ab3d-caption {
  position: relative;
  padding: 1.45rem 1.5rem 1.65rem;
  text-align: center;
  border-radius: 0 0 32px 32px;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.12), rgba(255, 255, 255, 0.03));
  transform: translateZ(20px);
}

.albayt-ab3d-caption h3 {
  margin: 0 0 0.45rem;
  font: 800 clamp(1.3rem, 2.2vw, 1.65rem)/1.35 var(--font-display), sans-serif;
  color: #ffffff;
  text-shadow: 0 3px 0 rgba(0, 29, 74, 0.72);
}

.albayt-ab3d-caption p {
  margin: 0 auto;
  max-width: 24rem;
  color: var(--ice);
  font-size: 0.98rem;
  line-height: 1.75;
}

.albayt-ab3d-prog {
  position: absolute;
  left: 24px;
  right: 24px;
  bottom: 0;
  height: 4px;
  border-radius: 4px;
  background: linear-gradient(90deg, #38c6ff, #ffffff);
  transform-origin: right center;
  animation: albaytAbProg ${AUTOPLAY_MS}ms linear forwards;
}

@keyframes albaytAbProg {
  from {
    transform: scaleX(0);
  }
  to {
    transform: scaleX(1);
  }
}

/* ---------- مؤشرات السلايدر ---------- */
.albayt-ab3d-dots {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;
  margin-top: 1.1rem;
}

/* The button is a 24px touch target (WCAG 2.5.8); the visible dot is drawn
   by ::before at the same 12px size as before. */
.albayt-ab3d-dot {
  position: relative;
  width: 24px;
  height: 24px;
  border: 0;
  border-radius: 999px;
  background: transparent;
  cursor: pointer;
  padding: 0;
  transition: width 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.albayt-ab3d-dot::before {
  content: "";
  position: absolute;
  inset: 6px;
  border-radius: 999px;
  border: 1px solid rgba(127, 224, 255, 0.45);
  background: rgba(255, 255, 255, 0.22);
  transition: background 0.3s ease, box-shadow 0.3s ease;
}

.albayt-ab3d-dot[data-active="true"] {
  width: 48px;
}

.albayt-ab3d-dot[data-active="true"]::before {
  background: linear-gradient(90deg, #38c6ff, #00a8f3);
  border-color: #ffffff;
  box-shadow: 0 0 14px rgba(0, 168, 243, 0.7);
}

/* ---------- الاستجابة لكل المقاسات ---------- */
@media (max-width: 1024px) {
  .albayt-ab3d-layout {
    grid-template-columns: 1fr;
  }

  .albayt-ab3d-stage-col {
    order: -1;
    max-width: 620px;
    width: 100%;
    margin-inline: auto;
  }
}

@media (max-width: 640px) {
  .albayt-ab3d-points {
    grid-template-columns: 1fr;
  }

  .albayt-ab3d-slider-row {
    gap: 0.45rem;
  }

  .albayt-ab3d-arrow {
    width: 40px;
    height: 40px;
  }

  .albayt-ab3d-visual {
    height: 270px;
  }

  .albayt-ab3d-emblem {
    width: 164px;
    height: 164px;
    border-radius: 36px;
  }

  .albayt-ab3d-emblem::after {
    border-radius: 30px 30px 42% 42%;
  }

  .albayt-ab3d-emblem svg {
    width: 92px;
    height: 92px;
  }

  .albayt-ab3d-actions {
    flex-direction: column;
    align-items: stretch;
  }
}

@media (prefers-reduced-motion: reduce) {
  .albayt-ab3d * {
    animation: none !important;
    transition: none !important;
  }
}
`;

export default function AboutSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);
  const visible = useInView(cardRef);

  const slide = SLIDES[active];
  const SlideIcon = slide.Icon;
  const showImage = Boolean(slide.img) && !failed[slide.id];

  useEffect(() => {
    if (paused || !visible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => setActive((prev) => (prev + 1) % SLIDES.length),
      AUTOPLAY_MS
    );
    return () => window.clearTimeout(timer);
  }, [active, paused, visible]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const goNext = () => setActive((prev) => (prev + 1) % SLIDES.length);
  const goPrev = () =>
    setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);

  const onTilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || rafRef.current) return;
    const { clientX, clientY } = e;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = cardRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--tx", String((clientX - r.left) / r.width - 0.5));
      el.style.setProperty("--ty", String((clientY - r.top) / r.height - 0.5));
    });
  };

  const onTiltEnd = () => {
    cardRef.current?.style.setProperty("--tx", "0");
    cardRef.current?.style.setProperty("--ty", "0");
  };

  const accentStyle = {
    "--acc-top": slide.accentTop,
    "--acc-bot": slide.accentBot,
    "--acc-edge": slide.accentEdge,
  } as CSSProperties;

  return (
    <section
      id="about"
      className={`albayt-ab3d ${display.variable} ${body.variable}`}
      dir="rtl"
      lang="ar"
      aria-labelledby="about-3d-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: ABOUT_STYLES }} />
      <div className="albayt-ab3d-grid-bg" aria-hidden="true" />

      <header className="albayt-ab3d-head">
        <h2 id="about-3d-heading" className="albayt-ab3d-h2">
          من نحن
        </h2>
        <div className="albayt-ab3d-bar" aria-hidden="true" />
      </header>

      <div className="albayt-ab3d-layout">
        {/* العمود الأيمن: نص التعريف بشركة لغة البيت */}
        <div className="albayt-ab3d-copy-card">
          <span className="albayt-ab3d-kicker">
            <Cpu size={18} weight="duotone" aria-hidden="true" />
            <span>شركة لغة البيت للخدمات العامة والمقاولات بالرياض</span>
          </span>

          <div className="albayt-ab3d-paragraphs">
            <p>
              نحن من أفضل شركات الخدمات العامة بالرياض والمملكة العربية
              السعودية، نمتلك فريق عمل مكوناً من فنيين مدربين ومتخصصين أصحاب
              خبرة كبيرة في المجال، وننفذ كافة الأعمال حسب الاتفاق بأفضل سعر
              منافس داخل مدينة الرياض ولن نتقاضى أي أموال إضافية.
            </p>
            <p>
              شركة <strong>لغة البيت</strong> ليست متخصصة في كشف تسربات المياه
              فقط، بل تشمل أيضاً <strong>المقاولات العامة والإنشاءات</strong>،
              ونتواجد بالرياض وجميع أنحاء المملكة لتقديم خدمات متنوعة منها كشف
              تسربات المياه وحل مشكلة ارتفاع فاتورة المياه، وكشف خطوط الحريق،
              وكشف تسربات المسابح، وكشف وتمديد الغاز المركزي بأفضل الفنيين
              المدربين على أعلى مستوى.
            </p>
            <p>
              نوفر أحدث الأجهزة الإلكترونية العالمية لتحديد مكان التسريب بدقة
              عالية <strong>وبدون تكسير</strong>؛ وداعاً للخسائر التي تتكبدها في
              صيانة المنزل بسبب الرطوبة والتسربات المخفية، وأطل العمر الافتراضي
              لمنزلك للأجيال القادمة.
            </p>
          </div>

          <ul className="albayt-ab3d-points">
            {HIGHLIGHTS.map((item) => (
              <li key={item}>
                <CheckCircle size={20} weight="duotone" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="albayt-ab3d-actions">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              title="تواصل معنا عبر واتساب - لغة البيت"
              className="albayt-ab3d-btn"
            >
              <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
              <span>تواصل معنا عبر واتساب</span>
            </a>

            <a
              href={`tel:${PHONE_E164}`}
              title={`اتصال مباشر على ${PHONE_DISPLAY}`}
              className="albayt-ab3d-btn albayt-ab3d-btn-call"
            >
              <PhoneCall size={22} weight="duotone" aria-hidden="true" />
              <span dir="ltr">{PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>

        {/* العمود الأيسر: سلايدر 3D تفاعلي بأسهم التنقل */}
        <div
          className="albayt-ab3d-stage-col"
          onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
          onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <div className="albayt-ab3d-slider-row">
            <button
              type="button"
              onClick={goPrev}
              aria-label="الشريحة السابقة"
              className="albayt-ab3d-arrow"
            >
              <CaretRight size={24} weight="bold" aria-hidden="true" />
            </button>

            <div
              ref={cardRef}
              className="albayt-ab3d-card"
              onPointerMove={onTilt}
              onPointerLeave={onTiltEnd}
            >
              <div className="albayt-ab3d-card-body">
                <div className="albayt-ab3d-visual">
                  <div className="albayt-ab3d-plate" aria-hidden="true" />
                  <div className="albayt-ab3d-disc" aria-hidden="true" />
                  <span className="albayt-ab3d-slide-tag">{slide.badge}</span>

                  <div className="albayt-ab3d-fig" key={slide.id}>
                    {showImage ? (
                      <Image
                        className="albayt-ab3d-img"
                        src={slide.img}
                        alt={`${slide.title} | لغة البيت`}
                        title={`${slide.title} | لغة البيت`}
                        width={520}
                        height={520}
                        onError={() =>
                          setFailed((prev) => ({ ...prev, [slide.id]: true }))
                        }
                      />
                    ) : (
                      <div
                        className="albayt-ab3d-emblem"
                        style={accentStyle}
                        role="img"
                        aria-label={slide.title}
                      >
                        <SlideIcon weight="duotone" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="albayt-ab3d-caption" aria-live="polite">
                  <div key={slide.id}>
                    <h3>{slide.title}</h3>
                    <p>{slide.subtitle}</p>
                  </div>
                  {!paused && (
                    <i
                      key={`prog-${active}`}
                      className="albayt-ab3d-prog"
                      aria-hidden="true"
                    />
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="الشريحة التالية"
              className="albayt-ab3d-arrow"
            >
              <CaretLeft size={24} weight="bold" aria-hidden="true" />
            </button>
          </div>

          <div className="albayt-ab3d-dots" role="tablist" aria-label="مميزات شركة لغة البيت">
            {SLIDES.map((s, index) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={active === index}
                aria-label={s.title}
                data-active={active === index}
                onClick={() => setActive(index)}
                className="albayt-ab3d-dot"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}