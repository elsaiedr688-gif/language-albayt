"use client";

import { useRef, type CSSProperties, type PointerEvent } from "react";
import Link from "next/link";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import {
  Bug,
  Drop,
  Flame,
  House,
  ShieldCheck,
  Shower,
  Sparkle,
  Tree,
  Truck,
  Waves,
  Wrench,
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

const services = [
  {
    t: "كشف تسريب المسابح",
    d: "أجهزة إلكترونية وبدون تكسير",
    Icon: Waves,
    slug: "كشف-تسريب-المسابح",
  },
  {
    t: "كشف تسربات المياه",
    d: "إصلاح فوري مع الضمان",
    Icon: Drop,
    slug: "كشف-تسربات-المياه",
  },
  {
    t: "كشف خطوط الحريق",
    d: "فحص كامل للتمديدات",
    Icon: Flame,
    slug: "كشف-خطوط-الحريق",
  },
  {
    t: "تمديد غاز مركزي",
    d: "أسعار مميزة وتنفيذ متقن",
    Icon: Wrench,
    slug: "شركه-تمديد-غاز-مركزي",
  },
  {
    t: "عوازل مائية",
    d: "حماية كاملة من الرطوبة والأمطار",
    Icon: ShieldCheck,
    slug: "شركة-عوازل-مائيه",
  },
  {
    t: "مكافحة الحشرات",
    d: "مبيدات مصرح بها مع الضمان",
    Icon: Bug,
    slug: "شركه-مكافحه-الحشرات",
  },
  {
    t: "غسيل خزانات",
    d: "تنظيف وتعقيم كامل وآمن",
    Icon: Sparkle,
    slug: "غسيل-خزانات-مع-التعقيم",
  },
  {
    t: "تسليك مجاري",
    d: "بالضغط مع التنظيف الشامل",
    Icon: Shower,
    slug: "شركه-تسليك-مجاري",
  },
  {
    t: "نقل أثاث مع التخزين",
    d: "مستودعات مستقلة لكل عميل",
    Icon: Truck,
    slug: "نقل-اثاث-مع-التخزين",
  },
  {
    t: "تنسيق حدائق",
    d: "جميع المساحات والصيانة",
    Icon: Tree,
    slug: "تنسيق-حدائق",
  },
  {
    t: "تركيب جبس",
    d: "ديكورات جبس بورد حديثة",
    Icon: House,
    slug: "تركيب-جبس",
  },
];

const SERVICES_STYLES = `
.albayt-svc3d-wrap {
  --navy-900: #001d4a;
  --navy-700: #002b6b;
  --royal: #0052b4;
  --sky: #00a8f3;
  --sky-light: #38c6ff;
  --ice: #d6ecff;

  --card-w: 152px;
  --card-h: 188px;
  --radius-ring: 310px;
  --stage-scale: 1;

  font-family: var(--font-body), system-ui, sans-serif;
  background: var(--navy-900);
  color: #ffffff;
  overflow-x: clip;
  position: relative;
}

.albayt-svc3d-wrap *,
.albayt-svc3d-wrap *::before,
.albayt-svc3d-wrap *::after {
  box-sizing: border-box;
}

.albayt-svc3d-section {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: clamp(4rem, 7vw, 6rem) clamp(1rem, 5vw, 4rem) clamp(4.5rem, 8vw, 6.5rem);
  background:
    radial-gradient(50% 45% at 50% 58%, rgba(0, 168, 243, 0.28), transparent 70%),
    linear-gradient(180deg, #001233 0%, #001d4a 52%, #002b6b 100%);
  border-top: 1px solid rgba(56, 198, 255, 0.16);
}

.albayt-svc3d-floor {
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
  mask-image: linear-gradient(to top, #000 12%, transparent 88%);
  -webkit-mask-image: linear-gradient(to top, #000 12%, transparent 88%);
}

.albayt-svc3d-header {
  position: relative;
  z-index: 20;
  max-width: 680px;
  margin-inline: auto;
  text-align: center;
  margin-bottom: clamp(1.5rem, 3vw, 2.5rem);
}

.albayt-svc3d-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--ice);
  border: 1px solid rgba(56, 198, 255, 0.3);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 8px 18px rgba(0, 0, 0, 0.25);
}

.albayt-svc3d-heading {
  margin: 0.9rem 0 0.5rem;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(2.25rem, 4.2vw, 3.4rem);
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

.albayt-svc3d-sub {
  margin: 0;
  color: var(--ice);
  font-size: 1.02rem;
  line-height: 1.8;
}

/* ---------- المسرح ثلاثي الأبعاد (توسيط هندسي مضمون على كل المقاسات) ---------- */
.albayt-svc3d-stage-wrap {
  position: relative;
  z-index: 10;
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  height: 520px;
  direction: ltr;
  perspective: 1450px;
  perspective-origin: 50% 50%;
  touch-action: pan-y;
}

.albayt-svc3d-stage-scaler {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 780px;
  height: 460px;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
  transform-origin: center center;
  transform: translate(-50%, -50%) scale(var(--stage-scale));
}

.albayt-svc3d-stage {
  position: relative;
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  transform-style: preserve-3d;
  transform: rotateX(calc(-11deg + var(--my, 0) * -5deg))
    rotateY(calc(var(--mx, 0) * 10deg));
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.albayt-svc3d-ring {
  position: relative;
  width: var(--card-w);
  height: var(--card-h);
  transform-style: preserve-3d;
  animation: albaytSvcSpin 46s linear infinite;
}

.albayt-svc3d-stage-wrap:hover .albayt-svc3d-ring {
  animation-play-state: paused;
}

@keyframes albaytSvcSpin {
  from {
    transform: rotateY(0deg);
  }
  to {
    transform: rotateY(-360deg);
  }
}

.albayt-svc3d-card {
  position: absolute;
  inset: 0;
  text-decoration: none;
  color: #ffffff;
  border-radius: 22px;
  transform-style: preserve-3d;
  transform: rotateY(calc(var(--i) * (360deg / var(--n)))) translateZ(var(--radius-ring));
}

.albayt-svc3d-card:focus-visible {
  outline: 3px solid var(--sky-light);
  outline-offset: 4px;
}

.albayt-svc3d-card-front,
.albayt-svc3d-card-back {
  position: absolute;
  inset: 0;
  direction: rtl;
  text-align: right;
  border-radius: 22px;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}

.albayt-svc3d-card-front {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.05rem 0.95rem;
  background: linear-gradient(155deg, #104296 0%, #072863 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.42);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    inset 0 -8px 16px rgba(0, 0, 0, 0.25),
    0 18px 26px rgba(0, 0, 0, 0.42);
  transition: border-color 0.25s ease, box-shadow 0.25s ease, background 0.25s ease;
}

.albayt-svc3d-card:hover .albayt-svc3d-card-front {
  background: linear-gradient(155deg, #1659c2 0%, #0a3a8c 55%, #06255f 100%);
  border-color: rgba(56, 198, 255, 0.9);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.65),
    0 0 32px rgba(0, 168, 243, 0.7),
    0 18px 26px rgba(0, 0, 0, 0.45);
}

.albayt-svc3d-card-back {
  transform: rotateY(180deg);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: linear-gradient(155deg, #062254 0%, #021333 100%);
  border: 1px solid rgba(56, 198, 255, 0.22);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.15);
  color: rgba(214, 236, 255, 0.55);
  font-size: 0.82rem;
  font-weight: 700;
}

.albayt-svc3d-card-back-emblem {
  width: 50px;
  height: 50px;
  border-radius: 14px;
  display: grid;
  place-items: center;
  color: rgba(56, 198, 255, 0.65);
  background: rgba(0, 82, 180, 0.25);
  border: 1px solid rgba(56, 198, 255, 0.22);
}

.albayt-svc3d-ico {
  width: 54px;
  height: 54px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  color: #ffffff;
  background: linear-gradient(180deg, #38c6ff, #0052b4);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.65),
    0 4px 0 #002b6b,
    0 10px 14px rgba(0, 0, 0, 0.35);
}

.albayt-svc3d-card-text {
  display: flex;
  flex-direction: column;
  gap: 0.28rem;
}

.albayt-svc3d-card-front b {
  font: 800 1.04rem/1.3 var(--font-display), sans-serif;
  color: #ffffff;
  text-shadow: 0 2px 0 rgba(0, 29, 74, 0.75);
}

.albayt-svc3d-card-front small {
  font-size: 0.78rem;
  color: var(--ice);
  line-height: 1.45;
}

.albayt-svc3d-core {
  position: absolute;
  width: 158px;
  height: 158px;
  transform-style: preserve-3d;
  animation: albaytSvcFloatCore 5s ease-in-out infinite;
  pointer-events: none;
}

.albayt-svc3d-core svg {
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 22px 18px rgba(0, 0, 0, 0.5))
    drop-shadow(0 0 28px rgba(0, 168, 243, 0.65));
}

@keyframes albaytSvcFloatCore {
  0%,
  100% {
    transform: translateY(0px) rotateY(0deg);
  }
  50% {
    transform: translateY(-14px) rotateY(10deg);
  }
}

.albayt-svc3d-glow {
  position: absolute;
  width: 500px;
  height: 500px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 168, 243, 0.36), transparent 66%);
  transform: translateZ(-360px);
  pointer-events: none;
}

.albayt-svc3d-shadow-disc {
  position: absolute;
  width: 540px;
  height: 160px;
  border-radius: 50%;
  background: radial-gradient(ellipse, rgba(0, 0, 0, 0.58), transparent 70%);
  transform: translateY(175px) rotateX(82deg);
  pointer-events: none;
}

.albayt-svc3d-hint {
  position: relative;
  z-index: 20;
  text-align: center;
  margin: 1.25rem auto 0;
  max-width: 520px;
  font-size: 0.9rem;
  line-height: 1.7;
  color: rgba(214, 236, 255, 0.8);
}

/* ---------- الاستجابة لكل المقاسات بدون أي ترحيل أو قص ---------- */
@media (max-width: 1024px) {
  .albayt-svc3d-wrap {
    --stage-scale: 0.82;
  }

  .albayt-svc3d-stage-wrap {
    height: 440px;
  }
}

@media (max-width: 768px) {
  .albayt-svc3d-wrap {
    --stage-scale: 0.64;
  }

  .albayt-svc3d-stage-wrap {
    height: 360px;
  }
}

@media (max-width: 540px) {
  .albayt-svc3d-wrap {
    --stage-scale: 0.46;
  }

  .albayt-svc3d-stage-wrap {
    height: 290px;
  }

  .albayt-svc3d-hint {
    margin-top: 1.5rem;
    font-size: 0.85rem;
  }
}

@media (max-width: 400px) {
  .albayt-svc3d-wrap {
    --stage-scale: 0.41;
  }

  .albayt-svc3d-stage-wrap {
    height: 265px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .albayt-svc3d-ring,
  .albayt-svc3d-core {
    animation: none;
  }

  .albayt-svc3d-stage {
    transition: none;
  }
}
`;

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = sectionRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    el.style.setProperty("--mx", mx.toFixed(3));
    el.style.setProperty("--my", my.toFixed(3));
  };

  const onLeave = () => {
    sectionRef.current?.style.setProperty("--mx", "0");
    sectionRef.current?.style.setProperty("--my", "0");
  };

  return (
    <div
      id="services"
      className={`albayt-svc3d-wrap ${display.variable} ${body.variable}`}
      dir="rtl"
      lang="ar"
    >
      <style dangerouslySetInnerHTML={{ __html: SERVICES_STYLES }} />

      <section
        ref={sectionRef}
        className="albayt-svc3d-section"
        aria-labelledby="services-3d-heading"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="albayt-svc3d-floor" aria-hidden="true" />

        <div className="albayt-svc3d-header">
          <span className="albayt-svc3d-badge">
            11 خدمة منزلية متخصصة بالرياض
          </span>
          <h2 id="services-3d-heading" className="albayt-svc3d-heading">
            خدمات لغة البيت
          </h2>
          <p className="albayt-svc3d-sub">
            تصفح جميع خدماتنا المنزلية والهندسية، واضغط على أي خدمة للانتقال إلى
            تفاصيلها الكاملة وطلب المعاينة الفورية.
          </p>
        </div>

        <div
          className="albayt-svc3d-stage-wrap"
          aria-label="حلقة خدمات لغة البيت"
        >
          <div className="albayt-svc3d-stage-scaler">
            <div className="albayt-svc3d-stage">
              <div className="albayt-svc3d-glow" aria-hidden="true" />
              <div className="albayt-svc3d-shadow-disc" aria-hidden="true" />

              {/* البيت المركزي العائم */}
              <div className="albayt-svc3d-core" aria-hidden="true">
                <svg viewBox="0 0 120 120">
                  <defs>
                    <linearGradient id="svc-hg1" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#38c6ff" />
                      <stop offset="1" stopColor="#003f8c" />
                    </linearGradient>
                    <linearGradient id="svc-hg2" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#7fe0ff" />
                      <stop offset="1" stopColor="#0052b4" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M60 10 8 56h14v8L60 32l38 32v-8h14z"
                    fill="url(#svc-hg1)"
                  />
                  <path d="M60 24 30 50v44h60V50z" fill="#eff8ff" />
                  <path
                    d="M60 52c10 12 16 20 16 29a16 16 0 0 1-32 0c0-9 6-17 16-29z"
                    fill="url(#svc-hg2)"
                  />
                  <rect
                    x="46"
                    y="37"
                    width="12"
                    height="10"
                    rx="2"
                    fill="#002b6b"
                  />
                  <rect
                    x="62"
                    y="37"
                    width="12"
                    height="10"
                    rx="2"
                    fill="#002b6b"
                  />
                </svg>
              </div>

              {/* حلقة الـ 11 خدمة ثلاثية الأبعاد */}
              <div
                className="albayt-svc3d-ring"
                style={{ "--n": services.length } as CSSProperties}
              >
                {services.map((s, i) => {
                  const ServiceIcon = s.Icon;
                  return (
                    <Link
                      key={s.slug}
                      href={`/our-services/${encodeURI(s.slug)}`}
                      title={`${s.t} - ${s.d}`}
                      className="albayt-svc3d-card"
                      style={{ "--i": i } as CSSProperties}
                    >
                      <div className="albayt-svc3d-card-front">
                        <span className="albayt-svc3d-ico" aria-hidden="true">
                          <ServiceIcon size={30} weight="duotone" />
                        </span>
                        <div className="albayt-svc3d-card-text">
                          <b>{s.t}</b>
                          <small>{s.d}</small>
                        </div>
                      </div>

                      <div className="albayt-svc3d-card-back" aria-hidden="true">
                        <div className="albayt-svc3d-card-back-emblem">
                          <House size={28} weight="duotone" />
                        </div>
                        <span>لغة البيت</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        <p className="albayt-svc3d-hint">
          اضغط على أي خدمة لعرض التفاصيل · مرّر الماوس لإيقاف الدوران
        </p>
      </section>
    </div>
  );
}