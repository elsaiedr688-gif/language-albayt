"use client";

import { useState, type CSSProperties, type FormEvent } from "react";
import { WORK_HOURS } from "@/data/workHours";
import { JAZAN_LINE } from "@/data/contactLines";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import {
  Clock,
  EnvelopeSimple,
  MapPin,
  PaperPlaneTilt,
  PhoneCall,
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

/* ---------- Edit these ---------- */
const WA_NUMBER = "966551184634";
const PHONE_E164 = "+966551184634";
const PHONE_LABEL = "055 118 4634";
const SERVICE_AREA = "الرياض وجازان والدمام، نصل إليك في موقعك";
const EMAIL = ""; // e.g. "info@language-albayt.com" — leave empty to hide the email row

const socials = [
  {
    id: "tiktok",
    title: "حساب لغة البيت على تيك توك",
    href: "https://www.tiktok.com/@albayt2002",
    path: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z",
    c1: "#3a3a3f", c2: "#0a0a0c", edge: "#050506", deep: "#000000", glow: "rgba(37,244,238,.6)",
  },
  {
    id: "youtube",
    title: "قناة لغة البيت على يوتيوب",
    href: "https://www.youtube.com/channel/UCg4Y_om2DMB3KnGi2AZSv3g",
    path: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.6 15.62V8.38L15.88 12 9.6 15.62z",
    c1: "#ff5a4d", c2: "#e00000", edge: "#a30000", deep: "#6e0000", glow: "rgba(255,40,40,.65)",
  },
  {
    id: "facebook",
    title: "صفحة لغة البيت على فيسبوك",
    href: "https://www.facebook.com/people/%D9%84%D8%BA%D9%87-%D8%A7%D9%84%D8%A8%D9%8A%D8%AA/pfbid035aPG6em4nB23dAoGbBK2Y5uHfunWfXmFKtNsFx5kMFZHZ1rsN2t6KkjprvD3FZtRl/",
    path: "M22.68 0H1.32C.59 0 0 .59 0 1.32v21.36C0 23.41.59 24 1.32 24h11.5v-9.29H9.69v-3.62h3.13V8.41c0-3.1 1.89-4.79 4.66-4.79 1.32 0 2.46.1 2.79.14v3.24h-1.92c-1.5 0-1.79.72-1.79 1.76v2.31h3.59l-.47 3.62h-3.12V24h6.12c.73 0 1.32-.59 1.32-1.32V1.32C24 .59 23.41 0 22.68 0z",
    c1: "#4a9bff", c2: "#1558c9", edge: "#0f449a", deep: "#0a2f6e", glow: "rgba(24,119,242,.7)",
  },
  {
    id: "x",
    title: "حساب لغة البيت على منصة إكس",
    href: "https://x.com/albayt2002",
    path: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z",
    c1: "#5a6169", c2: "#15181c", edge: "#07080a", deep: "#000000", glow: "rgba(190,200,215,.55)",
  },
  {
    id: "pinterest",
    title: "حساب لغة البيت على بنترست",
    href: "https://www.pinterest.com/albaytsa/",
    path: "M12.02 0C5.39 0 0 5.38 0 12.02c0 5.09 3.16 9.43 7.63 11.18-.1-.95-.2-2.41.04-3.45.22-.94 1.41-5.97 1.41-5.97s-.36-.72-.36-1.78c0-1.67.97-2.92 2.17-2.92 1.02 0 1.52.77 1.52 1.69 0 1.03-.66 2.57-.99 4-.28 1.19.6 2.17 1.77 2.17 2.13 0 3.77-2.25 3.77-5.49 0-2.87-2.06-4.88-5.01-4.88-3.41 0-5.41 2.56-5.41 5.2 0 1.03.4 2.13.89 2.73.1.12.11.22.08.34-.09.38-.29 1.19-.33 1.36-.05.22-.18.27-.4.16-1.5-.7-2.44-2.89-2.44-4.65 0-3.79 2.75-7.27 7.93-7.27 4.16 0 7.4 2.97 7.4 6.93 0 4.14-2.61 7.47-6.23 7.47-1.22 0-2.36-.63-2.75-1.38l-.75 2.86c-.27 1.04-1 2.35-1.49 3.15 1.12.35 2.31.54 3.54.54 6.63 0 12.02-5.38 12.02-12.02S18.65 0 12.02 0z",
    c1: "#ff3d57", c2: "#b5001a", edge: "#82000f", deep: "#55000a", glow: "rgba(230,0,35,.65)",
  },
];

const clean = (v: string, max: number) =>
  v.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, max);

const css = `
.ct{--ice:#bfe9ff;position:relative;direction:rtl;color:#fff;overflow-x:clip;font-family:var(--font-body),system-ui,sans-serif;background:#041a45}
.ct *,.ct *::before,.ct *::after{box-sizing:border-box}
.ct-section{position:relative;overflow:hidden;isolation:isolate;scroll-margin-top:5rem;padding:clamp(4rem,8vw,7rem) clamp(1rem,5vw,4rem) clamp(4rem,8vw,7rem);
  background:radial-gradient(45% 35% at 20% 10%,rgba(0,174,255,.26),transparent 70%),radial-gradient(40% 40% at 90% 92%,rgba(10,76,196,.45),transparent 70%),
    linear-gradient(180deg,#041a45 0%,#06255f 60%,#041a45 100%)}
.ct-section::before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;opacity:.5;
  background:linear-gradient(rgba(0,174,255,.12) 1px,transparent 1px) 0 0/64px 64px,linear-gradient(90deg,rgba(0,174,255,.12) 1px,transparent 1px) 0 0/64px 64px;
  -webkit-mask-image:linear-gradient(180deg,transparent,#000 40%,transparent);mask-image:linear-gradient(180deg,transparent,#000 40%,transparent)}

.ct-head{text-align:center;margin-bottom:clamp(2.2rem,4vw,3.4rem)}
.ct-h2{margin:0;font-family:var(--font-display),sans-serif;font-weight:800;font-size:clamp(3rem,7vw,5.2rem);line-height:1.1;color:#e8f6ff;
  text-shadow:0 1px 0 #7fcfff,0 2px 0 #4db8ff,0 3px 0 #1f8fe6,0 4px 0 #0f6fd0,0 5px 0 #0a56b0,0 6px 0 #08418f,0 7px 0 #063376,0 8px 0 #052a63,0 14px 18px rgba(0,0,0,.5),0 0 50px rgba(0,174,255,.4)}
.ct-bar{width:96px;height:9px;margin:1rem auto 1.3rem;border-radius:9px;background:linear-gradient(90deg,#38c8ff,#0a4cc4);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #052a6b,0 10px 14px rgba(0,0,0,.4),0 0 20px rgba(0,174,255,.5)}
.ct-sub{max-width:40rem;margin:0 auto;color:#d6ecff;font-size:clamp(1.02rem,1.5vw,1.18rem);line-height:2}

.ct-grid{position:relative;display:grid;grid-template-columns:1.15fr 1fr;gap:clamp(1.5rem,4vw,3rem);max-width:1180px;margin:0 auto;align-items:start;perspective:1600px}

/* shared 3D panel */
.ct-panel{position:relative;border-radius:32px;padding:clamp(1.4rem,3vw,2.2rem);background:linear-gradient(160deg,#164ba8 0%,#0a2a6b 55%,#06204f 100%);border:1px solid rgba(255,255,255,.24);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -10px 24px rgba(0,0,0,.25),
    0 1px 0 #0a4cc4,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #052a6b,0 7px 0 #052a6b,0 8px 0 #041f4d,0 9px 0 #041f4d,
    0 36px 56px rgba(0,0,0,.5),0 0 50px rgba(0,174,255,.2)}
.ct-panel::before{content:"";position:absolute;inset:2px 2px 60% 2px;border-radius:30px 30px 50% 50%;background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,0));pointer-events:none}
.ct-info{transform:rotateY(5deg);transform-origin:0 50%;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.ct-info:hover{transform:rotateY(0deg)}
.ct-title{display:inline-flex;align-items:center;gap:.55rem;margin:0 0 1.3rem;font:800 1.35rem/1.3 var(--font-display),sans-serif;text-shadow:0 2px 0 rgba(4,26,69,.75)}
.ct-title::before{content:"";width:10px;height:10px;border-radius:4px;background:linear-gradient(180deg,#7fe0ff,#00a8f3);box-shadow:0 0 12px rgba(0,174,255,.8)}

/* form */
.ct-form{position:relative;display:grid;gap:1.1rem}
.ct-row{display:grid;grid-template-columns:1fr 1fr;gap:1.1rem}
.ct-field{display:grid;gap:.45rem}
.ct-field label{font-weight:700;font-size:.95rem;color:var(--ice)}
.ct-field label b{color:#ff9aa8;margin-inline-start:.2rem}
.ct-input{width:100%;padding:.95rem 1.1rem;border-radius:16px;font:500 1.02rem/1.5 var(--font-body),sans-serif;color:#fff;
  background:linear-gradient(180deg,#041a45,#082a68);border:1px solid rgba(127,224,255,.28);
  box-shadow:inset 0 4px 10px rgba(0,0,0,.5),inset 0 -1px 0 rgba(255,255,255,.08),0 1px 0 rgba(255,255,255,.12);
  transition:border-color .2s,box-shadow .2s,transform .2s;outline:none}
.ct-input::placeholder{color:rgba(191,233,255,.5)}
.ct-input:focus{border-color:#38c8ff;transform:translateY(-1px);
  box-shadow:inset 0 4px 10px rgba(0,0,0,.5),0 0 0 4px rgba(0,174,255,.28),0 10px 20px rgba(0,0,0,.3)}
.ct-input:user-invalid{border-color:#ff7a8d}
textarea.ct-input{min-height:140px;resize:vertical}

.ct-btn{--edge:#128c4a;--deep:#0b5d33;position:relative;display:flex;align-items:center;justify-content:center;gap:.7rem;width:100%;margin-top:.3rem;padding:1.1rem 1.5rem;border:0;border-radius:20px;cursor:pointer;
  font:800 1.3rem/1.2 var(--font-display),var(--font-body),sans-serif;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.25);background:linear-gradient(180deg,#4cf08c,#1fb457);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.65),inset 0 -4px 6px rgba(0,0,0,.18),0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--edge),0 5px 0 var(--edge),0 6px 0 var(--edge),0 7px 0 var(--deep),0 8px 0 var(--deep),
    0 20px 26px rgba(0,0,0,.42),0 0 34px rgba(37,211,102,.35);
  transition:transform .15s ease,box-shadow .15s ease,filter .2s}
.ct-btn::after{content:"";position:absolute;inset:2px 2px 52% 2px;border-radius:18px 18px 40% 40%;background:linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,0));pointer-events:none}
.ct-btn:hover{transform:translateY(-4px);filter:brightness(1.07)}
.ct-btn:active{transform:translateY(6px);box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 1px 0 var(--edge),0 2px 0 var(--deep),0 6px 10px rgba(0,0,0,.5)}
.ct-btn:focus-visible,.ct a:focus-visible{outline:3px solid #fff;outline-offset:3px}
.ct-note{margin:0;text-align:center;font-size:.9rem;color:rgba(214,236,255,.75);line-height:1.7}
.ct-ok.ct-err{color:#ffe3e7;background:rgba(255,90,110,.2);border-color:rgba(255,122,141,.6)}
.ct-ok{display:flex;align-items:center;gap:.6rem;padding:.8rem 1rem;border-radius:14px;font-weight:700;color:#eafff2;
  background:rgba(37,211,102,.2);border:1px solid rgba(76,240,140,.5);animation:ctPop .4s cubic-bezier(.2,.8,.2,1)}
@keyframes ctPop{from{opacity:0;transform:translateY(8px) scale(.97)}to{opacity:1;transform:none}}

/* info items */
.ct-list{list-style:none;margin:0;padding:0;display:grid;gap:.9rem}
.ct-item{display:flex;align-items:center;gap:.95rem;padding:.8rem .9rem;border-radius:20px;text-decoration:none;color:#fff;
  background:linear-gradient(150deg,rgba(255,255,255,.14),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 3px 0 #052a6b;
  transition:transform .2s ease,box-shadow .2s ease,background .2s}
a.ct-item:hover{transform:translateY(-4px);background:linear-gradient(150deg,rgba(255,255,255,.26),rgba(0,174,255,.18));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 5px 0 #052a6b,0 14px 20px rgba(0,0,0,.4),0 0 22px rgba(0,174,255,.45)}
.ct-ico{flex:none;width:52px;height:52px;border-radius:16px;display:grid;place-items:center;color:#fff;background:linear-gradient(180deg,#38c8ff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.7),0 3px 0 #062f80,0 9px 12px rgba(0,0,0,.35)}
.ct-item small{display:block;font-size:.82rem;color:var(--ice)}
.ct-item strong{display:block;margin-top:.1rem;font:800 1.05rem/1.4 var(--font-display),var(--font-body),sans-serif;text-shadow:0 2px 0 rgba(4,26,69,.6)}
.ct-num{direction:ltr;unicode-bidi:isolate;display:inline-block;letter-spacing:.02em}

/* social */
.ct-social{margin-top:1.6rem;padding-top:1.4rem;border-top:1px solid rgba(127,224,255,.25)}
.ct-social ul{display:flex;flex-wrap:wrap;gap:1rem;list-style:none;margin:0;padding:0;perspective:700px}
.ct-sb{--s:56px;position:relative;display:grid;place-items:center;width:var(--s);height:var(--s);border-radius:17px;color:#fff;text-decoration:none;
  background:linear-gradient(160deg,var(--c1),var(--c2));border:1px solid rgba(255,255,255,.3);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -5px 8px rgba(0,0,0,.25),0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--edge),0 5px 0 var(--deep),0 6px 0 var(--deep),0 14px 18px rgba(0,0,0,.42);
  transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s ease,filter .2s}
.ct-sb::after{content:"";position:absolute;inset:2px 2px 50% 2px;border-radius:15px 15px 40% 40%;background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,0));pointer-events:none}
.ct-sb svg{position:relative;z-index:1;width:46%;height:46%;fill:currentColor;filter:drop-shadow(0 2px 2px rgba(0,0,0,.45))}
.ct-sb[data-k="tiktok"] svg{filter:drop-shadow(-1px -1px 0 #25f4ee) drop-shadow(1px 1px 0 #fe2c55) drop-shadow(0 2px 2px rgba(0,0,0,.4))}
.ct-sb:hover,.ct-sb:focus-visible{transform:translateY(-7px) rotateX(14deg);filter:brightness(1.1);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.65),inset 0 -5px 8px rgba(0,0,0,.2),0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--edge),0 5px 0 var(--deep),0 6px 0 var(--deep),0 24px 26px rgba(0,0,0,.5),0 0 28px var(--glow)}

@media (max-width:900px){
  .ct-grid{grid-template-columns:1fr}
  .ct-info{transform:none}
}
@media (max-width:560px){
  .ct-row{grid-template-columns:1fr}
  .ct-sb{--s:52px}
}
@media (prefers-reduced-motion:reduce){
  .ct *{animation:none!important;transition:none!important}
  .ct-info{transform:none}
}
`;

export default function ContactSection() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = clean(String(data.get("name") ?? ""), 80);
    const phone = clean(String(data.get("phone") ?? ""), 25);
    const email = clean(String(data.get("email") ?? ""), 100);
    const message = clean(String(data.get("message") ?? ""), 1000);
    if (!name || !phone || !message) return;
    if (phone.replace(/[^0-9٠-٩]/g, "").length < 7) {
      setError("من فضلك اكتب رقم هاتف صحيح.");
      return;
    }
    setError("");

    const lines = [
      "السلام عليكم، لديّ استفسار من موقع لغة البيت:",
      "",
      `👤 الاسم: ${name}`,
      `📞 الهاتف: ${phone}`,
      ...(email ? [`✉️ البريد: ${email}`] : []),
      `💬 الرسالة: ${message}`,
    ];
    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

    const w = window.open(url, "_blank", "noopener,noreferrer");
    if (!w) window.location.href = url; // popup blocked
    setSent(true);
    form.reset();
    window.setTimeout(() => setSent(false), 8000);
  };

  return (
    <div id="contact" className={`ct ${display.variable} ${body.variable}`} dir="rtl" lang="ar">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section className="ct-section" aria-labelledby="ct-title">
        <header className="ct-head">
          <h2 id="ct-title" className="ct-h2">اتصل بنا</h2>
          <div className="ct-bar" aria-hidden="true" />
          <p className="ct-sub">
            املأ النموذج وسيصل طلبك مباشرة إلى فريق لغة البيت على واتساب، ونرد عليك في أسرع وقت.
          </p>
        </header>

        <div className="ct-grid">
          {/* form */}
          <div className="ct-panel">
            <h3 className="ct-title">أرسل لنا رسالتك</h3>
            <form className="ct-form" onSubmit={onSubmit}>
              <div className="ct-row">
                <div className="ct-field">
                  <label htmlFor="ct-name">الاسم<b aria-hidden="true">*</b></label>
                  <input id="ct-name" name="name" className="ct-input" type="text" placeholder="اكتب اسمك" autoComplete="name" required maxLength={80} />
                </div>
                <div className="ct-field">
                  <label htmlFor="ct-phone">الهاتف<b aria-hidden="true">*</b></label>
                  <input
                    id="ct-phone"
                    name="phone"
                    className="ct-input"
                    type="tel"
                    inputMode="tel"
                    placeholder="05xxxxxxxx"
                    autoComplete="tel"
                    required
                    maxLength={25}
                  />
                </div>
              </div>

              <div className="ct-field">
                <label htmlFor="ct-email">البريد الإلكتروني (اختياري)</label>
                <input id="ct-email" name="email" className="ct-input" type="email" placeholder="name@example.com" autoComplete="email" maxLength={100} />
              </div>

              <div className="ct-field">
                <label htmlFor="ct-message">الرسالة<b aria-hidden="true">*</b></label>
                <textarea id="ct-message" name="message" className="ct-input" placeholder="اكتب تفاصيل الخدمة التي تحتاجها" required maxLength={1000} />
              </div>

              <button type="submit" className="ct-btn">
                <WhatsappLogo size={28} weight="fill" aria-hidden="true" />
                <span>اتصل بنا</span>
                <PaperPlaneTilt size={24} weight="fill" aria-hidden="true" />
              </button>

              <p className="ct-note">بالضغط على الزر سيتم فتح واتساب برسالة جاهزة بالبيانات التي كتبتها.</p>

              <div aria-live="polite">
                {error && (
                  <div className="ct-ok ct-err" role="alert">
                    {error}
                  </div>
                )}
                {sent && (
                  <div className="ct-ok" role="status">
                    <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
                    تم تجهيز رسالتك في واتساب، اضغط إرسال هناك لإتمام الطلب.
                  </div>
                )}
              </div>
            </form>
          </div>

          {/* info */}
          <aside className="ct-panel ct-info" aria-label="معلومات التواصل">
            <h3 className="ct-title">معلومات التواصل</h3>
            <ul className="ct-list">
              <li>
                <div className="ct-item">
                  <span className="ct-ico" aria-hidden="true"><MapPin size={26} weight="duotone" /></span>
                  <span><small>منطقة الخدمة</small><strong>{SERVICE_AREA}</strong></span>
                </div>
              </li>
              <li>
                <a className="ct-item" href={`tel:${PHONE_E164}`} title={`اتصال مباشر ${PHONE_LABEL}`}>
                  <span className="ct-ico" aria-hidden="true"><PhoneCall size={26} weight="duotone" /></span>
                  <span><small>الرياض والدمام (اتصال مباشر)</small><strong className="ct-num">{PHONE_LABEL}</strong></span>
                </a>
              </li>
              <li>
                <a className="ct-item" href={`tel:${JAZAN_LINE.e164}`} title={`اتصال مباشر بفرع جازان ${JAZAN_LINE.display}`}>
                  <span className="ct-ico" aria-hidden="true"><PhoneCall size={26} weight="duotone" /></span>
                  <span><small>جازان (اتصال وواتساب)</small><strong className="ct-num">{JAZAN_LINE.display}</strong></span>
                </a>
              </li>
              <li>
                <a
                  className="ct-item"
                  href={`https://wa.me/${WA_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`تواصل عبر واتساب ${PHONE_LABEL}`}
                >
                  <span className="ct-ico" aria-hidden="true"><WhatsappLogo size={26} weight="fill" /></span>
                  <span><small>واتساب</small><strong className="ct-num">{PHONE_LABEL}</strong></span>
                </a>
              </li>
              {EMAIL && (
                <li>
                  <a className="ct-item" href={`mailto:${EMAIL}`} title={`راسلنا على ${EMAIL}`}>
                    <span className="ct-ico" aria-hidden="true"><EnvelopeSimple size={26} weight="duotone" /></span>
                    <span><small>البريد الإلكتروني</small><strong className="ct-num">{EMAIL}</strong></span>
                  </a>
                </li>
              )}
              <li>
                <div className="ct-item">
                  <span className="ct-ico" aria-hidden="true"><Clock size={26} weight="duotone" /></span>
                  <span><small>ساعات العمل</small><strong>{WORK_HOURS}</strong></span>
                </div>
              </li>
            </ul>

            <div className="ct-social">
              <h3 className="ct-title" style={{ marginBottom: "1.1rem" }}>تابعنا على وسائل التواصل</h3>
              <ul aria-label="حسابات لغة البيت على وسائل التواصل الاجتماعي">
                {socials.map((s) => (
                  <li key={s.id}>
                    <a
                      className="ct-sb"
                      data-k={s.id}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      title={s.title}
                      aria-label={s.title}
                      style={{ "--c1": s.c1, "--c2": s.c2, "--edge": s.edge, "--deep": s.deep, "--glow": s.glow } as CSSProperties}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d={s.path} /></svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}