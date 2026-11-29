"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import {
  ArrowUp,
  Bug,
  CaretLeft,
  Clock,
  Drop,
  Flame,
  House,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Shower,
  Sparkle,
  Tree,
  Truck,
  Waves,
  WhatsappLogo,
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

/* ---------- نفس البيانات والروابط الموجودة في الهيدر بالضبط ---------- */
const WHATSAPP_URL =
  "https://wa.me/966551184634?text=" +
  encodeURIComponent("السلام عليكم، أريد الاستفسار عن خدماتكم");
const PHONE_LABEL = "055 118 4634";
const PHONE_E164 = "+966551184634";
const SERVICES_BASE = "/our-services";
const PAGES = {
  home: "/",
  about: "/about-us",
  contact: "/contact-us",
  privacy: "/privacy-policy",
};

const services = [
  { t: "كشف تسريب المسابح", d: "بدون تكسير", Icon: Waves, slug: "كشف-تسريب-المسابح" },
  { t: "كشف تسربات المياه", d: "إصلاح فوري مع الضمان", Icon: Drop, slug: "كشف-تسربات-المياه" },
  { t: "كشف خطوط الحريق", d: "فحص كامل للتمديدات", Icon: Flame, slug: "كشف-خطوط-الحريق" },
  { t: "تمديد غاز مركزي", d: "أسعار مميزة", Icon: Wrench, slug: "شركه-تمديد-غاز-مركزي" },
  { t: "عوازل مائية", d: "ضد الرطوبة والأمطار", Icon: ShieldCheck, slug: "شركة-عوازل-مائيه" },
  { t: "مكافحة الحشرات", d: "مبيدات مصرح بها", Icon: Bug, slug: "شركه-مكافحه-الحشرات" },
  { t: "غسيل خزانات", d: "تنظيف وتعقيم", Icon: Sparkle, slug: "غسيل-خزانات-مع-التعقيم" },
  { t: "تسليك مجاري", d: "بالضغط مع التنظيف", Icon: Shower, slug: "شركه-تسليك-مجاري" },
  { t: "نقل أثاث مع التخزين", d: "مستودعات مستقلة", Icon: Truck, slug: "نقل-اثاث-مع-التخزين" },
  { t: "تنسيق حدائق", d: "جميع المساحات", Icon: Tree, slug: "تنسيق-حدائق" },
  { t: "تركيب جبس", d: "ديكورات جبس بورد", Icon: House, slug: "تركيب-جبس" },
];

const quickLinks = [
  { label: "الرئيسية", href: PAGES.home },
  { label: "من نحن", href: PAGES.about },
  { label: "اتصل بنا", href: PAGES.contact },
  { label: "سياسة الخصوصية", href: PAGES.privacy },
];

const serviceHref = (slug: string) => `${SERVICES_BASE}/${encodeURI(slug)}`;

const css = `
.ft{
  --navy-950:#020e2a;
  --navy-900:#041a45;
  --navy-700:#0a2a6b;
  --royal:#0a4cc4;
  --sky:#00a8f3;
  --sky-light:#38c8ff;
  --ice:#bfe9ff;
  --wa:#25d366;
  --wa-dark:#128c4a;
  --wa-deep:#0b5d33;
  position:relative;
  overflow:hidden;
  isolation:isolate;
  direction:rtl;
  color:#ffffff;
  font-family:var(--font-body),system-ui,sans-serif;
  padding:clamp(4rem,7vw,6rem) clamp(1rem,4vw,2.5rem) clamp(2rem,4vw,3rem);
  background:
    radial-gradient(50% 42% at 82% 16%,rgba(0,174,255,.26),transparent 70%),
    radial-gradient(45% 45% at 14% 88%,rgba(10,76,196,.42),transparent 70%),
    linear-gradient(180deg,#06255f 0%,#041a45 55%,#020e2a 100%);
  border-top:1px solid rgba(56,200,255,.22);
}
.ft *,.ft *::before,.ft *::after{box-sizing:border-box}

/* 3D perspective architectural floor grid */
.ft-floor{
  position:absolute;
  inset:auto -20% -18% -20%;
  height:56%;
  z-index:-1;
  pointer-events:none;
  background:
    linear-gradient(rgba(0,174,255,.22) 1px,transparent 1px) 0 0/64px 64px,
    linear-gradient(90deg,rgba(0,174,255,.22) 1px,transparent 1px) 0 0/64px 64px;
  transform:perspective(900px) rotateX(68deg);
  transform-origin:50% 100%;
  -webkit-mask-image:linear-gradient(to top,#000 16%,transparent 90%);
  mask-image:linear-gradient(to top,#000 16%,transparent 90%);
}

.ft-wrap{
  position:relative;
  max-width:1280px;
  margin-inline:auto;
  display:grid;
  gap:clamp(1.75rem,3.5vw,2.5rem);
}

/* ---------- 3D Floating CTA Banner ---------- */
.ft-cta-stage{
  perspective:1500px;
}
.ft-cta{
  position:relative;
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:space-between;
  gap:1.5rem;
  padding:clamp(1.5rem,3.2vw,2.25rem) clamp(1.4rem,3.6vw,2.6rem);
  border-radius:30px;
  transform-style:preserve-3d;
  will-change:transform;
  transform:rotateY(calc(var(--tx,0)*8deg)) rotateX(calc(var(--ty,0)*-6deg));
  transition:transform .25s cubic-bezier(.22,1,.36,1);
  background:linear-gradient(145deg,#1853b8 0%,#0a2e78 58%,#06204f 100%);
  border:1px solid rgba(127,224,255,.38);
  box-shadow:
    inset 0 2px 0 rgba(255,255,255,.45),
    inset 0 -6px 14px rgba(0,0,0,.22),
    0 1px 0 #0a4cc4,
    0 2px 0 #083a96,
    0 3px 0 #083a96,
    0 4px 0 #062f80,
    0 5px 0 #062f80,
    0 6px 0 #041f4d,
    0 7px 0 #041f4d,
    0 28px 46px rgba(0,0,0,.48),
    0 0 54px rgba(0,174,255,.26);
}
.ft-cta::before{
  content:"";
  position:absolute;
  inset:2px 2px 54% 2px;
  border-radius:28px 28px 45% 45%;
  background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,0));
  pointer-events:none;
}
.ft-cta-copy{
  position:relative;
  max-width:38rem;
  transform:translateZ(26px);
}
.ft-cta-pill{
  display:inline-flex;
  align-items:center;
  gap:.5rem;
  padding:.32rem .85rem;
  border-radius:999px;
  margin-bottom:.75rem;
  font-size:.86rem;
  font-weight:700;
  color:var(--ice);
  background:rgba(0,174,255,.2);
  border:1px solid rgba(127,224,255,.35);
}
.ft-cta-pill i{
  width:.52rem;
  height:.52rem;
  border-radius:50%;
  background:var(--wa);
  box-shadow:0 0 0 4px rgba(37,211,102,.25);
}
.ft-cta h2{
  margin:0 0 .45rem;
  font-family:var(--font-display),sans-serif;
  font-weight:800;
  font-size:clamp(1.6rem,3vw,2.35rem);
  line-height:1.25;
  color:#ffffff;
  text-wrap:balance;
  text-shadow:0 3px 0 rgba(4,26,69,.75),0 10px 18px rgba(0,0,0,.35);
}
.ft-cta p{
  margin:0;
  color:#d6ecff;
  font-size:1rem;
  line-height:1.8;
  text-wrap:pretty;
}
.ft-cta-actions{
  position:relative;
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  gap:.9rem;
  transform:translateZ(36px);
}

/* 3D Tactile Buttons */
.ft-btn{
  --face-top:#4cf08c;
  --face-bot:#1fb457;
  --edge:#128c4a;
  --deep:#0b5d33;
  position:relative;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:.6rem;
  padding:.92rem 1.55rem;
  border-radius:18px;
  text-decoration:none;
  cursor:pointer;
  border:0;
  color:#ffffff;
  font:800 1.06rem/1.2 var(--font-display),var(--font-body),sans-serif;
  text-shadow:0 2px 0 rgba(0,0,0,.25);
  background:linear-gradient(180deg,var(--face-top),var(--face-bot));
  box-shadow:
    inset 0 2px 0 rgba(255,255,255,.6),
    inset 0 -3px 6px rgba(0,0,0,.18),
    0 1px 0 var(--edge),
    0 2px 0 var(--edge),
    0 3px 0 var(--edge),
    0 4px 0 var(--edge),
    0 5px 0 var(--deep),
    0 6px 0 var(--deep),
    0 16px 22px rgba(0,0,0,.4),
    0 0 28px rgba(37,211,102,.32);
  transition:transform .2s cubic-bezier(.22,1,.36,1),box-shadow .2s ease,filter .2s;
}
.ft-btn::after{
  content:"";
  position:absolute;
  inset:2px 2px 52% 2px;
  border-radius:16px 16px 40% 40%;
  background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,0));
  pointer-events:none;
}
.ft-btn:hover{
  transform:translateY(-3px);
  filter:brightness(1.07);
}
.ft-btn:active{
  transform:translateY(5px);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 1px 0 var(--edge),0 2px 0 var(--deep),0 6px 10px rgba(0,0,0,.45);
}
.ft-btn-pulse::before{
  content:"";
  position:absolute;
  inset:-6px;
  border-radius:24px;
  border:2px solid rgba(37,211,102,.65);
  animation:ftPulse 2.4s cubic-bezier(.22,1,.36,1) infinite;
  pointer-events:none;
}
@keyframes ftPulse{
  0%{transform:scale(.96);opacity:.85}
  100%{transform:scale(1.15);opacity:0}
}
.ft-btn-call{
  --face-top:#38c8ff;
  --face-bot:#0a4cc4;
  --edge:#083a96;
  --deep:#052a6b;
  box-shadow:
    inset 0 2px 0 rgba(255,255,255,.5),
    inset 0 -3px 6px rgba(0,0,0,.2),
    0 1px 0 var(--edge),
    0 2px 0 var(--edge),
    0 3px 0 var(--edge),
    0 4px 0 var(--edge),
    0 5px 0 var(--deep),
    0 6px 0 var(--deep),
    0 16px 22px rgba(0,0,0,.4),
    0 0 26px rgba(0,174,255,.32);
}
.ft-num{
  direction:ltr;
  unicode-bidi:isolate;
  letter-spacing:.02em;
}

/* ---------- Main 3D Footer Deck ---------- */
.ft-deck{
  position:relative;
  border-radius:32px;
  padding:clamp(1.6rem,3.5vw,2.75rem);
  background:linear-gradient(165deg,#123a85 0%,#0a2a6b 52%,#051b45 100%);
  border:1px solid rgba(255,255,255,.22);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.4),
    inset 0 -10px 24px rgba(0,0,0,.26),
    0 1px 0 #0a4cc4,
    0 2px 0 #083a96,
    0 3px 0 #083a96,
    0 4px 0 #062f80,
    0 5px 0 #062f80,
    0 6px 0 #041f4d,
    0 7px 0 #041f4d,
    0 32px 54px rgba(0,0,0,.52),
    0 0 48px rgba(0,174,255,.18);
}

.ft-grid{
  display:grid;
  grid-template-columns:minmax(240px,.95fr) minmax(0,1.75fr) minmax(220px,.85fr);
  gap:clamp(1.75rem,3.2vw,2.75rem);
  align-items:start;
}

.ft-col-title{
  display:inline-flex;
  align-items:center;
  gap:.55rem;
  margin:0 0 1.15rem;
  font-family:var(--font-display),sans-serif;
  font-weight:800;
  font-size:1.3rem;
  line-height:1.3;
  color:#eff8ff;
  text-shadow:0 2px 0 rgba(4,26,69,.75);
}
.ft-col-title::before{
  content:"";
  width:10px;
  height:10px;
  border-radius:4px;
  background:linear-gradient(180deg,#7fe0ff,#00a8f3);
  box-shadow:0 0 12px rgba(0,174,255,.8);
}

/* Column 1: Brand Pedestal */
.ft-brand{
  display:grid;
  gap:1.15rem;
}
.ft-logo-box{
  display:inline-flex;
  align-items:center;
  gap:.85rem;
  width:fit-content;
  padding:.7rem 1.1rem;
  border-radius:22px;
  text-decoration:none;
  color:#ffffff;
  background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.04));
  border:1px solid rgba(127,224,255,.32);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.45),
    0 3px 0 #052a6b,
    0 12px 20px rgba(0,0,0,.35);
  transition:transform .25s cubic-bezier(.22,1,.36,1),box-shadow .25s ease;
}
.ft-logo-box:hover{
  transform:translateY(-3px);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.6),
    0 5px 0 #052a6b,
    0 16px 26px rgba(0,0,0,.42),
    0 0 24px rgba(0,174,255,.38);
}
.ft-logo-img{
  display:block;
  height:62px;
  width:auto;
  object-fit:contain;
  filter:drop-shadow(0 6px 8px rgba(0,0,0,.45)) drop-shadow(0 0 12px rgba(0,174,255,.45));
}
.ft-logo-meta strong{
  display:block;
  font-family:var(--font-display),sans-serif;
  font-weight:800;
  font-size:1.35rem;
  line-height:1.2;
}
.ft-logo-meta small{
  display:block;
  color:var(--ice);
  font-size:.82rem;
  margin-top:.15rem;
}
.ft-brand-desc{
  margin:0;
  color:#d6ecff;
  font-size:.96rem;
  line-height:1.9;
  text-wrap:pretty;
}
.ft-badges{
  display:flex;
  flex-wrap:wrap;
  gap:.5rem;
}
.ft-badge{
  display:inline-flex;
  align-items:center;
  gap:.38rem;
  padding:.35rem .72rem;
  border-radius:12px;
  font-size:.82rem;
  font-weight:700;
  color:#eff8ff;
  background:rgba(0,29,74,.6);
  border:1px solid rgba(56,200,255,.28);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 2px 0 #031538;
}
.ft-badge svg{
  color:#38c8ff;
}

/* Column 2: 11 Services + Consultation Tile (Balanced 12-card 3D grid) */
.ft-services-grid{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  gap:.72rem;
}
.ft-svc{
  display:flex;
  align-items:center;
  gap:.72rem;
  padding:.62rem .75rem;
  border-radius:18px;
  text-decoration:none;
  color:#ffffff;
  background:linear-gradient(150deg,rgba(255,255,255,.14),rgba(255,255,255,.03));
  border:1px solid rgba(255,255,255,.17);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 3px 0 #052a6b;
  transition:transform .22s cubic-bezier(.22,1,.36,1),box-shadow .22s ease,background .22s ease,border-color .22s ease;
}
.ft-svc:hover{
  transform:translateY(-4px);
  border-color:rgba(127,224,255,.72);
  background:linear-gradient(150deg,rgba(255,255,255,.26),rgba(0,174,255,.2));
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.55),
    0 5px 0 #052a6b,
    0 14px 20px rgba(0,0,0,.4),
    0 0 22px rgba(0,174,255,.42);
}
.ft-svc:active{
  transform:translateY(1px);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 1px 0 #052a6b;
}
.ft-svc-ico{
  flex:none;
  width:42px;
  height:42px;
  border-radius:13px;
  display:grid;
  place-items:center;
  color:#ffffff;
  background:linear-gradient(180deg,#38c8ff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.65),0 3px 0 #062f80,0 8px 10px rgba(0,0,0,.32);
}
.ft-svc-txt{
  min-width:0;
}
.ft-svc-txt strong{
  display:block;
  font:800 .96rem/1.3 var(--font-display),sans-serif;
  color:#ffffff;
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
}
.ft-svc-txt small{
  display:block;
  margin-top:.1rem;
  font-size:.78rem;
  color:var(--ice);
  white-space:nowrap;
  overflow:hidden;
  text-overflow:ellipsis;
}
.ft-svc-wa{
  background:linear-gradient(180deg,#4cf08c,#1fb457);
  border-color:rgba(255,255,255,.45);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 3px 0 #128c4a,0 4px 0 #0b5d33;
}
.ft-svc-wa:hover{
  background:linear-gradient(180deg,#5cf59a,#25c262);
  border-color:#ffffff;
  box-shadow:inset 0 2px 0 rgba(255,255,255,.65),0 5px 0 #0b5d33,0 14px 20px rgba(0,0,0,.4),0 0 24px rgba(37,211,102,.52);
}
.ft-svc-wa .ft-svc-ico{
  color:#128c4a;
  background:linear-gradient(180deg,#ffffff,#d6ffe6);
  box-shadow:inset 0 2px 0 #ffffff,0 3px 0 #0b5d33;
}
.ft-svc-wa .ft-svc-txt small{
  color:#eafff2;
}

/* Column 3: Quick Links & Contact Info */
.ft-side{
  display:grid;
  gap:1.45rem;
}
.ft-nav-list{
  list-style:none;
  margin:0;
  padding:0;
  display:grid;
  gap:.58rem;
}
.ft-nav-link{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:.6rem;
  padding:.72rem .95rem;
  border-radius:15px;
  text-decoration:none;
  color:#dcefff;
  font:700 .98rem/1.2 var(--font-body),sans-serif;
  background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.03));
  border:1px solid rgba(255,255,255,.16);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 3px 0 #052a6b;
  transition:transform .2s cubic-bezier(.22,1,.36,1),box-shadow .2s ease,background .2s ease,color .2s;
}
.ft-nav-link:hover{
  color:#ffffff;
  transform:translateX(-4px);
  background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(0,174,255,.18));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 4px 0 #052a6b,0 10px 16px rgba(0,0,0,.35);
}
.ft-nav-link[aria-current="page"]{
  color:#ffffff;
  background:linear-gradient(180deg,#38a0ff,#0a4cc4);
  border-color:rgba(255,255,255,.45);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 3px 0 #062f80,0 0 18px rgba(0,174,255,.4);
}

.ft-contact-card{
  display:grid;
  gap:.72rem;
  padding:1rem;
  border-radius:20px;
  background:rgba(2,14,42,.52);
  border:1px solid rgba(56,200,255,.25);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 4px 0 #031436;
}
.ft-contact-item{
  display:flex;
  align-items:center;
  gap:.7rem;
  color:#e6f4ff;
  text-decoration:none;
  font-size:.94rem;
  font-weight:700;
  transition:color .2s ease;
}
.ft-contact-item:hover{
  color:#7fe0ff;
}
.ft-contact-ico{
  flex:none;
  width:36px;
  height:36px;
  border-radius:11px;
  display:grid;
  place-items:center;
  color:#ffffff;
  background:linear-gradient(180deg,#2f8dff,#0a4cc4);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 2px 0 #052a6b;
}

/* ---------- Bottom 3D Dock Bar ---------- */
.ft-bottom{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  justify-content:space-between;
  gap:1rem;
  padding:.95rem 1.35rem;
  border-radius:22px;
  background:linear-gradient(180deg,#0f347a 0%,#072154 100%);
  border:1px solid rgba(255,255,255,.18);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.32),
    0 1px 0 #083a96,
    0 2px 0 #062f80,
    0 3px 0 #041f4d,
    0 16px 26px rgba(0,0,0,.42);
}
.ft-copy{
  margin:0;
  color:#d6ecff;
  font-size:.92rem;
  font-weight:500;
}
.ft-copy strong{
  color:#ffffff;
  font-weight:800;
}
.ft-bottom-actions{
  display:flex;
  flex-wrap:wrap;
  align-items:center;
  gap:.85rem;
}
.ft-legal-link{
  color:var(--ice);
  text-decoration:none;
  font-size:.9rem;
  font-weight:700;
  padding:.4rem .75rem;
  border-radius:10px;
  transition:background .2s ease,color .2s ease;
}
.ft-legal-link:hover{
  color:#ffffff;
  background:rgba(255,255,255,.12);
}
.ft-top-btn{
  display:inline-flex;
  align-items:center;
  gap:.45rem;
  padding:.58rem 1rem;
  border-radius:14px;
  border:1px solid rgba(127,224,255,.4);
  cursor:pointer;
  color:#ffffff;
  font:800 .9rem/1 var(--font-display),var(--font-body),sans-serif;
  background:linear-gradient(180deg,#38c8ff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 3px 0 #062f80,0 10px 16px rgba(0,0,0,.35);
  transition:transform .2s cubic-bezier(.22,1,.36,1),filter .2s;
}
.ft-top-btn:hover{
  transform:translateY(-3px);
  filter:brightness(1.08);
}
.ft-top-btn:active{
  transform:translateY(2px);
}

.ft a:focus-visible,
.ft button:focus-visible{
  outline:3px solid #ffffff;
  outline-offset:3px;
}

/* ---------- Responsive (down to 390px safely) ---------- */
@media (max-width:1100px){
  .ft-grid{
    grid-template-columns:1fr 1.35fr;
  }
  .ft-side{
    grid-column:1 / -1;
    grid-template-columns:repeat(2,minmax(0,1fr));
    align-items:start;
  }
}

@media (max-width:780px){
  .ft-grid{
    grid-template-columns:1fr;
  }
  .ft-side{
    grid-template-columns:1fr;
  }
  .ft-cta{
    text-align:center;
    justify-content:center;
  }
  .ft-cta-actions{
    width:100%;
    justify-content:center;
  }
  .ft-bottom{
    justify-content:center;
    text-align:center;
  }
}

@media (max-width:560px){
  .ft-services-grid{
    grid-template-columns:1fr;
  }
  .ft-cta-actions{
    flex-direction:column;
    align-items:stretch;
  }
  .ft-btn{
    width:100%;
  }
}

@media (prefers-reduced-motion:reduce){
  .ft *{
    animation:none!important;
    transition:none!important;
  }
  .ft-cta{
    transform:none!important;
  }
}
`;

export default function Footer() {
  const pathname = usePathname() ?? "/";
  const ctaRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const onCtaMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || rafRef.current) return;
    const { clientX, clientY } = e;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = ctaRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--tx", String((clientX - r.left) / r.width - 0.5));
      el.style.setProperty("--ty", String((clientY - r.top) / r.height - 0.5));
    });
  };

  const onCtaLeave = () => {
    ctaRef.current?.style.setProperty("--tx", "0");
    ctaRef.current?.style.setProperty("--ty", "0");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className={`ft ${display.variable} ${body.variable}`}
      dir="rtl"
      lang="ar"
      aria-label="تذييل موقع لغة البيت"
    >
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="ft-floor" aria-hidden="true" />

      <div className="ft-wrap">
        {/* البطاقة العلوية العائمة 3D للدعوة السريعة */}
        <div className="ft-cta-stage">
          <div
            ref={ctaRef}
            className="ft-cta"
            onPointerMove={onCtaMove}
            onPointerLeave={onCtaLeave}
          >
            <div className="ft-cta-copy">
              <span className="ft-cta-pill">
                <i aria-hidden="true" />
                <span>استجابة فورية داخل الرياض وجميع أنحاء المملكة</span>
              </span>
              <h2>جاهز لحماية منزلك بأحدث الأجهزة بدون تكسير؟</h2>
              <p>
                تواصل مع فريق لغة البيت الآن للحصول على فحص إلكتروني دقيق مع
                ضمان معتمد على الإصلاح وأسعار تنافسية حسب الاتفاق.
              </p>
            </div>

            <div className="ft-cta-actions">
              <a
                className="ft-btn ft-btn-pulse"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`تواصل عبر واتساب ${PHONE_LABEL}`}
              >
                <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
                <span>واتساب الآن</span>
              </a>

              <a
                className="ft-btn ft-btn-call"
                href={`tel:${PHONE_E164}`}
                aria-label={`اتصال مباشر ${PHONE_LABEL}`}
              >
                <PhoneCall size={22} weight="duotone" aria-hidden="true" />
                <span className="ft-num">{PHONE_LABEL}</span>
              </a>
            </div>
          </div>
        </div>

        {/* المنصة الرئيسية ثلاثية الأبعاد */}
        <div className="ft-deck">
          <div className="ft-grid">
            {/* العمود الأول: الهوية والشعار */}
            <div className="ft-brand">
              <Link
                href={PAGES.home}
                className="ft-logo-box"
                aria-label="لغة البيت الصفحة الرئيسية"
              >
                <Image
                  src="/Logo.webp"
                  alt="شعار لغة البيت"
                  width={150}
                  height={100}
                  className="ft-logo-img"
                />
                <span className="ft-logo-meta">
                  <strong>لغة البيت</strong>
                  <small>للخدمات المنزلية بالرياض</small>
                </span>
              </Link>

              <p className="ft-brand-desc">
                منظومة متكاملة تضم 11 خدمة منزلية وهندسية متخصصة في الرياض، تشمل
                كشف تسربات المياه والمسابح وخطوط الحريق بأجهزة إلكترونية حديثة
                بدون تكسير مع الضمان المعتمد.
              </p>

              <div className="ft-badges">
                <span className="ft-badge">
                  <ShieldCheck size={16} weight="duotone" aria-hidden="true" />
                  <span>ضمان معتمد</span>
                </span>
                <span className="ft-badge">
                  <Drop size={16} weight="duotone" aria-hidden="true" />
                  <span>بدون تكسير</span>
                </span>
                <span className="ft-badge">
                  <Clock size={16} weight="duotone" aria-hidden="true" />
                  <span>استجابة سريعة</span>
                </span>
              </div>
            </div>

            {/* العمود الثاني: جميع الخدمات الـ 11 بنفس روابط الهيدر */}
            <div>
              <h3 className="ft-col-title">خدمات لغة البيت</h3>
              <div className="ft-services-grid">
                {services.map((s) => {
                  const ServiceIcon = s.Icon;
                  return (
                    <Link
                      key={s.slug}
                      href={serviceHref(s.slug)}
                      className="ft-svc"
                    >
                      <span className="ft-svc-ico" aria-hidden="true">
                        <ServiceIcon size={22} weight="duotone" />
                      </span>
                      <span className="ft-svc-txt">
                        <strong>{s.t}</strong>
                        <small>{s.d}</small>
                      </span>
                    </Link>
                  );
                })}

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ft-svc ft-svc-wa"
                >
                  <span className="ft-svc-ico" aria-hidden="true">
                    <WhatsappLogo size={24} weight="fill" />
                  </span>
                  <span className="ft-svc-txt">
                    <strong>محتاج استشارة؟</strong>
                    <small>كلمنا على واتساب الآن</small>
                  </span>
                </a>
              </div>
            </div>

            {/* العمود الثالث: الروابط السريعة ومعلومات التواصل */}
            <div className="ft-side">
              <div>
                <h3 className="ft-col-title">روابط سريعة</h3>
                <nav aria-label="روابط الفوتر السريعة">
                  <ul className="ft-nav-list">
                    {quickLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="ft-nav-link"
                          aria-current={isActive(link.href) ? "page" : undefined}
                        >
                          <span>{link.label}</span>
                          <CaretLeft
                            size={16}
                            weight="bold"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>

              <div>
                <h3 className="ft-col-title">تواصل مباشر</h3>
                <div className="ft-contact-card">
                  <a href={`tel:${PHONE_E164}`} className="ft-contact-item">
                    <span className="ft-contact-ico" aria-hidden="true">
                      <PhoneCall size={18} weight="duotone" />
                    </span>
                    <span className="ft-num">{PHONE_LABEL}</span>
                  </a>

                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ft-contact-item"
                  >
                    <span className="ft-contact-ico" aria-hidden="true">
                      <WhatsappLogo size={18} weight="fill" />
                    </span>
                    <span>واتساب فوري · خدمة العملاء</span>
                  </a>

                  <div className="ft-contact-item">
                    <span className="ft-contact-ico" aria-hidden="true">
                      <MapPin size={18} weight="duotone" />
                    </span>
                    <span>الرياض · المملكة العربية السعودية</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* الشريط السفلي ثلاثي الأبعاد */}
        <div className="ft-bottom">
          <p className="ft-copy">
            جميع الحقوق محفوظة © 2026 لشركة <strong>لغة البيت</strong> للخدمات
            المنزلية.
          </p>

          <div className="ft-bottom-actions">
            <Link href={PAGES.privacy} className="ft-legal-link">
              سياسة الخصوصية
            </Link>

            <button
              type="button"
              onClick={scrollToTop}
              className="ft-top-btn"
              aria-label="العودة إلى أعلى الصفحة"
            >
              <span>للأعلى</span>
              <ArrowUp size={16} weight="bold" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}