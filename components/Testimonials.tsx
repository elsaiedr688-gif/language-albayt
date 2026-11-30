"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";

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
const SECONDS_PER_CARD = 7; // lower = faster ticker

/*
  ⚠️ آراء تجريبية للعرض فقط — استبدلها بآراء العملاء الحقيقية قبل النشر.
  name: اسم العميل | area: الحي | service: الخدمة | text: نص الرأي | rating: من 1 إلى 5
*/
const reviews = [
  {
    name: "محمد العتيبي",
    area: "حي النرجس",
    service: "كشف تسربات المياه",
    text: "كشفوا مكان التسريب بدقة من غير ما يكسروا بلاط الحمام، والشغل كان نظيف وسريع. أنصح بهم بشدة.",
    rating: 5,
  },
  {
    name: "سارة القحطاني",
    area: "حي الياسمين",
    service: "مكافحة الحشرات",
    text: "تعاملهم راقي وجودة المبيدات ممتازة، والبيت صار نظيف تماماً بعد الزيارة.",
    rating: 5,
  },
  {
    name: "عبدالله الدوسري",
    area: "حي الملقا",
    service: "كشف تسريب المسابح",
    text: "المسبح كان يخسر ماء كل يوم، وحددوا التسريب بالأجهزة من أول مرة وأصلحوه بدون تكسير.",
    rating: 5,
  },
  {
    name: "فهد الشمري",
    area: "حي الروضة",
    service: "تمديد غاز مركزي",
    text: "تنفيذ متقن وأسعار مناسبة، والفني شرح لي كل خطوة والتزموا بالموعد.",
    rating: 5,
  },
  {
    name: "نورة الحربي",
    area: "حي العليا",
    service: "غسيل خزانات",
    text: "غسيل وتعقيم كامل للخزان، وسلموا لي تقرير بالشغل. شغل نظيف ومحترم.",
    rating: 4,
  },
  {
    name: "خالد المطيري",
    area: "حي النخيل",
    service: "عوازل مائية",
    text: "حلوا مشكلة الرطوبة في السطح اللي تعبتني سنين، وجاء الشتاء ولا نقطة ماء.",
    rating: 5,
  },
  {
    name: "ريم الزهراني",
    area: "حي الواحة",
    service: "تسليك مجاري",
    text: "وصلوا بسرعة وفتحوا المجاري بالضغط ونظفوا المكان بعد الشغل. شكراً لكم.",
    rating: 5,
  },
  {
    name: "ياسر السبيعي",
    area: "حي الصحافة",
    service: "نقل أثاث مع التخزين",
    text: "نقلوا أثاث البيت بدون خدش وحطوه بمستودع مستقل، تعامل ممتاز وأمانة.",
    rating: 5,
  },
  {
    name: "منال الغامدي",
    area: "حي الرمال",
    service: "تنسيق حدائق",
    text: "حديقتي صارت تحفة بعد تنسيقهم، ذوق راقي وصيانة منتظمة.",
    rating: 5,
  },
  {
    name: "بندر العنزي",
    area: "حي قرطبة",
    service: "كشف خطوط الحريق",
    text: "فحصوا خطوط الحريق في مبنى الشركة وطلعوا الخلل بدقة وأصلحوه مع ضمان.",
    rating: 4,
  },
];

type Review = (typeof reviews)[number];

const AVATARS = [
  ["#38c8ff", "#0a4cc4"],
  ["#ffb347", "#f2711c"],
  ["#5cf59a", "#128c4a"],
  ["#b79cff", "#6d3fd1"],
  ["#ff6b8b", "#c4123f"],
];

const STAR =
  "M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z";
const QUOTE =
  "M9.5 6C6 7.2 4 10 4 14v4h6v-6H7c0-2 1-3.5 3-4zm9 0c-3.5 1.2-5.5 4-5.5 8v4h6v-6h-3c0-2 1-3.5 3-4z";

const css = `
.rv{--ice:#bfe9ff;position:relative;direction:rtl;color:#fff;overflow-x:clip;font-family:var(--font-body),system-ui,sans-serif;
  background:#041a45}
.rv *,.rv *::before,.rv *::after{box-sizing:border-box}
.rv-section{position:relative;overflow:hidden;isolation:isolate;padding:clamp(4rem,8vw,7rem) 0 clamp(4rem,8vw,7rem);
  background:radial-gradient(45% 35% at 80% 12%,rgba(0,174,255,.28),transparent 70%),
    radial-gradient(40% 40% at 8% 92%,rgba(10,76,196,.45),transparent 70%),
    linear-gradient(180deg,#041a45 0%,#06255f 55%,#041a45 100%)}
.rv-section::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.5;
  background:linear-gradient(rgba(0,174,255,.12) 1px,transparent 1px) 0 0/64px 64px,linear-gradient(90deg,rgba(0,174,255,.12) 1px,transparent 1px) 0 0/64px 64px;
  -webkit-mask-image:linear-gradient(180deg,transparent,#000 40%,transparent);mask-image:linear-gradient(180deg,transparent,#000 40%,transparent)}

.rv-head{text-align:center;padding:0 clamp(1.25rem,6vw,6rem);margin-bottom:clamp(2rem,4vw,3rem)}
.rv-badge{display:inline-flex;align-items:center;gap:.5rem;padding:.4rem 1rem;border-radius:999px;font-weight:700;font-size:.92rem;color:var(--ice);
  border:1px solid rgba(127,224,255,.32);background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 8px 18px rgba(0,0,0,.25)}
.rv-badge svg{width:16px;height:16px;fill:#ffc83d}
.rv-h2{margin:.9rem 0 0;font-family:var(--font-display),sans-serif;font-weight:800;font-size:clamp(2.6rem,6vw,4.6rem);line-height:1.12;color:#e8f6ff;
  text-shadow:0 1px 0 #7fcfff,0 2px 0 #4db8ff,0 3px 0 #1f8fe6,0 4px 0 #0f6fd0,0 5px 0 #0a56b0,0 6px 0 #08418f,0 7px 0 #063376,0 8px 0 #052a63,0 14px 18px rgba(0,0,0,.5),0 0 50px rgba(0,174,255,.4)}
.rv-bar{width:96px;height:9px;margin:1rem auto 1.3rem;border-radius:9px;background:linear-gradient(90deg,#38c8ff,#0a4cc4);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #052a6b,0 10px 14px rgba(0,0,0,.4),0 0 20px rgba(0,174,255,.5)}
.rv-sub{max-width:44rem;margin:0 auto;color:#d6ecff;font-size:clamp(1.02rem,1.5vw,1.18rem);line-height:2}

/* tickers */
.rv-ticker{position:relative;display:grid;gap:.4rem}
.rv-lane{position:relative;direction:ltr;overflow:hidden;padding:2.2rem 0 2.8rem;
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent);mask-image:linear-gradient(90deg,transparent,#000 7%,#000 93%,transparent)}
.rv-lane::before{content:"";position:absolute;left:0;right:0;top:1.4rem;bottom:1.9rem;pointer-events:none;
  background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,.012));border-block:1px solid rgba(120,210,255,.28);
  box-shadow:0 0 36px rgba(0,174,255,.14),inset 0 0 36px rgba(0,174,255,.07)}
.rv-track{position:relative;display:flex;width:max-content;animation:rvMove calc(var(--n) * ${SECONDS_PER_CARD}s) linear infinite}
.rv-lane[data-dir="rtl"] .rv-track{animation-direction:reverse}
.rv-track:hover,.rv-track:focus-within,.rv[data-view="false"] .rv-track{animation-play-state:paused}
@keyframes rvMove{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.rv-set{display:flex;flex:none;align-items:stretch;gap:1.6rem;padding-right:1.6rem}

.rv-label{position:absolute;z-index:5;top:2.2rem;right:clamp(.75rem,5vw,5rem);display:inline-flex;align-items:center;gap:.7rem;padding:.8rem 1.4rem;border-radius:18px;
  font:800 1.2rem/1 var(--font-display),sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.3);background:linear-gradient(180deg,#2f8dff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #052a6b,0 16px 22px rgba(0,0,0,.45),0 0 30px rgba(0,174,255,.45)}
.rv-label i{width:.8rem;height:.8rem;border-radius:50%;background:#4cf08c;box-shadow:0 0 0 4px rgba(76,240,140,.3);animation:rvBlink 1.4s ease-in-out infinite}
@keyframes rvBlink{50%{opacity:.35;box-shadow:0 0 0 8px rgba(76,240,140,0)}}

/* card */
.rv-card{position:relative;flex:none;direction:rtl;text-align:right;display:flex;flex-direction:column;gap:.9rem;
  width:clamp(290px,27vw,370px);min-height:252px;padding:1.4rem 1.3rem 1.2rem;border-radius:26px;margin:0;
  background:linear-gradient(155deg,#134aa6 0%,#0a2e78 55%,#06204f 100%);border:1px solid rgba(127,224,255,.4);
  transform:perspective(900px) rotateX(0) rotateY(0) translateY(0) scale(1);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -8px 16px rgba(0,0,0,.25),
    0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #062f80,0 4px 0 #062f80,0 5px 0 #041f4d,0 6px 0 #041f4d,0 24px 30px rgba(0,0,0,.45);
  transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s ease,border-color .3s ease}
.rv-card::after{content:"";position:absolute;inset:2px 2px 55% 2px;border-radius:24px 24px 50% 50%;background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,0));pointer-events:none}
.rv-card:hover{transform:perspective(900px) rotateX(6deg) translateY(-12px) scale(1.04);border-color:rgba(127,224,255,.85);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #062f80,0 4px 0 #062f80,0 5px 0 #041f4d,0 6px 0 #041f4d,0 38px 44px rgba(0,0,0,.5),0 0 40px rgba(0,174,255,.6)}
.rv-top{display:flex;align-items:center;justify-content:space-between;gap:.8rem}
.rv-quote{flex:none;width:46px;height:46px;border-radius:15px;display:grid;place-items:center;background:linear-gradient(180deg,#38c8ff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.65),0 1px 0 #062f80,0 2px 0 #062f80,0 3px 0 #062f80,0 4px 0 #062f80,0 10px 14px rgba(0,0,0,.38)}
.rv-quote svg{width:22px;height:22px;fill:#fff;filter:drop-shadow(0 2px 1px rgba(0,0,0,.3))}
.rv-stars{display:flex;gap:.18rem;direction:ltr}
.rv-stars svg{width:21px;height:21px;fill:#ffc83d;filter:drop-shadow(0 2px 0 #b8860b) drop-shadow(0 4px 4px rgba(0,0,0,.35))}
.rv-stars svg[data-off="true"]{fill:rgba(255,255,255,.22);filter:drop-shadow(0 2px 0 rgba(0,0,0,.25))}
.rv-text{margin:0;color:#eef7ff;font-size:1.04rem;line-height:1.95;flex:1}
.rv-foot{display:flex;align-items:center;gap:.8rem;padding-top:.9rem;border-top:1px solid rgba(255,255,255,.18)}
.rv-av{flex:none;width:52px;height:52px;border-radius:50%;display:grid;place-items:center;font:800 1.4rem/1 var(--font-display),sans-serif;color:#fff;
  background:linear-gradient(160deg,var(--a1),var(--a2));border:3px solid rgba(255,255,255,.55);text-shadow:0 2px 0 rgba(0,0,0,.25);
  box-shadow:inset 0 3px 0 rgba(255,255,255,.4),0 1px 0 rgba(0,0,0,.3),0 2px 0 rgba(0,0,0,.3),0 3px 0 rgba(0,0,0,.3),0 4px 0 rgba(0,0,0,.32),0 10px 12px rgba(0,0,0,.38)}
.rv-who{min-width:0;display:grid;gap:.1rem}
.rv-who strong{font:800 1.08rem/1.3 var(--font-display),sans-serif;text-shadow:0 2px 0 rgba(4,26,69,.7)}
.rv-who small{font-size:.86rem;color:var(--ice)}
.rv-tag{margin-inline-start:auto;flex:none;padding:.3rem .75rem;border-radius:11px;font-size:.8rem;font-weight:700;color:#fff;
  background:linear-gradient(180deg,#2f8dff,#0a4cc4);box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 2px 0 #052a6b,0 6px 8px rgba(0,0,0,.3)}

@media (max-width:700px){
  .rv-label{position:static;margin:0 auto .2rem;width:fit-content;font-size:1rem;padding:.6rem 1rem}
  .rv-card{width:290px;min-height:240px}
  .rv-tag{display:none}
}
@media (prefers-reduced-motion:reduce){
  .rv-track{animation:none}
  .rv-lane{overflow-x:auto;-webkit-mask-image:none;mask-image:none}
  .rv-set[aria-hidden="true"]{display:none}
  .rv-card,.rv-label i{transition:none;animation:none}
}
`;

function Stars({ n }: { n: number }) {
  return (
    <span className="rv-stars" role="img" aria-label={`تقييم ${n} من 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 24 24" data-off={i >= n} aria-hidden="true">
          <path d={STAR} />
        </svg>
      ))}
    </span>
  );
}

function ReviewCard({ r, idx }: { r: Review; idx: number }) {
  const [a1, a2] = AVATARS[idx % AVATARS.length];
  return (
    <article
      className="rv-card"
      style={{ "--a1": a1, "--a2": a2 } as CSSProperties}
      aria-label={`رأي ${r.name}`}
    >
      <div className="rv-top">
        <span className="rv-quote" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d={QUOTE} />
          </svg>
        </span>
        <Stars n={r.rating} />
      </div>
      <blockquote className="rv-text" style={{ margin: 0 }}>
        {r.text}
      </blockquote>
      <footer className="rv-foot">
        <span className="rv-av" aria-hidden="true">
          {r.name.trim().charAt(0)}
        </span>
        <span className="rv-who">
          <strong>{r.name}</strong>
          <small>{r.area} · الرياض</small>
        </span>
        <span className="rv-tag">{r.service}</span>
      </footer>
    </article>
  );
}

function Lane({
  items,
  offset,
  dir,
  label,
}: {
  items: Review[];
  offset: number;
  dir: "ltr" | "rtl";
  label?: string;
}) {
  return (
    <div className="rv-ticker">
      {label && (
        <div className="rv-label">
          <i aria-hidden="true" />
          {label}
        </div>
      )}
      <div className="rv-lane" data-dir={dir}>
        <div className="rv-track" style={{ "--n": items.length } as CSSProperties}>
          <div className="rv-set">
            {items.map((r, i) => (
              <ReviewCard key={r.name} r={r} idx={offset + i} />
            ))}
          </div>
          <div className="rv-set" aria-hidden="true">
            {items.map((r, i) => (
              <ReviewCard key={`${r.name}-copy`} r={r} idx={offset + i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(true);

  // pause the tickers while the section is off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const half = Math.ceil(reviews.length / 2);

  return (
    <div className={`rv ${display.variable} ${body.variable}`} data-view={inView} dir="rtl" lang="ar">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section ref={sectionRef} className="rv-section" aria-labelledby="rv-title">
        <header className="rv-head">
          <span className="rv-badge">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={STAR} />
            </svg>
            آراء عملائنا
          </span>
          <h2 id="rv-title" className="rv-h2">ماذا يقول عملاؤنا عنا</h2>
          <div className="rv-bar" aria-hidden="true" />
          <p className="rv-sub">
            ثقة عملائنا هي أكبر رصيد لنا، وهذه بعض تجاربهم مع خدمات لغة البيت. مرّر الماوس على أي رأي لإيقاف الحركة.
          </p>
        </header>

        <Lane items={reviews.slice(0, half)} offset={0} dir="ltr" label="آراء العملاء" />
        <Lane items={reviews.slice(half)} offset={half} dir="rtl" />
      </section>
    </div>
  );
}