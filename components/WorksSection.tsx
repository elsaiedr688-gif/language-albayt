"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import { useInView } from "@/components/useInView";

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

const VIDEO_BASE = ""; 
const SECONDS_PER_VIDEO = 7; 
const REVERSE = false; 
const WA_URL =
  "https://wa.me/966551184634?text=" +
  encodeURIComponent("السلام عليكم، شاهدت أعمالكم وأريد الاستفسار عن خدماتكم");

const WORKS = [
  { file: "a.mp4", title: "من أعمالنا - فيديو 1" },
  { file: "b.mp4", title: "من أعمالنا - فيديو 2" },
  { file: "c.mp4", title: "من أعمالنا - فيديو 3" },
  { file: "h.mp4", title: "من أعمالنا - فيديو 4" },
  { file: "e.mp4", title: "من أعمالنا - فيديو 5" },
  { file: "f.mp4", title: "من أعمالنا - فيديو 6" },
  { file: "g.mp4", title: "من أعمالنا - فيديو 7" },
];

const src = (file: string) => `${VIDEO_BASE}/${file}`;

const css = `
.wk{--ice:#bfe9ff;position:relative;overflow:hidden;direction:rtl;color:#fff;font-family:var(--font-body),system-ui,sans-serif;
  padding:clamp(4rem,8vw,7rem) 0 clamp(5rem,9vw,8rem);
  background:radial-gradient(45% 35% at 20% 10%,rgba(0,174,255,.25),transparent 70%),
    radial-gradient(40% 40% at 90% 95%,rgba(10,76,196,.45),transparent 70%),
    linear-gradient(180deg,#041a45 0%,#06255f 55%,#041a45 100%)}
.wk *,.wk *::before,.wk *::after{box-sizing:border-box}

.wk-head{position:relative;text-align:center;padding:0 clamp(1.25rem,6vw,6rem);margin-bottom:clamp(2rem,4vw,3rem)}
.wk-h2{margin:0;font-family:var(--font-display),sans-serif;font-weight:800;font-size:clamp(3rem,7vw,5.2rem);line-height:1.1;color:#e8f6ff;
  text-shadow:0 1px 0 #7fcfff,0 2px 0 #4db8ff,0 3px 0 #1f8fe6,0 4px 0 #0f6fd0,0 5px 0 #0a56b0,0 6px 0 #08418f,
    0 7px 0 #063376,0 8px 0 #052a63,0 14px 18px rgba(0,0,0,.5),0 0 50px rgba(0,174,255,.4)}
.wk-bar{width:96px;height:9px;margin:1rem auto 1.4rem;border-radius:9px;background:linear-gradient(90deg,#38c8ff,#0a4cc4);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #052a6b,0 10px 14px rgba(0,0,0,.4),0 0 20px rgba(0,174,255,.5)}
.wk-lead{max-width:52rem;margin:0 auto;color:#d6ecff;font-size:clamp(1.05rem,1.6vw,1.22rem);line-height:2}

/* ticker */
.wk-ticker{position:relative;perspective:1400px}
.wk-ticker::before{content:"";position:absolute;left:0;right:0;top:1.6rem;bottom:2.6rem;pointer-events:none;
  background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,.015));
  border-block:1px solid rgba(120,210,255,.35);box-shadow:0 0 40px rgba(0,174,255,.18),inset 0 0 40px rgba(0,174,255,.08)}
.wk-lane{position:relative;direction:ltr;overflow:hidden;padding:2.4rem 0 3.4rem;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
.wk-track{display:flex;width:max-content;animation:wkMove calc(var(--n) * ${SECONDS_PER_VIDEO}s) linear infinite}
.wk[data-reverse="true"] .wk-track{animation-direction:reverse}
.wk-track:hover,.wk-track:focus-within,.wk[data-modal="true"] .wk-track,.wk[data-view="false"] .wk-track{animation-play-state:paused}
@keyframes wkMove{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.wk-set{display:flex;flex:none;gap:1.7rem;padding-right:1.7rem}

.wk-label{position:absolute;z-index:4;top:50%;right:clamp(.75rem,5vw,5rem);transform:translateY(-62%);
  display:inline-flex;align-items:center;gap:.7rem;padding:.9rem 1.5rem;border-radius:18px;
  font:800 1.25rem/1 var(--font-display),sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.3);
  background:linear-gradient(180deg,#2f8dff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #052a6b,
    0 16px 22px rgba(0,0,0,.45),0 0 30px rgba(0,174,255,.45)}
.wk-label i{width:.8rem;height:.8rem;border-radius:50%;background:#4cf08c;box-shadow:0 0 0 4px rgba(76,240,140,.3);animation:wkBlink 1.4s ease-in-out infinite}
@keyframes wkBlink{50%{opacity:.35;box-shadow:0 0 0 8px rgba(76,240,140,0)}}

.wk-card{position:relative;flex:none;direction:rtl;width:clamp(270px,25vw,370px);aspect-ratio:16/10;padding:8px;border:0;border-radius:24px;cursor:pointer;
  font:inherit;color:#fff;text-align:center;background:linear-gradient(150deg,#7fe0ff,#0a4cc4 45%,#052a6b);
  transform:perspective(900px) rotateX(0) translateY(0) scale(1);
  box-shadow:0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #052a6b,0 7px 0 #052a6b,
    0 24px 30px rgba(0,0,0,.45),0 0 30px rgba(0,174,255,.2);
  transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s}
.wk-card:hover,.wk-card:focus-visible{transform:perspective(900px) rotateX(6deg) translateY(-14px) scale(1.07);
  box-shadow:0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #052a6b,0 7px 0 #052a6b,
    0 40px 46px rgba(0,0,0,.5),0 0 50px rgba(0,174,255,.6)}
.wk-card:focus-visible{outline:3px solid #fff;outline-offset:5px}
.wk-vid{display:block;width:100%;height:100%;object-fit:cover;border-radius:17px;background:#020e2a}
.wk-card::after{content:"";position:absolute;inset:8px;border-radius:17px;pointer-events:none;
  background:linear-gradient(160deg,rgba(255,255,255,.22),transparent 30%)}
.wk-play{position:absolute;z-index:2;top:50%;left:50%;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;display:grid;place-items:center;
  background:linear-gradient(180deg,#4cf08c,#1fb457);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.65),0 1px 0 #128c4a,0 2px 0 #128c4a,0 3px 0 #128c4a,0 4px 0 #0b5d33,0 5px 0 #0b5d33,0 14px 18px rgba(0,0,0,.45);
  transition:transform .25s}
.wk-play svg{width:28px;height:28px;margin-left:4px;fill:#fff;filter:drop-shadow(0 2px 0 rgba(0,0,0,.25))}
.wk-card:hover .wk-play,.wk-card:focus-visible .wk-play{transform:scale(1.18)}
.wk-cap{position:absolute;z-index:2;inset-inline:22px;bottom:20px;padding:.45rem .9rem;border-radius:12px;
  font:800 .98rem/1.3 var(--font-display),sans-serif;background:rgba(4,26,69,.78);border:1px solid rgba(255,255,255,.25)}

/* modal */
.wk-modal{position:fixed;inset:0;z-index:2000;display:grid;place-items:center;padding:2rem 1.25rem;overflow:auto;direction:rtl;
  background:rgba(2,14,42,.9);perspective:1600px;animation:wkFade .25s ease}
@keyframes wkFade{from{opacity:0}to{opacity:1}}
.wk-dialog{position:relative;width:min(1000px,100%);padding:10px;border-radius:30px;
  background:linear-gradient(150deg,#7fe0ff,#0a4cc4 45%,#052a6b);animation:wkPop .5s cubic-bezier(.2,.8,.2,1);
  box-shadow:0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #052a6b,0 7px 0 #052a6b,0 8px 0 #041f4d,
    0 40px 70px rgba(0,0,0,.65),0 0 70px rgba(0,174,255,.4)}
@keyframes wkPop{from{opacity:0;transform:rotateX(-18deg) translateY(36px) scale(.86)}to{opacity:1;transform:none}}
.wk-player{display:block;width:100%;max-height:70vh;border-radius:22px 22px 0 0;background:#000}
.wk-foot{display:flex;flex-wrap:wrap;align-items:center;gap:.8rem 1rem;padding:1rem 1.1rem .9rem;border-radius:0 0 22px 22px;
  background:linear-gradient(180deg,#0e327a,#06204f)}
.wk-foot h3{margin:0;margin-inline-end:auto;font:800 1.25rem/1.3 var(--font-display),sans-serif;text-shadow:0 2px 0 rgba(4,26,69,.7)}
.wk-btn{position:relative;display:inline-flex;align-items:center;gap:.5rem;padding:.8rem 1.3rem;border-radius:15px;text-decoration:none;cursor:pointer;border:0;
  font:800 1rem/1 var(--font-display),var(--font-body),sans-serif;color:#fff;text-shadow:0 1px 0 rgba(0,0,0,.3);
  background:linear-gradient(180deg,#2f8dff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.5),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #052a6b,0 10px 14px rgba(0,0,0,.4);
  transition:transform .15s,box-shadow .15s}
.wk-btn:hover{transform:translateY(-3px)}
.wk-btn:active{transform:translateY(3px);box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 1px 0 #083a96}
.wk-btn.wa{background:linear-gradient(180deg,#4cf08c,#1fb457);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 1px 0 #128c4a,0 2px 0 #128c4a,0 3px 0 #128c4a,0 4px 0 #0b5d33,0 10px 14px rgba(0,0,0,.4)}
.wk-close{position:absolute;z-index:3;top:-18px;left:-10px;width:54px;height:54px;padding:0;border:0;border-radius:50%;cursor:pointer;color:#fff;
  background:linear-gradient(180deg,#ff6b6b,#d11f2f);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 1px 0 #8f1020,0 2px 0 #8f1020,0 3px 0 #8f1020,0 4px 0 #62101a,0 12px 16px rgba(0,0,0,.5);
  transition:transform .15s}
.wk-close:hover{transform:scale(1.1) rotate(90deg)}
.wk-close svg{width:24px;height:24px}
.wk a:focus-visible,.wk button:focus-visible,.wk-modal a:focus-visible,.wk-modal button:focus-visible{outline:3px solid #fff;outline-offset:3px}

@media (max-width:700px){
  .wk-label{font-size:1rem;padding:.6rem 1rem;right:.75rem;top:.2rem;transform:none}
  .wk-lane{padding-top:3.6rem}
  .wk-foot h3{flex-basis:100%}
}
@media (prefers-reduced-motion:reduce){
  .wk-track{animation:none}
  .wk-lane{overflow-x:auto;-webkit-mask-image:none;mask-image:none}
  .wk-set[aria-hidden="true"]{display:none}
  .wk-card,.wk-dialog,.wk-modal,.wk-label i{animation:none;transition:none}
}
`;

function Card({
  w,
  hidden,
  load,
  onOpen,
}: {
  w: (typeof WORKS)[number];
  hidden: boolean;
  load: boolean;
  onOpen: (el: HTMLElement) => void;
}) {
  const onEnter = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    e.currentTarget.querySelector("video")?.play().catch(() => {});
  };
  const onLeave = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const v = e.currentTarget.querySelector("video");
    if (v) {
      v.pause();
      v.currentTime = 0.1;
    }
  };
  return (
    <button
      type="button"
      className="wk-card"
      title={w.title}
      aria-label={`تشغيل الفيديو: ${w.title}`}
      tabIndex={hidden ? -1 : 0}
      onClick={(e) => onOpen(e.currentTarget)}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
    >
      {/* No request at all until the section is close to the viewport (the files are 12–54 MB). */}
      <video
        className="wk-vid"
        src={load ? `${src(w.file)}#t=0.1` : undefined}
        muted
        loop
        playsInline
        preload={load ? "metadata" : "none"}
        aria-hidden="true"
        tabIndex={-1}
      />
      <span className="wk-play" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.500a1 1 0 0 0 0-1.800l-12-7.500A1 1 0 0 0 7 4.500z" />
        </svg>
      </span>
      <span className="wk-cap">{w.title}</span>
    </button>
  );
}

export default function Works() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [inView, setInView] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const loadVideos = useInView(sectionRef, { rootMargin: "300px", once: true });
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLElement | null>(null);

  const open = (i: number, el: HTMLElement) => {
    trigger.current = el;
    setOpenIdx(i);
  };
  const close = useCallback(() => {
    setOpenIdx(null);
    trigger.current?.focus();
  }, []);

  // pause the ticker while off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // modal: Esc, focus trap, scroll lock
  useEffect(() => {
    if (openIdx === null) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const nodes = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>("button, a[href], video[controls]")
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [openIdx, close]);

  const current = openIdx === null ? null : WORKS[openIdx];

  return (
    <section
      ref={sectionRef}
      className={`wk ${display.variable} ${body.variable}`}
      data-view={inView}
      data-modal={openIdx !== null}
      data-reverse={REVERSE}
      dir="rtl"
      lang="ar"
      aria-labelledby="wk-title"
    >
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <header className="wk-head">
        <h2 id="wk-title" className="wk-h2">أعمالنا</h2>
        <div className="wk-bar" aria-hidden="true" />
        <p className="wk-lead">
          شاهد نماذج حقيقية من أعمال لغة البيت وجودة التنفيذ. مرّر الماوس على أي فيديو لإيقاف الحركة، واضغط عليه لمشاهدته في نافذة مستقلة.
        </p>
      </header>

      <div className="wk-ticker">
        <div className="wk-label">
          <i aria-hidden="true" />
          أحدث أعمالنا
        </div>
        <div className="wk-lane">
          <div className="wk-track" style={{ "--n": WORKS.length } as CSSProperties}>
            <div className="wk-set">
              {WORKS.map((w, i) => (
                <Card key={w.file} w={w} hidden={false} load={loadVideos} onOpen={(el) => open(i, el)} />
              ))}
            </div>
            <div className="wk-set" aria-hidden="true">
              {WORKS.map((w, i) => (
                <Card key={`${w.file}-copy`} w={w} hidden load={loadVideos} onOpen={(el) => open(i, el)} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {current && (
        <div
          className="wk-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="wk-dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-label={current.title}>
            <button type="button" className="wk-close" ref={closeRef} onClick={close} aria-label="إغلاق الفيديو" title="إغلاق">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
            <video
              key={current.file}
              className="wk-player"
              src={src(current.file)}
              controls
              autoPlay
              playsInline
              title={current.title}
              aria-label={current.title}
            />
            <div className="wk-foot">
              <h3>{current.title}</h3>
              <a className="wk-btn" href={src(current.file)} target="_blank" rel="noopener noreferrer" title={`فتح ${current.title} في صفحة مستقلة`}>
                فتح في صفحة مستقلة
              </a>
              <a className="wk-btn wa" href={WA_URL} target="_blank" rel="noopener noreferrer" title="اطلب خدمتك عبر واتساب">
                اطلب خدمتك الآن
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}