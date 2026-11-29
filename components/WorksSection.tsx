"use client";

import { useEffect, useRef, useState } from "react";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import {
  CaretLeft,
  CaretRight,
  FilmSlate,
  Play,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";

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

/* ---------- إعدادات سهلة التعديل ---------- */
// لو الفيديوهات داخل public مباشرة اتركه فارغاً ""، ولو داخل public/works اجعله "/works"
const VIDEO_BASE = "";
const WA_NUMBER = "966551184634";

type WorkVideo = {
  id: string;
  file: string;
  title: string;
  category: string;
  desc: string;
};

const WORKS: WorkVideo[] = [
  {
    id: "work-a",
    file: "a.mp4",
    title: "كشف تسربات المياه إلكترونياً",
    category: "كشف تسربات المياه",
    desc: "فحص دقيق بأحدث الأجهزة الإلكترونية وتحديد موقع التسرب بدون تكسير.",
  },
  {
    id: "work-b",
    file: "b.mp4",
    title: "فحص وكشف تسريب المسابح",
    category: "كشف تسريب المسابح",
    desc: "معاينة شاملة لهيكل وتمديدات المسبح مع الإصلاح الفوري والضمان.",
  },
  {
    id: "work-c",
    file: "c.mp4",
    title: "فحص تمديدات خطوط الحريق",
    category: "خطوط الحريق",
    desc: "اختبار كامل لضغط وسلامة شبكات الإطفاء بأجهزة قياس معتمدة.",
  },
  {
    id: "work-d",
    file: "d.mp4",
    title: "تنفيذ وتمديد الغاز المركزي",
    category: "تمديد غاز مركزي",
    desc: "تنفيذ متقن لتمديدات الغاز المركزي وفق أعلى معايير الأمان.",
  },
  {
    id: "work-e",
    file: "e.mp4",
    title: "تطبيق العوازل المائية للأسطح",
    category: "عوازل مائية",
    desc: "حماية كاملة للأسطح والخزانات من تسرب مياه الأمطار والرطوبة.",
  },
  {
    id: "work-f",
    file: "f.mp4",
    title: "غسيل وتعقيم خزانات المياه",
    category: "غسيل خزانات",
    desc: "تنظيف شامل وتعقيم آمن للخزانات وفق خطوات مدروسة بعيداً عن التلوث.",
  },
  {
    id: "work-g",
    file: "g.mp4",
    title: "تسليك المجاري بالضغط العالي",
    category: "تسليك مجاري",
    desc: "تسليك فوري وتنظيف شامل للشبكة بأحدث معدات الضغط.",
  },
];

const videoSrc = (file: string) => `${VIDEO_BASE}/${file}`;

const buildWorkWhatsApp = (work: WorkVideo) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `السلام عليكم، شاهدت فيديو "${work.title}" في قسم أعمالكم وأرغب في طلب نفس الخدمة بالرياض.`
  )}`;

const WORKS_STYLES = `
.albayt-wrk3d {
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
  padding: clamp(4rem, 8vw, 7rem) 0 clamp(4.5rem, 8vw, 7.5rem);
  background:
    radial-gradient(52% 45% at 50% 45%, rgba(0, 168, 243, 0.25), transparent 70%),
    radial-gradient(40% 40% at 12% 85%, rgba(0, 82, 180, 0.44), transparent 70%),
    linear-gradient(180deg, #001233 0%, #001d4a 52%, #002b6b 100%);
  border-top: 1px solid rgba(56, 198, 255, 0.16);
}

.albayt-wrk3d *,
.albayt-wrk3d *::before,
.albayt-wrk3d *::after {
  box-sizing: border-box;
}

.albayt-wrk3d-floor {
  position: absolute;
  inset: auto -20% -14% -20%;
  height: 52%;
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(rgba(0, 168, 243, 0.24) 1px, transparent 1px) 0 0 / 64px 64px,
    linear-gradient(90deg, rgba(0, 168, 243, 0.24) 1px, transparent 1px) 0 0 / 64px 64px;
  transform: perspective(900px) rotateX(68deg);
  transform-origin: 50% 100%;
  mask-image: linear-gradient(to top, #000 14%, transparent 88%);
  -webkit-mask-image: linear-gradient(to top, #000 14%, transparent 88%);
}

/* ---------- العنوان العلوي ---------- */
.albayt-wrk3d-head {
  position: relative;
  z-index: 10;
  text-align: center;
  max-width: 720px;
  margin: 0 auto clamp(2.25rem, 4.5vw, 3.5rem);
  padding: 0 1.25rem;
}

.albayt-wrk3d-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.42rem 1rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--ice);
  border: 1px solid rgba(56, 198, 255, 0.34);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 8px 18px rgba(0, 0, 0, 0.28);
}

.albayt-wrk3d-h2 {
  margin: 0.9rem 0 0.5rem;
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

.albayt-wrk3d-bar {
  width: 96px;
  height: 9px;
  margin: 0.9rem auto 1.25rem;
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

.albayt-wrk3d-lead {
  margin: 0;
  color: var(--ice);
  font-size: clamp(1rem, 1.5vw, 1.15rem);
  line-height: 1.9;
}

/* ---------- شريط الأخبار ثلاثي الأبعاد ---------- */
.albayt-wrk3d-viewport {
  position: relative;
  width: 100%;
  overflow: hidden;
  direction: ltr;
  padding: 2rem 0 2.75rem;
  perspective: 1400px;
  -webkit-mask-image: linear-gradient(
    90deg,
    transparent 0%,
    #000 7%,
    #000 93%,
    transparent 100%
  );
  mask-image: linear-gradient(
    90deg,
    transparent 0%,
    #000 7%,
    #000 93%,
    transparent 100%
  );
}

.albayt-wrk3d-track {
  display: flex;
  width: max-content;
  will-change: transform;
  animation: albaytWrkTicker 42s linear infinite;
}

.albayt-wrk3d-viewport:hover .albayt-wrk3d-track,
.albayt-wrk3d-viewport:focus-within .albayt-wrk3d-track,
.albayt-wrk3d-track[data-paused="true"] {
  animation-play-state: paused;
}

@keyframes albaytWrkTicker {
  from {
    transform: translate3d(-50%, 0, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

.albayt-wrk3d-group {
  display: flex;
  flex: none;
  gap: 1.6rem;
  padding-right: 1.6rem;
}

/* ---------- كارت الفيديو 3D ---------- */
.albayt-wrk3d-card {
  position: relative;
  flex: none;
  width: 340px;
  direction: rtl;
  text-align: right;
  padding: 10px;
  border-radius: 26px;
  cursor: pointer;
  color: #ffffff;
  border: 1px solid rgba(127, 224, 255, 0.36);
  background: linear-gradient(155deg, #134ca6 0%, #072863 54%, #041b47 100%);
  transform-style: preserve-3d;
  transform: rotateY(-6deg) rotateX(4deg);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    0 1px 0 #0052b4,
    0 2px 0 #003f8c,
    0 3px 0 #003f8c,
    0 4px 0 #002b6b,
    0 5px 0 #002b6b,
    0 6px 0 #001d4a,
    0 22px 32px rgba(0, 0, 0, 0.48),
    0 0 28px rgba(0, 168, 243, 0.16);
  transition:
    transform 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    border-color 0.3s ease;
}

.albayt-wrk3d-card:hover {
  transform: translateY(-10px) rotateY(0deg) rotateX(0deg) scale(1.03);
  border-color: rgba(56, 198, 255, 0.92);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.65),
    0 1px 0 #0052b4,
    0 2px 0 #003f8c,
    0 3px 0 #003f8c,
    0 4px 0 #002b6b,
    0 5px 0 #002b6b,
    0 6px 0 #001d4a,
    0 34px 48px rgba(0, 0, 0, 0.58),
    0 0 46px rgba(0, 168, 243, 0.55);
}

.albayt-wrk3d-card:active {
  transform: translateY(-4px) scale(0.99);
}

.albayt-wrk3d-card:focus-visible {
  outline: 3px solid var(--sky-light);
  outline-offset: 4px;
}

/* إطار الفيديو النقي بدون أي نص فوق الفيديو */
.albayt-wrk3d-screen {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  overflow: hidden;
  background: #001233;
  border: 1px solid rgba(127, 224, 255, 0.28);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
}

.albayt-wrk3d-video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: #001233;
}

.albayt-wrk3d-fallback {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  width: 100%;
  height: 100%;
  padding: 1rem;
  text-align: center;
  color: var(--ice);
  background: #00163a;
  font-size: 0.85rem;
}

/* شريط المعلومات وزر التشغيل أسفل الفيديو */
.albayt-wrk3d-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.9rem 0.55rem 0.45rem;
}

.albayt-wrk3d-text {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
}

.albayt-wrk3d-cat {
  width: fit-content;
  padding: 0.14rem 0.65rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  color: #7fe0ff;
  background: rgba(0, 168, 243, 0.18);
  border: 1px solid rgba(56, 198, 255, 0.28);
}

.albayt-wrk3d-title {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.04rem;
  line-height: 1.35;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.albayt-wrk3d-play-pill {
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  color: #ffffff;
  background: linear-gradient(180deg, #38c6ff, #0052b4);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.6),
    0 3px 0 #002b6b,
    0 10px 16px rgba(0, 0, 0, 0.36);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), filter 0.25s ease;
}

.albayt-wrk3d-card:hover .albayt-wrk3d-play-pill {
  transform: scale(1.08);
  filter: brightness(1.08);
}

.albayt-wrk3d-hint {
  position: relative;
  z-index: 10;
  text-align: center;
  margin: 0.25rem 0 0;
  padding: 0 1.25rem;
  font-size: 0.9rem;
  color: rgba(214, 236, 255, 0.78);
}

/* ---------- نافذة الفيديو المستقلة ثلاثية الأبعاد (Lightbox Modal) ---------- */
.albayt-wrk3d-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(1rem, 3vw, 2rem);
  direction: rtl;
  background: rgba(0, 14, 42, 0.88);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  perspective: 1600px;
  animation: albaytWrkFadeIn 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes albaytWrkFadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.albayt-wrk3d-modal {
  position: relative;
  width: 100%;
  max-width: 960px;
  border-radius: 30px;
  padding: 12px;
  background: linear-gradient(150deg, #38c6ff 0%, #0052b4 45%, #002b6b 100%);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.55),
    0 2px 0 #003f8c,
    0 4px 0 #002b6b,
    0 6px 0 #002b6b,
    0 8px 0 #001d4a,
    0 40px 70px rgba(0, 0, 0, 0.7),
    0 0 70px rgba(0, 168, 243, 0.42);
  animation: albaytWrkModalPop 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

@keyframes albaytWrkModalPop {
  from {
    opacity: 0;
    transform: translateY(28px) rotateX(10deg) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) rotateX(0deg) scale(1);
  }
}

.albayt-wrk3d-modal-inner {
  border-radius: 20px;
  overflow: hidden;
  background: #00163a;
  border: 1px solid rgba(127, 224, 255, 0.3);
}

.albayt-wrk3d-modal-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: linear-gradient(180deg, #06255f 0%, #001d4a 100%);
  border-bottom: 1px solid rgba(56, 198, 255, 0.22);
}

.albayt-wrk3d-modal-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
}

.albayt-wrk3d-modal-count {
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  color: #001d4a;
  background: #7fe0ff;
}

.albayt-wrk3d-modal-heading h3 {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.1rem, 2.2vw, 1.45rem);
  color: #ffffff;
}

.albayt-wrk3d-close {
  flex: none;
  width: 42px;
  height: 42px;
  border-radius: 14px;
  border: 1px solid rgba(127, 224, 255, 0.42);
  display: grid;
  place-items: center;
  cursor: pointer;
  color: #ffffff;
  background: linear-gradient(180deg, #0a4cc4, #002b6b);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4), 0 3px 0 #00163a;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s;
}

.albayt-wrk3d-close:hover {
  transform: translateY(-2px);
  filter: brightness(1.12);
}

.albayt-wrk3d-close:active {
  transform: translateY(2px);
}

.albayt-wrk3d-close:focus-visible,
.albayt-wrk3d-nav-btn:focus-visible,
.albayt-wrk3d-wa-btn:focus-visible {
  outline: 3px solid var(--sky-light);
  outline-offset: 3px;
}

.albayt-wrk3d-modal-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  max-height: 62vh;
  background: #000c24;
}

.albayt-wrk3d-modal-video {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #000c24;
}

.albayt-wrk3d-modal-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: linear-gradient(180deg, #001d4a 0%, #001233 100%);
  border-top: 1px solid rgba(56, 198, 255, 0.22);
}

.albayt-wrk3d-modal-desc {
  margin: 0;
  color: var(--ice);
  font-size: 0.96rem;
  line-height: 1.7;
  max-width: 34rem;
}

.albayt-wrk3d-modal-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem;
}

.albayt-wrk3d-nav-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  padding: 0.65rem 1rem;
  border-radius: 14px;
  border: 1px solid rgba(127, 224, 255, 0.38);
  cursor: pointer;
  color: #ffffff;
  font: 700 0.92rem/1 var(--font-body), sans-serif;
  background: linear-gradient(180deg, #1b5ec9, #003f8c);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4), 0 3px 0 #002052;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s;
}

.albayt-wrk3d-nav-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.08);
}

.albayt-wrk3d-nav-btn:active {
  transform: translateY(2px);
}

.albayt-wrk3d-wa-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.7rem 1.25rem;
  border-radius: 14px;
  text-decoration: none;
  color: #ffffff;
  font: 800 0.96rem/1 var(--font-display), var(--font-body), sans-serif;
  background: linear-gradient(180deg, #4cf08c, #1fb457);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.5),
    0 3px 0 var(--wa-dark),
    0 5px 0 var(--wa-deep),
    0 12px 18px rgba(0, 0, 0, 0.35);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s;
}

.albayt-wrk3d-wa-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.06);
}

.albayt-wrk3d-wa-btn:active {
  transform: translateY(3px);
}

/* ---------- الاستجابة لكل المقاسات ---------- */
@media (max-width: 640px) {
  .albayt-wrk3d-viewport {
    -webkit-mask-image: linear-gradient(
      90deg,
      transparent 0%,
      #000 3%,
      #000 97%,
      transparent 100%
    );
    mask-image: linear-gradient(
      90deg,
      transparent 0%,
      #000 3%,
      #000 97%,
      transparent 100%
    );
  }

  .albayt-wrk3d-card {
    width: 280px;
    transform: rotateY(-3deg) rotateX(2deg);
  }

  .albayt-wrk3d-group {
    gap: 1rem;
    padding-right: 1rem;
  }

  .albayt-wrk3d-modal {
    border-radius: 22px;
    padding: 8px;
  }

  .albayt-wrk3d-modal-inner {
    border-radius: 14px;
  }

  .albayt-wrk3d-modal-controls {
    width: 100%;
    justify-content: space-between;
  }

  .albayt-wrk3d-wa-btn {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .albayt-wrk3d-track {
    animation: none;
  }

  .albayt-wrk3d-viewport {
    overflow-x: auto;
    -webkit-mask-image: none;
    mask-image: none;
  }

  .albayt-wrk3d-card,
  .albayt-wrk3d-modal,
  .albayt-wrk3d-overlay {
    animation: none;
    transition: none;
    transform: none;
  }
}
`;

export default function WorksSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failedFiles, setFailedFiles] = useState<Record<string, boolean>>({});
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const activeWork = selectedIndex !== null ? WORKS[selectedIndex] : null;
  const isModalOpen = activeWork !== null;

  const openModal = (index: number) => {
    setSelectedIndex(index);
  };

  const closeModal = () => {
    setSelectedIndex(null);
  };

  const goNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % WORKS.length
    );
  };

  const goPrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + WORKS.length) % WORKS.length
    );
  };

  useEffect(() => {
    if (!isModalOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev + 1) % WORKS.length
        );
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? 0 : (prev - 1 + WORKS.length) % WORKS.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const renderCardsGroup = (groupKey: string, isDuplicate: boolean) => (
    <div
      key={groupKey}
      className="albayt-wrk3d-group"
      aria-hidden={isDuplicate ? "true" : undefined}
    >
      {WORKS.map((work, index) => {
        const src = videoSrc(work.file);
        const hasError = Boolean(failedFiles[work.file]);

        return (
          <button
            key={`${groupKey}-${work.id}`}
            type="button"
            tabIndex={isDuplicate ? -1 : 0}
            onClick={() => openModal(index)}
            aria-label={`تشغيل فيديو ${work.title}`}
            className="albayt-wrk3d-card"
          >
            <div className="albayt-wrk3d-screen">
              {hasError ? (
                <div className="albayt-wrk3d-fallback">
                  <FilmSlate size={34} weight="duotone" aria-hidden="true" />
                  <span>تعذّر تحميل {work.file}</span>
                </div>
              ) : (
                <video
                  className="albayt-wrk3d-video"
                  src={src}
                  autoPlay={!isModalOpen}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  onError={() =>
                    setFailedFiles((prev) => ({ ...prev, [work.file]: true }))
                  }
                />
              )}
            </div>

            <div className="albayt-wrk3d-meta">
              <div className="albayt-wrk3d-text">
                <span className="albayt-wrk3d-cat">{work.category}</span>
                <h3 className="albayt-wrk3d-title">{work.title}</h3>
              </div>

              <span className="albayt-wrk3d-play-pill" aria-hidden="true">
                <Play size={20} weight="fill" />
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );

  return (
    <section
      id="works"
      className={`albayt-wrk3d ${display.variable} ${body.variable}`}
      dir="rtl"
      lang="ar"
      aria-labelledby="works-3d-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: WORKS_STYLES }} />
      <div className="albayt-wrk3d-floor" aria-hidden="true" />

      <header className="albayt-wrk3d-head">
        <span className="albayt-wrk3d-badge">
          <FilmSlate size={18} weight="duotone" aria-hidden="true" />
          <span>توثيق حي من مواقع التنفيذ بالرياض</span>
        </span>
        <h2 id="works-3d-heading" className="albayt-wrk3d-h2">
          أعمالنا
        </h2>
        <div className="albayt-wrk3d-bar" aria-hidden="true" />
        <p className="albayt-wrk3d-lead">
          شاهد نماذج حقيقية من أعمال فريق لغة البيت في كشف التسربات بدون تكسير،
          العوازل، وتمديدات الغاز وخطوط الحريق.
        </p>
      </header>

      {/* شريط الفيديوهات المتحرك */}
      <div
        className="albayt-wrk3d-viewport"
        aria-label="شريط فيديوهات أعمال لغة البيت"
      >
        <div
          className="albayt-wrk3d-track"
          data-paused={isModalOpen ? "true" : "false"}
        >
          {renderCardsGroup("primary", false)}
          {renderCardsGroup("duplicate", true)}
        </div>
      </div>

      <p className="albayt-wrk3d-hint">
        مرّر الماوس على أي فيديو لإيقاف الشريط · اضغط على الفيديو لفتحه ومشاهدته بالصوت الكامل
      </p>

      {/* نافذة العرض المستقلة 3D */}
      {activeWork && selectedIndex !== null && (
        <div
          className="albayt-wrk3d-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="works-modal-title"
          onClick={closeModal}
        >
          <div
            className="albayt-wrk3d-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="albayt-wrk3d-modal-inner">
              <div className="albayt-wrk3d-modal-top">
                <div className="albayt-wrk3d-modal-heading">
                  <span className="albayt-wrk3d-modal-count" dir="ltr">
                    {selectedIndex + 1} / {WORKS.length}
                  </span>
                  <h3 id="works-modal-title">{activeWork.title}</h3>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeModal}
                  aria-label="إغلاق نافذة الفيديو"
                  className="albayt-wrk3d-close"
                >
                  <X size={20} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <div className="albayt-wrk3d-modal-stage">
                {failedFiles[activeWork.file] ? (
                  <div className="albayt-wrk3d-fallback">
                    <FilmSlate size={48} weight="duotone" aria-hidden="true" />
                    <span>
                      تعذّر تشغيل الملف {videoSrc(activeWork.file)} حالياً. تأكد من وجوده داخل مجلد public.
                    </span>
                  </div>
                ) : (
                  <video
                    key={activeWork.file}
                    className="albayt-wrk3d-modal-video"
                    src={videoSrc(activeWork.file)}
                    autoPlay
                    controls
                    playsInline
                    onError={() =>
                      setFailedFiles((prev) => ({
                        ...prev,
                        [activeWork.file]: true,
                      }))
                    }
                  />
                )}
              </div>

              <div className="albayt-wrk3d-modal-bottom">
                <p className="albayt-wrk3d-modal-desc">{activeWork.desc}</p>

                <div className="albayt-wrk3d-modal-controls">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="albayt-wrk3d-nav-btn"
                    aria-label="الفيديو السابق"
                  >
                    <CaretRight size={18} weight="bold" aria-hidden="true" />
                    <span>السابق</span>
                  </button>

                  <button
                    type="button"
                    onClick={goNext}
                    className="albayt-wrk3d-nav-btn"
                    aria-label="الفيديو التالي"
                  >
                    <span>التالي</span>
                    <CaretLeft size={18} weight="bold" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWorkWhatsApp(activeWork)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="albayt-wrk3d-wa-btn"
                  >
                    <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                    <span>اطلب نفس الخدمة</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}