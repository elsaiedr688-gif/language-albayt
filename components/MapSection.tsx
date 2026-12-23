"use client";

import { useEffect, useRef, useState } from "react";
import { WORK_HOURS } from "@/data/workHours";
import {
  ArrowSquareOut,
  Clock,
  CursorClick,
  MapPin,
  NavigationArrow,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";

const MAPS_LINK = "https://maps.app.goo.gl/D8K8MfLMwR2iphV98";
const EMBED_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3626.215580930352!2d46.70341680000001!3d24.650706799999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e2f04f7a43a81e3%3A0x2afb4f01a263e1da!2z2LTYp9ix2Lkg2KfZhNmI2LTZhdiMINin2YTYsdmK2KfYtiDYp9mE2LPYudmI2K_Zitip!5e0!3m2!1sar!2seg!4v1796030814400!5m2!1sar!2seg";
const DIRECTIONS_LINK =
  "https://www.google.com/maps/dir/?api=1&destination=24.650707,46.703417";
const ADDRESS = "شارع الوشم، الرياض، المملكة العربية السعودية";

const WHATSAPP_ACCOUNTS = [
  {
    id: "mp-wa-1",
    title: "خدمة العملاء — الخط الأول",
    subtitle: "رد فوري واستفسارات الحجز",
    href:
      "https://wa.me/966504461815?text=" +
      encodeURIComponent("السلام عليكم، أريد الاستفسار عن خدمات لغة البيت"),
  },
  {
    id: "mp-wa-2",
    title: "خدمة العملاء — الخط الثاني",
    subtitle: "الدعم الفني ومتابعة الطلبات",
    href:
      "https://wa.me/966536764310?text=" +
      encodeURIComponent("السلام عليكم، أريد الاستفسار عن خدمات لغة البيت"),
  },
];

const css = `
.mp{--ice:#bfe9ff;position:relative;direction:rtl;color:#fff;overflow-x:clip;font-family:var(--font-arabic),system-ui,sans-serif;background:#041a45}
.mp *,.mp *::before,.mp *::after{box-sizing:border-box}
.mp-section{position:relative;overflow:hidden;isolation:isolate;scroll-margin-top:5rem;padding:clamp(4rem,8vw,7rem) clamp(1rem,5vw,4rem) clamp(5rem,9vw,8rem);
  background:radial-gradient(45% 35% at 80% 10%,rgba(0,174,255,.26),transparent 70%),radial-gradient(40% 40% at 8% 95%,rgba(10,76,196,.45),transparent 70%),
    linear-gradient(180deg,#041a45 0%,#06255f 60%,#020e2a 100%)}
.mp-section::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.5;
  background:linear-gradient(rgba(0,174,255,.12) 1px,transparent 1px) 0 0/64px 64px,linear-gradient(90deg,rgba(0,174,255,.12) 1px,transparent 1px) 0 0/64px 64px;
  -webkit-mask-image:linear-gradient(180deg,transparent,#000 40%,transparent);mask-image:linear-gradient(180deg,transparent,#000 40%,transparent)}

.mp-head{text-align:center;margin-bottom:clamp(2.2rem,4vw,3.4rem)}
.mp-h2{margin:0;font-family:var(--font-arabic),sans-serif;font-weight:800;font-size:clamp(3rem,7vw,5.2rem);line-height:1.1;color:#e8f6ff;
  text-shadow:0 2px 0 #00a8f3,0 5px 0 #003f8c,0 14px 20px rgba(0,0,0,.5)}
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
.mp-map{position:relative;overflow:hidden;border-radius:24px;background:#071f4d;height:clamp(380px,56vw,560px)}
.mp-map iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block}
.mp-placeholder{position:absolute;inset:0;display:grid;place-items:center;background:radial-gradient(circle at center,#0d3278 0%,#041a45 100%);color:#bfe9ff;font-weight:700;font-size:1rem}
.mp-frame::after{content:"";position:absolute;inset:12px;border-radius:24px;pointer-events:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.35),inset 0 10px 24px rgba(0,0,0,.18)}

/* click-to-activate cover */
.mp-cover{position:absolute;inset:0;z-index:3;display:grid;place-items:end center;padding-bottom:1.4rem;border:0;cursor:pointer;background:transparent;transition:opacity .25s}
.mp-cover span{display:inline-flex;align-items:center;gap:.5rem;padding:.65rem 1.2rem;border-radius:999px;font:800 .98rem/1 var(--font-arabic),sans-serif;color:#fff;
  background:rgba(4,26,69,.86);border:1px solid rgba(127,224,255,.5);box-shadow:0 10px 18px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.3);transition:transform .2s}
.mp-cover:hover span{transform:translateY(-3px)}
.mp-cover[hidden]{display:none}

/* floating info card */
.mp-card{position:absolute;z-index:10;top:clamp(1.6rem,3vw,2.4rem);right:clamp(1.6rem,3vw,2.4rem);width:min(340px,calc(100% - 3.2rem));padding:1.2rem 1.2rem 1.3rem;border-radius:26px;
  background:linear-gradient(160deg,#164ba8 0%,#0a2a6b 55%,#06204f 100%);border:1px solid rgba(255,255,255,.3);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #062f80,0 4px 0 #062f80,0 5px 0 #052a6b,0 6px 0 #041f4d,0 26px 40px rgba(0,0,0,.5),0 0 36px rgba(0,174,255,.28);
  transform:translateZ(60px)}
.mp-card::before{content:"";position:absolute;inset:2px 2px 60% 2px;border-radius:24px 24px 50% 50%;background:linear-gradient(180deg,rgba(255,255,255,.13),rgba(255,255,255,0));pointer-events:none}
.mp-pin{display:inline-grid;place-items:center;width:54px;height:54px;border-radius:17px;color:#fff;background:linear-gradient(180deg,#38c6ff,#0052b4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 1px 0 #003f8c,0 2px 0 #003f8c,0 3px 0 #002b6b,0 4px 0 #001d4a,0 12px 16px rgba(0,0,0,.4);animation:mpBob 3s ease-in-out infinite}
@keyframes mpBob{50%{transform:translateY(-5px)}}
.mp-card h3{margin:.8rem 0 .2rem;font:800 1.4rem/1.3 var(--font-arabic),sans-serif;text-shadow:0 2px 0 rgba(4,26,69,.75)}
.mp-card p{margin:0;color:var(--ice);font-size:.98rem;line-height:1.8}
.mp-meta{list-style:none;margin:.9rem 0 1rem;padding:.9rem 0 0;border-top:1px solid rgba(255,255,255,.2);display:grid;gap:.6rem}
.mp-meta li{display:flex;align-items:center;gap:.6rem;font-weight:700;font-size:.96rem}
.mp-meta svg{flex:none;color:#7fe0ff}
.mp-actions{display:grid;gap:.7rem}

/* 3D buttons */
.mp-btn{--edge:#083a96;--deep:#052a6b;position:relative;display:flex;align-items:center;justify-content:center;gap:.6rem;width:100%;padding:.85rem 1.1rem;border:0;border-radius:16px;text-decoration:none;cursor:pointer;color:#fff;
  font:800 1.02rem/1.2 var(--font-arabic),sans-serif;text-shadow:0 2px 0 rgba(0,0,0,.25);background:linear-gradient(180deg,#38a0ff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),inset 0 -3px 5px rgba(0,0,0,.18),0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--edge),0 5px 0 var(--deep),0 6px 0 var(--deep),0 14px 18px rgba(0,0,0,.4);
  transition:transform .15s ease,box-shadow .15s ease,filter .2s}
.mp-btn::after{content:"";position:absolute;inset:2px 2px 52% 2px;border-radius:14px 14px 40% 40%;background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,0));pointer-events:none}
.mp-btn:hover{transform:translateY(-3px);filter:brightness(1.07)}
.mp-btn:active{transform:translateY(5px);box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 1px 0 var(--edge),0 2px 0 var(--deep),0 5px 8px rgba(0,0,0,.5)}
.mp-btn.go{--edge:#128c4a;--deep:#0b5d33;background:linear-gradient(180deg,#4cf08c,#1fb457)}
.mp-btn:focus-visible,.mp-cover:focus-visible,.mp a:focus-visible{outline:3px solid #fff;outline-offset:3px}

/* 3D WhatsApp Popup */
.mp-wa-box{position:relative;width:100%}
.mp-wa-pop{position:absolute;bottom:calc(100% + 12px);right:0;left:0;padding:.85rem;border-radius:22px;z-index:60;text-align:right;
  background:linear-gradient(165deg,#002b6b 0%,#001d4a 60%,#001233 100%);
  border:1px solid rgba(56,198,255,.45);transform-origin:bottom center;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 6px 0 #001233,0 24px 42px rgba(0,0,0,.68),0 0 32px rgba(0,168,243,.25);
  transition:opacity .24s cubic-bezier(.22,1,.36,1),transform .24s cubic-bezier(.22,1,.36,1),visibility .24s}
.mp-wa-pop[data-open="false"]{opacity:0;visibility:hidden;pointer-events:none;
  transform:perspective(700px) rotateX(-14deg) translateY(8px) scale(.95)}
.mp-wa-pop[data-open="true"]{opacity:1;visibility:visible;pointer-events:auto;
  transform:perspective(700px) rotateX(0deg) translateY(0) scale(1)}
.mp-wa-hd{display:flex;align-items:center;justify-content:space-between;padding:.1rem .25rem .6rem;margin-bottom:.6rem;
  border-bottom:1px solid rgba(56,198,255,.22)}
.mp-wa-hd span{font-size:.84rem;font-weight:800;color:#7fe0ff}
.mp-wa-x{width:26px;height:26px;border-radius:999px;border:1px solid rgba(56,198,255,.3);background:rgba(0,18,51,.7);
  color:#d6ecff;display:grid;place-items:center;cursor:pointer}
.mp-wa-x:hover{background:#0052b4;color:#fff}
.mp-wa-list{display:flex;flex-direction:column;gap:.55rem}
.mp-wa-opt{display:flex;align-items:center;gap:.65rem;padding:.7rem .8rem;border-radius:16px;text-decoration:none;color:#fff;
  border:1px solid rgba(114,245,165,.45);background:linear-gradient(180deg,#163d66 0%,#0b2749 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 4px 0 #05162d,0 10px 18px rgba(0,0,0,.38);
  transition:transform .2s cubic-bezier(.22,1,.36,1),border-color .2s,filter .2s}
.mp-wa-opt:hover{transform:translateY(-2px);border-color:#4cf08c;filter:brightness(1.08)}
.mp-wa-opt-ico{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;flex:none;color:#fff;
  background:linear-gradient(180deg,#4cf08c 0%,#1fb457 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 3px 0 #0b5d33}
.mp-wa-opt-txt{display:flex;flex-direction:column;line-height:1.3}
.mp-wa-opt-txt strong{font-size:.85rem;font-weight:800;color:#fff}
.mp-wa-opt-txt small{font-size:.71rem;font-weight:600;color:#bfe6ff}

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
  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [waOpen, setWaOpen] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const waBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (window.location.hash === "#map") {
      setShouldLoadMap(true);
      return;
    }

    let observer: IntersectionObserver | null = null;

    const startObserving = () => {
      if (observer) return;
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setShouldLoadMap(true);
            observer?.disconnect();
          }
        },
        { rootMargin: "120px" }
      );
      observer.observe(el);
    };

    const onFirstScroll = () => {
      startObserving();
      window.removeEventListener("scroll", onFirstScroll);
    };

    window.addEventListener("scroll", onFirstScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onFirstScroll);
      observer?.disconnect();
    };
  }, []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (waBoxRef.current && !waBoxRef.current.contains(e.target as Node)) {
        setWaOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWaOpen(false);
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  return (
    <div id="map" ref={sectionRef} className="mp" dir="rtl" lang="ar">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section className="mp-section" aria-labelledby="mp-title">
        <header className="mp-head">
          <h2 id="mp-title" className="mp-h2">موقعنا</h2>
          <div className="mp-bar" aria-hidden="true" />
          <p className="mp-sub">
            تفضّل بزيارتنا في الرياض، أو اضغط على الاتجاهات ليوصلك الخرائط لأقرب طريق إلينا.
          </p>
        </header>

        <div className="mp-stage">
          <div className="mp-glow" aria-hidden="true" />

          <div
            className="mp-frame"
            data-active={active}
            onMouseLeave={() => setActive(false)}
          >
            <div className="mp-map">
              {shouldLoadMap ? (
                <iframe
                  src={EMBED_SRC}
                  title="موقع لغة البيت على خريطة جوجل - شارع الوشم، الرياض"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <div className="mp-placeholder">جارٍ تجهيز الخريطة...</div>
              )}

              <button
                type="button"
                className="mp-cover"
                hidden={active}
                onClick={() => {
                  setShouldLoadMap(true);
                  setActive(true);
                }}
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

              <div ref={waBoxRef} className="mp-wa-box">
                <button
                  type="button"
                  className="mp-btn go"
                  onClick={() => setWaOpen((o) => !o)}
                  aria-expanded={waOpen}
                  aria-controls="mp-wa-menu"
                  title="تواصل عبر واتساب - لغة البيت"
                >
                  <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
                  واتساب
                </button>

                <div
                  id="mp-wa-menu"
                  role="dialog"
                  aria-label="اختر خط الواتساب للتواصل"
                  data-open={waOpen ? "true" : "false"}
                  className="mp-wa-pop"
                >
                  <div className="mp-wa-hd">
                    <span>اختر خط التواصل عبر واتساب</span>
                    <button
                      type="button"
                      onClick={() => setWaOpen(false)}
                      aria-label="إغلاق القائمة"
                      className="mp-wa-x"
                    >
                      <X size={14} weight="bold" />
                    </button>
                  </div>
                  <div className="mp-wa-list">
                    {WHATSAPP_ACCOUNTS.map((item) => (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mp-wa-opt"
                        onClick={() => setWaOpen(false)}
                      >
                        <span className="mp-wa-opt-ico" aria-hidden="true">
                          <WhatsappLogo size={20} weight="fill" />
                        </span>
                        <span className="mp-wa-opt-txt">
                          <strong>{item.title}</strong>
                          <small>{item.subtitle}</small>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}