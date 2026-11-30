"use client";

import { useState } from "react";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import {
  ArrowSquareOut,
  Clock,
  CursorClick,
  MapPin,
  NavigationArrow,
  PhoneCall,
  WhatsappLogo,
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

/* ---------- Edit these ---------- */
const MAPS_LINK = "https://maps.app.goo.gl/D8K8MfLMwR2iphV98";
const EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3626.215580930352!2d46.70341680000001!3d24.650706799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f04f7a43a81e3%3A0x2afb4f01a263e1da!2z2LTYp9ix2Lkg2KfZhNmI2LTZhdiMINin2YTYsdmK2KfYtiDYp9mE2LPYudmI2K_Zitip!5e0!3m2!1sar!2seg!4v1796030814400!5m2!1sar!2seg";
const DIRECTIONS_LINK =
  "https://www.google.com/maps/dir/?api=1&destination=24.650707,46.703417";
const ADDRESS = "شارع الوشم، الرياض، المملكة العربية السعودية";
const WORK_HOURS = "من الساعة 8 ص إلى 6 م";
const PHONE_E164 = "+966551184634";
const PHONE_LABEL = "055 118 4634";
const WA_URL =
  "https://wa.me/966551184634?text=" +
  encodeURIComponent("السلام عليكم، أريد الاستفسار عن خدماتكم");

const css = `
.mp{--ice:#bfe9ff;position:relative;direction:rtl;color:#fff;overflow-x:clip;font-family:var(--font-body),system-ui,sans-serif;background:#041a45}
.mp *,.mp *::before,.mp *::after{box-sizing:border-box}
.mp-section{position:relative;overflow:hidden;isolation:isolate;scroll-margin-top:5rem;padding:clamp(4rem,8vw,7rem) clamp(1rem,5vw,4rem) clamp(5rem,9vw,8rem);
  background:radial-gradient(45% 35% at 80% 10%,rgba(0,174,255,.26),transparent 70%),radial-gradient(40% 40% at 8% 95%,rgba(10,76,196,.45),transparent 70%),
    linear-gradient(180deg,#041a45 0%,#06255f 60%,#020e2a 100%)}
.mp-section::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.5;
  background:linear-gradient(rgba(0,174,255,.12) 1px,transparent 1px) 0 0/64px 64px,linear-gradient(90deg,rgba(0,174,255,.12) 1px,transparent 1px) 0 0/64px 64px;
  -webkit-mask-image:linear-gradient(180deg,transparent,#000 40%,transparent);mask-image:linear-gradient(180deg,transparent,#000 40%,transparent)}

.mp-head{text-align:center;margin-bottom:clamp(2.2rem,4vw,3.4rem)}
.mp-h2{margin:0;font-family:var(--font-display),sans-serif;font-weight:800;font-size:clamp(3rem,7vw,5.2rem);line-height:1.1;color:#e8f6ff;
  text-shadow:0 1px 0 #7fcfff,0 2px 0 #4db8ff,0 3px 0 #1f8fe6,0 4px 0 #0f6fd0,0 5px 0 #0a56b0,0 6px 0 #08418f,0 7px 0 #063376,0 8px 0 #052a63,0 14px 18px rgba(0,0,0,.5),0 0 50px rgba(0,174,255,.4)}
.mp-bar{width:96px;height:9px;margin:1rem auto 1.3rem;border-radius:9px;background:linear-gradient(90deg,#38c8ff,#0a4cc4);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #052a6b,0 10px 14px rgba(0,0,0,.4),0 0 20px rgba(0,174,255,.5)}
.mp-sub{max-width:40rem;margin:0 auto;color:#d6ecff;font-size:clamp(1.02rem,1.5vw,1.18rem);line-height:2}

/* map stage */
.mp-stage{position:relative;max-width:1180px;margin:0 auto;perspective:1700px}
.mp-glow{position:absolute;inset:8% 6% -4%;border-radius:50%;background:radial-gradient(ellipse,rgba(0,174,255,.45),transparent 68%);filter:blur(10px);pointer-events:none;z-index:0}
.mp-frame{position:relative;z-index:1;padding:12px;border-radius:34px;background:linear-gradient(150deg,#7fe0ff,#0a4cc4 45%,#052a6b);
  transform:rotateX(8deg);transform-origin:50% 100%;transition:transform .6s cubic-bezier(.2,.8,.2,1);
  box-shadow:0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #052a6b,0 7px 0 #052a6b,0 8px 0 #041f4d,0 9px 0 #041f4d,0 10px 0 #041f4d,
    0 44px 70px rgba(0,0,0,.6),0 0 70px rgba(0,174,255,.35)}
.mp-stage:hover .mp-frame,.mp-frame[data-active="true"]{transform:rotateX(0)}
.mp-map{position:relative;overflow:hidden;border-radius:24px;background:#dfe6ee;height:clamp(380px,56vw,560px)}
.mp-map iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}
.mp-frame::after{content:"";position:absolute;inset:12px;border-radius:24px;pointer-events:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35),inset 0 10px 24px rgba(0,0,0,.18)}

/* click-to-activate cover (prevents the map from hijacking page scroll) */
.mp-cover{position:absolute;inset:0;z-index:3;display:grid;place-items:end center;padding-bottom:1.4rem;border:0;cursor:pointer;background:transparent;transition:opacity .25s}
.mp-cover span{display:inline-flex;align-items:center;gap:.5rem;padding:.65rem 1.2rem;border-radius:999px;font:800 .98rem/1 var(--font-display),var(--font-body),sans-serif;color:#fff;
  background:rgba(4,26,69,.86);border:1px solid rgba(127,224,255,.5);box-shadow:0 10px 18px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.3);transition:transform .2s}
.mp-cover:hover span{transform:translateY(-3px)}
.mp-cover[hidden]{display:none}

/* floating info card */
.mp-card{position:absolute;z-index:4;top:clamp(1.6rem,3vw,2.4rem);right:clamp(1.6rem,3vw,2.4rem);width:min(340px,calc(100% - 3.2rem));padding:1.2rem 1.2rem 1.3rem;border-radius:26px;
  background:linear-gradient(160deg,#164ba8 0%,#0a2a6b 55%,#06204f 100%);border:1px solid rgba(255,255,255,.3);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #062f80,0 4px 0 #062f80,0 5px 0 #052a6b,0 6px 0 #041f4d,0 26px 40px rgba(0,0,0,.5),0 0 36px rgba(0,174,255,.28);
  transform:translateZ(60px)}
.mp-card::before{content:"";position:absolute;inset:2px 2px 60% 2px;border-radius:24px 24px 50% 50%;background:linear-gradient(180deg,rgba(255,255,255,.13),rgba(255,255,255,0));pointer-events:none}
.mp-pin{display:inline-grid;place-items:center;width:54px;height:54px;border-radius:17px;color:#fff;background:linear-gradient(180deg,#ff6b6b,#d11f2f);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 1px 0 #8f1020,0 2px 0 #8f1020,0 3px 0 #8f1020,0 4px 0 #62101a,0 12px 16px rgba(0,0,0,.4);animation:mpBob 3s ease-in-out infinite}
@keyframes mpBob{50%{transform:translateY(-5px)}}
.mp-card h3{margin:.8rem 0 .2rem;font:800 1.4rem/1.3 var(--font-display),sans-serif;text-shadow:0 2px 0 rgba(4,26,69,.75)}
.mp-card p{margin:0;color:var(--ice);font-size:.98rem;line-height:1.8}
.mp-meta{list-style:none;margin:.9rem 0 1rem;padding:.9rem 0 0;border-top:1px solid rgba(255,255,255,.2);display:grid;gap:.6rem}
.mp-meta li{display:flex;align-items:center;gap:.6rem;font-weight:700;font-size:.96rem}
.mp-meta svg{flex:none;color:#7fe0ff}
.mp-meta a{color:inherit;text-decoration:none}
.mp-meta a:hover{color:#7fe0ff}
.mp-num{direction:ltr;unicode-bidi:isolate;letter-spacing:.02em}
.mp-actions{display:grid;gap:.7rem}

/* 3D buttons */
.mp-btn{--edge:#083a96;--deep:#052a6b;position:relative;display:flex;align-items:center;justify-content:center;gap:.6rem;padding:.85rem 1.1rem;border-radius:16px;text-decoration:none;color:#fff;
  font:800 1.02rem/1.2 var(--font-display),var(--font-body),sans-serif;text-shadow:0 2px 0 rgba(0,0,0,.25);background:linear-gradient(180deg,#38a0ff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),inset 0 -3px 5px rgba(0,0,0,.18),0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--edge),0 5px 0 var(--deep),0 6px 0 var(--deep),0 14px 18px rgba(0,0,0,.4);
  transition:transform .15s ease,box-shadow .15s ease,filter .2s}
.mp-btn::after{content:"";position:absolute;inset:2px 2px 52% 2px;border-radius:14px 14px 40% 40%;background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,0));pointer-events:none}
.mp-btn:hover{transform:translateY(-3px);filter:brightness(1.07)}
.mp-btn:active{transform:translateY(5px);box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 1px 0 var(--edge),0 2px 0 var(--deep),0 5px 8px rgba(0,0,0,.5)}
.mp-btn.go{--edge:#128c4a;--deep:#0b5d33;background:linear-gradient(180deg,#4cf08c,#1fb457)}
.mp-btn:focus-visible,.mp-cover:focus-visible,.mp a:focus-visible{outline:3px solid #fff;outline-offset:3px}

@media (max-width:900px){
  .mp-frame{transform:none}
  .mp-card{position:relative;top:auto;right:auto;width:auto;margin:1.2rem 0 0;transform:none}
  .mp-map{height:380px}
}
@media (prefers-reduced-motion:reduce){
  .mp *{animation:none!important;transition:none!important}
  .mp-frame{transform:none}
}
`;

export default function MapSection() {
  const [active, setActive] = useState(false);

  return (
    <div id="map" className={`mp ${display.variable} ${body.variable}`} dir="rtl" lang="ar">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section className="mp-section" aria-labelledby="mp-title">
        <header className="mp-head">
          <h2 id="mp-title" className="mp-h2">موقعنا</h2>
          <div className="mp-bar" aria-hidden="true" />
          <p className="mp-sub">تفضّل بزيارتنا في الرياض، أو اضغط على الاتجاهات ليوصلك الخرائط لأقرب طريق إلينا.</p>
        </header>

        <div className="mp-stage">
          <div className="mp-glow" aria-hidden="true" />

          <div className="mp-frame" data-active={active} onMouseLeave={() => setActive(false)}>
            <div className="mp-map">
              <iframe
                src={EMBED_SRC}
                title="موقع لغة البيت على خريطة جوجل - شارع الوشم، الرياض"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
              <button
                type="button"
                className="mp-cover"
                hidden={active}
                onClick={() => setActive(true)}
                aria-label="اضغط لتفعيل الخريطة وتحريكها"
              >
                <span>
                  <CursorClick size={20} weight="fill" aria-hidden="true" />
                  اضغط لتحريك الخريطة
                </span>
              </button>
            </div>
          </div>

          <aside className="mp-card" aria-label="بيانات الموقع">
            <span className="mp-pin" aria-hidden="true">
              <MapPin size={30} weight="fill" />
            </span>
            <h3>لغة البيت</h3>
            <p>{ADDRESS}</p>

            <ul className="mp-meta">
              <li>
                <Clock size={20} weight="duotone" aria-hidden="true" />
                <span>{WORK_HOURS}</span>
              </li>
              <li>
                <PhoneCall size={20} weight="duotone" aria-hidden="true" />
                <a href={`tel:${PHONE_E164}`} title={`اتصال مباشر ${PHONE_LABEL}`}>
                  <span className="mp-num">{PHONE_LABEL}</span>
                </a>
              </li>
            </ul>

            <div className="mp-actions">
              <a
                className="mp-btn"
                href={MAPS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                title="فتح موقع لغة البيت في تطبيق خرائط جوجل"
              >
                <ArrowSquareOut size={22} weight="bold" aria-hidden="true" />
                افتح في خرائط جوجل
              </a>
              <a
                className="mp-btn go"
                href={DIRECTIONS_LINK}
                target="_blank"
                rel="noopener noreferrer"
                title="احصل على الاتجاهات إلى لغة البيت"
              >
                <NavigationArrow size={22} weight="fill" aria-hidden="true" />
                احصل على الاتجاهات
              </a>
              <a
                className="mp-btn go"
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                title={`تواصل عبر واتساب ${PHONE_LABEL}`}
              >
                <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
                واتساب
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}