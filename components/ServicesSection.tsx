"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Link from "next/link";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import Image from "next/image";
import { CaretLeft } from "@phosphor-icons/react";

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

/* ---------- Edit these ---------- */
const SECONDS_PER_CARD = 5.5; // lower = faster ticker
const REVERSE = false; // true = move the other way
const IMG_BASE = ""; // images are in /public  -> "/central gas extension.webp". If you move them to /public/services use "/services"

const services = [
  { t: "كشف تسربات المسابح", d: "أجهزة إلكترونية وبدون تكسير", img: "swimming pool leak revealed.webp", slug: "كشف-تسريب-المسابح" },
  { t: "كشف تسربات المياه", d: "إصلاح فوري مع الضمان", img: "water leak detection.webp", slug: "كشف-تسربات-المياه" },
  { t: "كشف خطوط الحريق", d: "فحص كامل للتمديدات", img: "detect fire lines.webp", slug: "كشف-خطوط-الحريق" },
  { t: "تمديد غاز مركزي", d: "أسعار مميزة وتنفيذ متقن", img: "central gas extension.webp", slug: "شركه-تمديد-غاز-مركزي" },
  { t: "كشف تسربات الغاز", d: "اختبار ضغط وتحديد المكان", img: "gas-leak-detection.webp", slug: "كشف-تسربات-الغاز" },
  { t: "عوازل مائية", d: "حماية كاملة من الرطوبة والأمطار", img: "water insulators.webp", slug: "شركة-عوازل-مائيه" },
  { t: "عزل أسطح", d: "عزل مائي وحراري وفوم", img: "Insulators.webp", slug: "عزل-اسطح" },
  { t: "عزل خزانات", d: "الخزانات الأرضية والعلوية", img: "works/water-tank-foil-insulation.webp", slug: "عزل-خزانات-المياه" },
  { t: "مكافحة الحشرات", d: "مبيدات مصرح بها مع الضمان", img: "Insect control.webp", slug: "شركه-مكافحه-الحشرات" },
  { t: "غسيل خزانات", d: "تنظيف وتعقيم كامل وآمن", img: "Tank washing.webp", slug: "غسيل-خزانات-مع-التعقيم" },
  { t: "تسليك مجاري", d: "بالضغط مع التنظيف الشامل", img: "drain cleaning.webp", slug: "شركه-تسليك-مجاري" },
  { t: "نقل أثاث مع التخزين", d: "مستودعات مستقلة لكل عميل", img: "furniture moving with storage.webp", slug: "نقل-اثاث-مع-التخزين" },
  { t: "تنسيق حدائق", d: "جميع المساحات والصيانة", img: "landscaping.webp", slug: "تنسيق-حدائق" },
  { t: "تركيب جبس", d: "ديكورات جبس بورد حديثة", img: "gypsum installation.webp", slug: "تركيب-جبس" },
  { t: "لحام خزانات", d: "فايبر جلاس وبلاستيك", img: "works/roof-tank-and-pipe-insulation.webp", slug: "لحام-خزانات-فايبر-جلاس-وبلاستيك" },
  { t: "تنظيف أفران الغاز", d: "للمنازل والمطاعم", img: "works/home-gas-oven-cleaning.webp", slug: "تنظيف-افران-الغاز" },
  { t: "عزل مواسير حراري", d: "حماية المواسير من حرارة الشمس", img: "works/rooftop-pipe-heat-insulation.webp", slug: "عزل-مواسير-المياه-من-الشمس" },
];

const imgSrc = (file: string) => encodeURI(`${IMG_BASE}/${file}`);

const SERVICES_STYLES = `
.sv{--navy-900:#001d4a;--navy-700:#002b6b;--royal:#0052b4;--sky:#00a8f3;--sky-light:#38c6ff;--ice:#d6ecff;
  position:relative;direction:rtl;color:#fff;background:var(--navy-900);overflow-x:clip;scroll-margin-top:5rem;
  font-family:var(--font-body),system-ui,sans-serif}
.sv *,.sv *::before,.sv *::after{box-sizing:border-box}

.sv-section{position:relative;overflow:hidden;isolation:isolate;
  padding:clamp(4rem,7vw,6rem) 0 clamp(4rem,7vw,6rem);
  background:radial-gradient(50% 45% at 50% 62%,rgba(0,168,243,.28),transparent 70%),
    linear-gradient(180deg,#001233 0%,#001d4a 52%,#002b6b 100%);
  border-top:1px solid rgba(56,198,255,.16)}
.sv-floor{position:absolute;inset:auto -20% -14% -20%;height:55%;z-index:-1;pointer-events:none;
  background:linear-gradient(rgba(0,168,243,.26) 1px,transparent 1px) 0 0/64px 64px,linear-gradient(90deg,rgba(0,168,243,.26) 1px,transparent 1px) 0 0/64px 64px;
  transform:perspective(900px) rotateX(68deg);transform-origin:50% 100%;
  mask-image:linear-gradient(to top,#000 12%,transparent 88%);-webkit-mask-image:linear-gradient(to top,#000 12%,transparent 88%)}

.sv-header{position:relative;z-index:20;max-width:680px;margin:0 auto clamp(1.5rem,3vw,2.5rem);padding:0 clamp(1rem,5vw,4rem);text-align:center}
.sv-badge{display:inline-flex;align-items:center;gap:.5rem;padding:.4rem 1rem;border-radius:999px;font-weight:700;font-size:.9rem;color:var(--ice);
  border:1px solid rgba(56,198,255,.3);background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 8px 18px rgba(0,0,0,.25)}
.sv-heading{margin:.9rem 0 .5rem;font-family:var(--font-display),sans-serif;font-weight:800;font-size:clamp(2.25rem,4.2vw,3.4rem);line-height:1.15;color:#eff8ff;
  text-shadow:0 1px 0 #7fcfff,0 2px 0 #38c6ff,0 3px 0 #00a8f3,0 4px 0 #0052b4,0 5px 0 #002b6b,0 14px 20px rgba(0,0,0,.45)}
.sv-sub{margin:0;color:var(--ice);font-size:1.02rem;line-height:1.8}

/* ---------- news ticker ---------- */
.sv-ticker{position:relative;z-index:10}
.sv-ticker::before{content:"";position:absolute;left:0;right:0;top:1.8rem;bottom:2.8rem;pointer-events:none;
  background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.015));
  border-block:1px solid rgba(120,210,255,.35);box-shadow:0 0 40px rgba(0,168,243,.18),inset 0 0 40px rgba(0,168,243,.08)}
.sv-lane{position:relative;direction:ltr;overflow:hidden;padding:2.6rem 0 3.6rem;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
.sv-track{display:flex;width:max-content;animation:svMove calc(var(--n) * ${SECONDS_PER_CARD}s) linear infinite}
.sv[data-reverse="true"] .sv-track{animation-direction:reverse}
.sv-track:hover,.sv-track:focus-within,.sv[data-view="false"] .sv-track{animation-play-state:paused}
@keyframes svMove{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.sv-set{display:flex;flex:none;align-items:center;gap:1.7rem;padding-right:1.7rem}

.sv-label{position:absolute;z-index:4;top:50%;right:clamp(.75rem,5vw,5rem);transform:translateY(-62%);display:inline-flex;align-items:center;gap:.7rem;
  padding:.9rem 1.5rem;border-radius:18px;font:800 1.25rem/1 var(--font-display),sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.3);
  background:linear-gradient(180deg,#2f8dff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #052a6b,
    0 16px 22px rgba(0,0,0,.45),0 0 30px rgba(0,174,255,.45)}
.sv-label i{width:.8rem;height:.8rem;border-radius:50%;background:#4cf08c;box-shadow:0 0 0 4px rgba(76,240,140,.3);animation:svBlink 1.4s ease-in-out infinite}
@keyframes svBlink{50%{opacity:.35;box-shadow:0 0 0 8px rgba(76,240,140,0)}}

.sv-card{position:relative;flex:none;direction:rtl;text-align:right;display:flex;flex-direction:column;gap:1rem;
  width:clamp(260px,23vw,320px);padding:.6rem .6rem 1.15rem;border-radius:26px;text-decoration:none;color:#fff;
  background:linear-gradient(155deg,#104296 0%,#072863 55%,#041b47 100%);border:1px solid rgba(127,224,255,.42);
  transform:perspective(900px) rotateX(0) translateY(0) scale(1);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -8px 16px rgba(0,0,0,.25),
    0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #062f80,0 4px 0 #062f80,0 5px 0 #041f4d,0 6px 0 #041f4d,0 24px 30px rgba(0,0,0,.45);
  transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s ease,background .3s ease,border-color .3s ease}
.sv-card::after{content:"";position:absolute;inset:2px 2px 55% 2px;border-radius:24px 24px 50% 50%;background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,0));pointer-events:none}
.sv-card:hover,.sv-card:focus-visible{transform:perspective(900px) rotateX(7deg) translateY(-14px) scale(1.05);
  background:linear-gradient(155deg,#1659c2 0%,#0a3a8c 55%,#06255f 100%);border-color:rgba(56,198,255,.9);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.65),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #062f80,0 4px 0 #062f80,0 5px 0 #041f4d,0 6px 0 #041f4d,
    0 40px 46px rgba(0,0,0,.5),0 0 44px rgba(0,168,243,.7)}
.sv-card:focus-visible{outline:3px solid var(--sky-light);outline-offset:5px}
.sv-img{position:relative;overflow:hidden;border-radius:19px;background:#020e2a;border:1px solid rgba(127,224,255,.35);
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.08),0 6px 0 #041f4d,0 14px 18px rgba(0,0,0,.4)}
.sv-img img{display:block;width:100%;height:auto;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.sv-img::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(160deg,rgba(255,255,255,.2),transparent 28%)}
.sv-card:hover .sv-img img{transform:scale(1.06)}
.sv-body{display:flex;flex-direction:column;gap:.9rem;padding:.35rem .7rem 0}
.sv-text{display:flex;flex-direction:column;gap:.3rem}
.sv-text b{font:800 1.22rem/1.3 var(--font-display),sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,29,74,.75)}
.sv-text small{font-size:.92rem;color:var(--ice);line-height:1.6}
.sv-more{margin-top:auto;align-self:flex-start;display:inline-flex;align-items:center;gap:.4rem;padding:.5rem 1rem;border-radius:13px;
  font:800 .92rem/1 var(--font-display),var(--font-body),sans-serif;color:#fff;text-shadow:0 1px 0 rgba(0,0,0,.3);
  background:linear-gradient(180deg,#2f8dff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.5),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #052a6b,0 9px 12px rgba(0,0,0,.4);
  transition:transform .2s ease}
.sv-card:hover .sv-more{transform:translateX(-4px)}

.sv-hint{position:relative;z-index:20;margin:.4rem auto 0;max-width:560px;padding:0 1rem;text-align:center;font-size:.92rem;line-height:1.7;color:rgba(214,236,255,.8)}

@media (max-width:700px){
  .sv-label{font-size:1rem;padding:.6rem 1rem;right:.75rem;top:.2rem;transform:none}
  .sv-lane{padding-top:3.8rem}
  .sv-card{width:250px}
}
@media (prefers-reduced-motion:reduce){
  .sv-track{animation:none}
  .sv-lane{overflow-x:auto;-webkit-mask-image:none;mask-image:none}
  .sv-set[aria-hidden="true"]{display:none}
  .sv-card,.sv-label i{transition:none;animation:none}
}
`;

function ServiceCard({
  s,
  hidden,
}: {
  s: (typeof services)[number];
  hidden: boolean;
}) {
  return (
    <Link
      href={`/our-services/${encodeURI(s.slug)}`}
      title={`${s.t} - ${s.d}`}
      className="sv-card"
      tabIndex={hidden ? -1 : 0}
    >
      <span className="sv-img">
        <Image
          src={imgSrc(s.img)}
          alt={`${s.t} في الرياض - لغة البيت`}
          title={`${s.t} - ${s.d}`}
          width={896}
          height={1200}
          sizes="(max-width: 700px) 250px, 320px"
        />
      </span>
      <span className="sv-body">
        <span className="sv-text">
          <b>{s.t}</b>
          <small>{s.d}</small>
        </span>
        <span className="sv-more" aria-hidden="true">
          عرض التفاصيل
          <CaretLeft size={14} weight="bold" />
        </span>
      </span>
    </Link>
  );
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  // pause the ticker while the section is off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      id="services"
      className={`sv ${display.variable} ${body.variable}`}
      data-view={inView}
      data-reverse={REVERSE}
      dir="rtl"
      lang="ar"
    >
      <style dangerouslySetInnerHTML={{ __html: SERVICES_STYLES }} />

      <section ref={sectionRef} className="sv-section" aria-labelledby="services-3d-heading">
        <div className="sv-floor" aria-hidden="true" />

        <div className="sv-header">
          <span className="sv-badge">17 خدمة منزلية متخصصة بالرياض</span>
          <h2 id="services-3d-heading" className="sv-heading">خدمات لغة البيت</h2>
          <p className="sv-sub">
            تصفح جميع خدماتنا المنزلية والهندسية، واضغط على أي خدمة للانتقال إلى
            تفاصيلها الكاملة وطلب المعاينة الفورية.
          </p>
        </div>

        <div className="sv-ticker">
          <div className="sv-label">
            <i aria-hidden="true" />
            خدماتنا
          </div>
          <div className="sv-lane">
            <div className="sv-track" style={{ "--n": services.length } as CSSProperties}>
              <div className="sv-set">
                {services.map((s) => (
                  <ServiceCard key={s.slug} s={s} hidden={false} />
                ))}
              </div>
              <div className="sv-set" aria-hidden="true">
                {services.map((s) => (
                  <ServiceCard key={`${s.slug}-copy`} s={s} hidden />
                ))}
              </div>
            </div>
          </div>
        </div>

        <p className="sv-hint">مرّر الماوس على أي خدمة لإيقاف الحركة · واضغط عليها لعرض التفاصيل</p>
      </section>
    </div>
  );
}