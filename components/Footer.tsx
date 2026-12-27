"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { whatsappAccounts } from "@/data/contactLines";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUp,
  Bug,
  CaretLeft,
  Clock,
  Drop,
  FacebookLogo,
  Flame,
  House,
  MapPin,
  PinterestLogo,
  ShieldCheck,
  Shower,
  Sparkle,
  TiktokLogo,
  Tree,
  Truck,
  Waves,
  WhatsappLogo,
  Wrench,
  X,
  XLogo,
  YoutubeLogo,
} from "@phosphor-icons/react";

const WHATSAPP_ACCOUNTS = whatsappAccounts();

const SERVICES_BASE = "/our-services";
const PAGES = {
  home: "/",
  about: "/about-us",
  contact: "/contact-us",
  privacy: "/privacy-policy",
};

const services = [
  { t: "كشف تسربات المسابح", d: "بدون تكسير", Icon: Waves, slug: "كشف-تسريب-المسابح" },
  { t: "كشف تسربات المياه", d: "إصلاح فوري مع الضمان", Icon: Drop, slug: "كشف-تسربات-المياه" },
  { t: "كشف خطوط الحريق", d: "فحص كامل للتمديدات", Icon: Flame, slug: "كشف-خطوط-الحريق" },
  { t: "تمديد غاز مركزي", d: "أسعار مميزة", Icon: Wrench, slug: "شركه-تمديد-غاز-مركزي" },
  { t: "كشف تسربات الغاز", d: "اختبار ضغط وإصلاح", Icon: ShieldCheck, slug: "كشف-تسربات-الغاز" },
  { t: "عوازل مائية", d: "ضد الرطوبة والأمطار", Icon: ShieldCheck, slug: "شركة-عوازل-مائيه" },
  { t: "عزل أسطح", d: "مائي وحراري وفوم", Icon: House, slug: "عزل-اسطح" },
  { t: "عزل خزانات", d: "أرضية وعلوية", Icon: Drop, slug: "عزل-خزانات-المياه" },
  { t: "مكافحة الحشرات", d: "مبيدات مصرح بها", Icon: Bug, slug: "شركه-مكافحه-الحشرات" },
  { t: "غسيل خزانات", d: "تنظيف وتعقيم", Icon: Sparkle, slug: "غسيل-خزانات-مع-التعقيم" },
  { t: "تسليك مجاري", d: "بالضغط مع التنظيف", Icon: Shower, slug: "شركه-تسليك-مجاري" },
  { t: "نقل أثاث مع التخزين", d: "مستودعات مستقلة", Icon: Truck, slug: "نقل-اثاث-مع-التخزين" },
  { t: "تنسيق حدائق", d: "جميع المساحات", Icon: Tree, slug: "تنسيق-حدائق" },
  { t: "تركيب جبس", d: "ديكورات جبس بورد", Icon: House, slug: "تركيب-جبس" },
  { t: "لحام خزانات", d: "فايبر جلاس وبلاستيك", Icon: Wrench, slug: "لحام-خزانات-فايبر-جلاس-وبلاستيك" },
  { t: "تنظيف أفران الغاز", d: "منازل ومطاعم", Icon: Flame, slug: "تنظيف-افران-الغاز" },
  { t: "عزل مواسير حراري", d: "من حرارة الشمس", Icon: ShieldCheck, slug: "عزل-مواسير-المياه-من-الشمس" },
];

const quickLinks = [
  { label: "الرئيسية", href: PAGES.home },
  { label: "من نحن", href: PAGES.about },
  { label: "اتصل بنا", href: PAGES.contact },
  { label: "سياسة الخصوصية", href: PAGES.privacy },
];

/* ---------- وسائل التواصل الاجتماعي ---------- */
const socials = [
  {
    key: "tiktok",
    name: "تيك توك",
    href: "https://www.tiktok.com/@albayt2002",
    Icon: TiktokLogo,
    c1: "#3a3a3f",
    c2: "#0a0a0c",
    edge: "#050506",
    deep: "#000000",
    glow: "rgba(37,244,238,.55)",
  },
  {
    key: "youtube",
    name: "يوتيوب",
    href: "https://www.youtube.com/channel/UCg4Y_om2DMB3KnGi2AZSv3g",
    Icon: YoutubeLogo,
    c1: "#ff5a4d",
    c2: "#e00000",
    edge: "#a30000",
    deep: "#6e0000",
    glow: "rgba(255,40,40,.6)",
  },
  {
    key: "facebook",
    name: "فيسبوك",
    href: "https://www.facebook.com/people/%D9%84%D8%BA%D9%87-%D8%A7%D9%84%D8%A8%D9%8A%D8%AA/pfbid035aPG6em4nB23dAoGbBK2Y5uHfunWfXmFKtNsFx5kMFZHZ1rsN2t6KkjprvD3FZtRl/",
    Icon: FacebookLogo,
    c1: "#4a9bff",
    c2: "#1558c9",
    edge: "#0f449a",
    deep: "#0a2f6e",
    glow: "rgba(24,119,242,.65)",
  },
  {
    key: "x",
    name: "إكس (تويتر)",
    href: "https://x.com/albayt2002",
    Icon: XLogo,
    c1: "#5a6169",
    c2: "#15181c",
    edge: "#07080a",
    deep: "#000000",
    glow: "rgba(190,200,215,.5)",
  },
  {
    key: "pinterest",
    name: "بنترست",
    href: "https://www.pinterest.com/albaytsa/",
    Icon: PinterestLogo,
    c1: "#ff3d57",
    c2: "#b5001a",
    edge: "#82000f",
    deep: "#55000a",
    glow: "rgba(230,0,35,.6)",
  },
];

const serviceHref = (slug: string) => `${SERVICES_BASE}/${encodeURI(slug)}`;

const css = `
.ft{--navy-950:#020e2a;--navy-900:#041a45;--navy-700:#0a2a6b;--royal:#0a4cc4;--sky:#00a8f3;--sky-light:#38c8ff;--ice:#bfe9ff;--wa:#25d366;--wa-dark:#128c4a;--wa-deep:#0b5d33;
  position:relative;overflow:hidden;isolation:isolate;direction:rtl;color:#ffffff;font-family:var(--font-arabic),system-ui,sans-serif;
  padding:clamp(4rem,7vw,6rem) clamp(1rem,4vw,2.5rem) clamp(2rem,4vw,3rem);
  background:radial-gradient(50% 42% at 82% 16%,rgba(0,174,255,.26),transparent 70%),radial-gradient(45% 45% at 14% 88%,rgba(10,76,196,.42),transparent 70%),linear-gradient(180deg,#06255f 0%,#041a45 55%,#020e2a 100%);
  border-top:1px solid rgba(56,200,255,.22)}
.ft *,.ft *::before,.ft *::after{box-sizing:border-box}

/* 3D perspective architectural floor grid */
.ft-floor{position:absolute;inset:auto -20% -18% -20%;height:56%;z-index:-1;pointer-events:none;
  background:linear-gradient(rgba(0,174,255,.22) 1px,transparent 1px) 0 0/64px 64px,linear-gradient(90deg,rgba(0,174,255,.22) 1px,transparent 1px) 0 0/64px 64px;
  transform:perspective(900px) rotateX(68deg);transform-origin:50% 100%;
  -webkit-mask-image:linear-gradient(to top,#000 16%,transparent 90%);mask-image:linear-gradient(to top,#000 16%,transparent 90%)}

.ft-wrap{position:relative;max-width:1280px;margin-inline:auto;display:grid;gap:clamp(1.75rem,3.5vw,2.5rem)}

/* ---------- 3D Floating CTA Banner ---------- */
.ft-cta-stage{position:relative;z-index:30;perspective:1500px}
.ft-cta{position:relative;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.5rem;
  padding:clamp(1.5rem,3.2vw,2.25rem) clamp(1.4rem,3.6vw,2.6rem);border-radius:30px;transform-style:preserve-3d;will-change:transform;
  transform:rotateY(calc(var(--tx,0)*8deg)) rotateX(calc(var(--ty,0)*-6deg));transition:transform .25s cubic-bezier(.22,1,.36,1);
  background:linear-gradient(145deg,#1853b8 0%,#0a2e78 58%,#06204f 100%);border:1px solid rgba(127,224,255,.38);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.45),inset 0 -6px 14px rgba(0,0,0,.22),0 1px 0 #0a4cc4,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #041f4d,0 7px 0 #041f4d,0 28px 46px rgba(0,0,0,.48),0 0 54px rgba(0,174,255,.26)}
.ft-cta::before{content:"";position:absolute;inset:2px 2px 54% 2px;border-radius:28px 28px 45% 45%;background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,0));pointer-events:none}
.ft-cta-copy{position:relative;max-width:38rem;transform:translateZ(26px)}
.ft-cta-pill{display:inline-flex;align-items:center;gap:.5rem;padding:.32rem .85rem;border-radius:999px;margin-bottom:.75rem;font-size:.86rem;font-weight:700;color:var(--ice);background:rgba(0,174,255,.2);border:1px solid rgba(127,224,255,.35)}
.ft-cta-pill i{width:.52rem;height:.52rem;border-radius:50%;background:var(--wa);box-shadow:0 0 0 4px rgba(37,211,102,.25)}
.ft-cta h2{margin:0 0 .45rem;font-family:var(--font-arabic),sans-serif;font-weight:800;font-size:clamp(1.6rem,3vw,2.35rem);line-height:1.25;color:#ffffff;text-wrap:balance;text-shadow:0 3px 0 rgba(4,26,69,.75),0 10px 18px rgba(0,0,0,.35)}
.ft-cta p{margin:0;color:#d6ecff;font-size:1rem;line-height:1.8;text-wrap:pretty}
.ft-cta-actions{position:relative;display:flex;flex-wrap:wrap;align-items:center;gap:.9rem;transform:translateZ(36px)}

/* 3D WhatsApp Popup Menu */
.ft-wa-box{position:relative;display:inline-block}
.ft-wa-pop{position:absolute;top:calc(100% + 12px);left:0;width:282px;padding:.85rem;border-radius:22px;z-index:80;text-align:right;
  background:linear-gradient(165deg,#002b6b 0%,#001d4a 60%,#001233 100%);
  border:1px solid rgba(56,198,255,.45);transform-origin:top left;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 6px 0 #001233,0 24px 42px rgba(0,0,0,.68),0 0 32px rgba(0,168,243,.25);
  transition:opacity .24s cubic-bezier(.22,1,.36,1),transform .24s cubic-bezier(.22,1,.36,1),visibility .24s}
.ft-wa-pop[data-open="false"]{opacity:0;visibility:hidden;pointer-events:none;
  transform:perspective(700px) rotateX(14deg) translateY(-8px) scale(.95)}
.ft-wa-pop[data-open="true"]{opacity:1;visibility:visible;pointer-events:auto;
  transform:perspective(700px) rotateX(0deg) translateY(0) scale(1)}
.ft-wa-pop-up{top:auto;bottom:calc(100% + 12px);transform-origin:bottom left}
.ft-wa-pop-up[data-open="false"]{transform:perspective(700px) rotateX(-14deg) translateY(8px) scale(.95)}
.ft-wa-pop-hd{display:flex;align-items:center;justify-content:space-between;padding:.1rem .25rem .6rem;margin-bottom:.6rem;
  border-bottom:1px solid rgba(56,198,255,.22)}
.ft-wa-pop-hd span{font-size:.84rem;font-weight:800;color:#7fe0ff}
.ft-wa-x{width:26px;height:26px;border-radius:999px;border:1px solid rgba(56,198,255,.3);background:rgba(0,18,51,.7);
  color:#d6ecff;display:grid;place-items:center;cursor:pointer}
.ft-wa-x:hover{background:#0052b4;color:#fff}
.ft-wa-list{display:flex;flex-direction:column;gap:.55rem}
.ft-wa-opt{display:flex;align-items:center;gap:.65rem;padding:.7rem .8rem;border-radius:16px;text-decoration:none;color:#fff;
  border:1px solid rgba(114,245,165,.45);background:linear-gradient(180deg,#163d66 0%,#0b2749 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 4px 0 #05162d,0 10px 18px rgba(0,0,0,.38);
  transition:transform .2s cubic-bezier(.22,1,.36,1),border-color .2s,filter .2s}
.ft-wa-opt:hover{transform:translateY(-2px);border-color:#4cf08c;filter:brightness(1.08)}
.ft-wa-opt:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 2px 0 #05162d}
.ft-wa-opt-ico{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;flex:none;color:#fff;
  background:linear-gradient(180deg,#4cf08c 0%,#1fb457 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 3px 0 #0b5d33}
.ft-wa-opt-txt{display:flex;flex-direction:column;line-height:1.3}
.ft-wa-opt-txt strong{font-size:.85rem;font-weight:800;color:#fff}
.ft-wa-opt-txt small{font-size:.71rem;font-weight:600;color:#bfe6ff}

/* 3D Tactile Buttons */
.ft-btn{--face-top:#4cf08c;--face-bot:#1fb457;--edge:#128c4a;--deep:#0b5d33;
  position:relative;display:inline-flex;align-items:center;justify-content:center;gap:.6rem;padding:.92rem 1.55rem;border-radius:18px;text-decoration:none;cursor:pointer;border:0;color:#ffffff;
  font:800 1.06rem/1.2 var(--font-arabic),sans-serif;text-shadow:0 2px 0 rgba(0,0,0,.25);background:linear-gradient(180deg,var(--face-top),var(--face-bot));
  box-shadow:inset 0 2px 0 rgba(255,255,255,.6),inset 0 -3px 6px rgba(0,0,0,.18),0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--edge),0 5px 0 var(--deep),0 6px 0 var(--deep),0 16px 22px rgba(0,0,0,.4),0 0 28px rgba(37,211,102,.32);
  transition:transform .2s cubic-bezier(.22,1,.36,1),box-shadow .2s ease,filter .2s}
.ft-btn::after{content:"";position:absolute;inset:2px 2px 52% 2px;border-radius:16px 16px 40% 40%;background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,0));pointer-events:none}
.ft-btn:hover{transform:translateY(-3px);filter:brightness(1.07)}
.ft-btn:active{transform:translateY(5px);box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 1px 0 var(--edge),0 2px 0 var(--deep),0 6px 10px rgba(0,0,0,.45)}
.ft-btn-pulse::before{content:"";position:absolute;inset:-6px;border-radius:24px;border:2px solid rgba(37,211,102,.65);animation:ftPulse 2.4s cubic-bezier(.22,1,.36,1) infinite;pointer-events:none}
@keyframes ftPulse{0%{transform:scale(.96);opacity:.85}100%{transform:scale(1.15);opacity:0}}
.ft-btn-call{--face-top:#38c8ff;--face-bot:#0a4cc4;--edge:#083a96;--deep:#052a6b;
  box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -3px 6px rgba(0,0,0,.2),0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--edge),0 5px 0 var(--deep),0 6px 0 var(--deep),0 16px 22px rgba(0,0,0,.4),0 0 26px rgba(0,174,255,.32)}

/* ---------- Main 3D Footer Deck ---------- */
.ft-deck{position:relative;border-radius:32px;padding:clamp(1.6rem,3.5vw,2.75rem);background:linear-gradient(165deg,#123a85 0%,#0a2a6b 52%,#051b45 100%);border:1px solid rgba(255,255,255,.22);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.4),inset 0 -10px 24px rgba(0,0,0,.26),0 1px 0 #0a4cc4,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #041f4d,0 7px 0 #041f4d,0 32px 54px rgba(0,0,0,.52),0 0 48px rgba(0,174,255,.18)}
.ft-grid{display:grid;grid-template-columns:minmax(240px,.95fr) minmax(0,1.75fr) minmax(220px,.85fr);gap:clamp(1.75rem,3.2vw,2.75rem);align-items:start}
.ft-col-title{display:inline-flex;align-items:center;gap:.55rem;margin:0 0 1.15rem;font-family:var(--font-arabic),sans-serif;font-weight:800;font-size:1.3rem;line-height:1.3;color:#eff8ff;text-shadow:0 2px 0 rgba(4,26,69,.75)}
.ft-col-title::before{content:"";width:10px;height:10px;border-radius:4px;background:linear-gradient(180deg,#7fe0ff,#00a8f3);box-shadow:0 0 12px rgba(0,174,255,.8)}

/* Column 1: Brand Pedestal */
.ft-brand{display:grid;gap:1.15rem}
.ft-logo-box{display:inline-flex;align-items:center;gap:.85rem;width:fit-content;padding:.7rem 1.1rem;border-radius:22px;text-decoration:none;color:#ffffff;
  background:linear-gradient(180deg,rgba(255,255,255,.16),rgba(255,255,255,.04));border:1px solid rgba(127,224,255,.32);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 3px 0 #052a6b,0 12px 20px rgba(0,0,0,.35);transition:transform .25s cubic-bezier(.22,1,.36,1),box-shadow .25s ease}
.ft-logo-box:hover{transform:translateY(-3px);box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 5px 0 #052a6b,0 16px 26px rgba(0,0,0,.42),0 0 24px rgba(0,174,255,.38)}
.ft-logo-img{display:block;height:62px;width:auto;object-fit:contain;filter:drop-shadow(0 6px 8px rgba(0,0,0,.45)) drop-shadow(0 0 12px rgba(0,174,255,.45))}
.ft-logo-meta strong{display:block;font-family:var(--font-arabic),sans-serif;font-weight:800;font-size:1.35rem;line-height:1.2}
.ft-logo-meta small{display:block;color:var(--ice);font-size:.82rem;margin-top:.15rem}
.ft-brand-desc{margin:0;color:#d6ecff;font-size:.96rem;line-height:1.9;text-wrap:pretty}
.ft-badges{display:flex;flex-wrap:wrap;gap:.5rem}
.ft-badge{display:inline-flex;align-items:center;gap:.38rem;padding:.35rem .72rem;border-radius:12px;font-size:.82rem;font-weight:700;color:#eff8ff;background:rgba(0,29,74,.6);border:1px solid rgba(56,200,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 2px 0 #031538}
.ft-badge svg{color:#38c8ff}

/* Column 2: 11 Services + Consultation Tile */
.ft-services-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.72rem}
.ft-svc{display:flex;align-items:center;gap:.72rem;padding:.62rem .75rem;border-radius:18px;text-decoration:none;color:#ffffff;
  background:linear-gradient(150deg,rgba(255,255,255,.14),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.17);box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 3px 0 #052a6b;
  transition:transform .22s cubic-bezier(.22,1,.36,1),box-shadow .22s ease,background .22s ease,border-color .22s ease}
.ft-svc:hover{transform:translateY(-4px);border-color:rgba(127,224,255,.72);background:linear-gradient(150deg,rgba(255,255,255,.26),rgba(0,174,255,.2));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 5px 0 #052a6b,0 14px 20px rgba(0,0,0,.4),0 0 22px rgba(0,174,255,.42)}
.ft-svc:active{transform:translateY(1px);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 1px 0 #052a6b}
.ft-svc-ico{flex:none;width:42px;height:42px;border-radius:13px;display:grid;place-items:center;color:#ffffff;background:linear-gradient(180deg,#38c8ff,#0a4cc4);box-shadow:inset 0 2px 0 rgba(255,255,255,.65),0 3px 0 #062f80,0 8px 10px rgba(0,0,0,.32)}
.ft-svc-txt{min-width:0}
.ft-svc-txt strong{display:block;font:800 .96rem/1.3 var(--font-arabic),sans-serif;color:#ffffff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ft-svc-txt small{display:block;margin-top:.1rem;font-size:.78rem;color:var(--ice);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ft-svc-wa{width:100%;text-align:right;cursor:pointer;font-family:inherit;
  background:linear-gradient(180deg,#4cf08c,#1fb457);border-color:rgba(255,255,255,.45);box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 3px 0 #128c4a,0 4px 0 #0b5d33}
.ft-svc-wa:hover{background:linear-gradient(180deg,#5cf59a,#25c262);border-color:#ffffff;box-shadow:inset 0 2px 0 rgba(255,255,255,.65),0 5px 0 #0b5d33,0 14px 20px rgba(0,0,0,.4),0 0 24px rgba(37,211,102,.52)}
.ft-svc-wa .ft-svc-ico{color:#128c4a;background:linear-gradient(180deg,#ffffff,#d6ffe6);box-shadow:inset 0 2px 0 #ffffff,0 3px 0 #0b5d33}
.ft-svc-wa .ft-svc-txt small{color:#eafff2}

/* Column 3: Quick Links & Contact Info */
.ft-side{display:grid;gap:1.45rem}
.ft-nav-list{list-style:none;margin:0;padding:0;display:grid;gap:.58rem}
.ft-nav-link{display:flex;align-items:center;justify-content:space-between;gap:.6rem;padding:.72rem .95rem;border-radius:15px;text-decoration:none;color:#dcefff;font:700 .98rem/1.2 var(--font-arabic),sans-serif;
  background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.16);box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 3px 0 #052a6b;
  transition:transform .2s cubic-bezier(.22,1,.36,1),box-shadow .2s ease,background .2s ease,color .2s}
.ft-nav-link:hover{color:#ffffff;transform:translateX(-4px);background:linear-gradient(180deg,rgba(255,255,255,.22),rgba(0,174,255,.18));box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 4px 0 #052a6b,0 10px 16px rgba(0,0,0,.35)}
.ft-nav-link[aria-current="page"]{color:#ffffff;background:linear-gradient(180deg,#38a0ff,#0a4cc4);border-color:rgba(255,255,255,.45);box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 3px 0 #062f80,0 0 18px rgba(0,174,255,.4)}
.ft-contact-card{display:grid;gap:.72rem;padding:1rem;border-radius:20px;background:rgba(2,14,42,.52);border:1px solid rgba(56,200,255,.25);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 4px 0 #031436}
.ft-contact-item{display:flex;align-items:center;gap:.7rem;width:100%;border:0;background:transparent;padding:0;text-align:right;cursor:pointer;font-family:inherit;color:#e6f4ff;text-decoration:none;font-size:.94rem;font-weight:700;transition:color .2s ease}
.ft-contact-item:hover{color:#7fe0ff}
.ft-contact-ico{flex:none;width:36px;height:36px;border-radius:11px;display:grid;place-items:center;color:#ffffff;background:linear-gradient(180deg,#2f8dff,#0a4cc4);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 2px 0 #052a6b}

/* ---------- Social Media 3D Dock ---------- */
.ft-social{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.5rem 2rem;margin-top:clamp(1.6rem,3vw,2.4rem);padding-top:clamp(1.6rem,3vw,2.4rem);
  border-top:1px solid rgba(127,224,255,.22);box-shadow:inset 0 1px 0 rgba(0,0,0,.25)}
.ft-social-copy .ft-col-title{margin-bottom:.35rem}
.ft-social-copy p{margin:0;color:#d6ecff;font-size:.95rem;line-height:1.8}
.ft-social-row{display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(1rem,2.4vw,2rem);list-style:none;margin:0;padding:0}
.ft-soc{--s:68px;--rx:0deg;--ry:0deg;position:relative;display:grid;justify-items:center;gap:.7rem;padding:.3rem .5rem 0;text-decoration:none;color:inherit;perspective:700px;
  animation:ftSocFloat 4.6s ease-in-out infinite;animation-delay:var(--d,0s)}
.ft-soc:hover,.ft-soc:focus-visible{animation-play-state:paused}
@keyframes ftSocFloat{50%{transform:translateY(-6px)}}
.ft-soc-tile{--ty:0px;position:relative;display:grid;place-items:center;width:var(--s);height:var(--s);border-radius:22px;color:#ffffff;background:linear-gradient(160deg,var(--c1),var(--c2));
  transform-style:preserve-3d;transform:rotateX(var(--rx)) rotateY(var(--ry)) translateY(var(--ty));transition:transform .18s ease-out,box-shadow .3s ease;
  box-shadow:inset 0 3px 0 rgba(255,255,255,.55),inset 0 -8px 14px rgba(0,0,0,.28),0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--edge),0 5px 0 var(--edge),0 6px 0 var(--edge),0 7px 0 var(--deep),0 8px 0 var(--deep),0 9px 0 var(--deep),0 20px 22px rgba(0,0,0,.4)}
.ft-soc-tile::before{content:"";position:absolute;inset:3px 3px 50% 3px;border-radius:19px 19px 50% 50%;background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,0));pointer-events:none}
.ft-soc-tile svg{position:relative;width:46%;height:46%;transform:translateZ(38px);filter:drop-shadow(0 7px 4px rgba(0,0,0,.4))}
.ft-soc[data-k="tiktok"] .ft-soc-tile svg{filter:drop-shadow(-2px -2px 0 #25f4ee) drop-shadow(2px 2px 0 #fe2c55) drop-shadow(0 7px 4px rgba(0,0,0,.4))}
.ft-soc:hover .ft-soc-tile,.ft-soc:focus-visible .ft-soc-tile{--ty:-12px;
  box-shadow:inset 0 3px 0 rgba(255,255,255,.6),inset 0 -8px 14px rgba(0,0,0,.25),0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--edge),0 5px 0 var(--edge),0 6px 0 var(--edge),0 7px 0 var(--deep),0 8px 0 var(--deep),0 9px 0 var(--deep),0 34px 34px rgba(0,0,0,.45),0 0 42px var(--glow)}
.ft-soc:active .ft-soc-tile{--ty:-2px}
.ft-soc:focus-visible{outline:3px solid #ffffff;outline-offset:5px;border-radius:22px}
.ft-soc-floor{position:absolute;left:50%;top:calc(var(--s) + 20px);width:72%;height:14px;margin-left:-36%;border-radius:50%;pointer-events:none;background:radial-gradient(ellipse,rgba(0,0,0,.55),transparent 70%);transition:transform .3s,opacity .3s}
.ft-soc:hover .ft-soc-floor{transform:scale(.7);opacity:.6}
.ft-soc-name{margin-top:.45rem;font:800 .92rem/1.2 var(--font-arabic),sans-serif;color:#e8f6ff;text-shadow:0 2px 0 rgba(4,26,69,.7)}

/* ---------- Bottom 3D Dock Bar ---------- */
.ft-bottom{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;padding:.95rem 1.35rem;border-radius:22px;background:linear-gradient(180deg,#0f347a 0%,#072154 100%);border:1px solid rgba(255,255,255,.18);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 1px 0 #083a96,0 2px 0 #062f80,0 3px 0 #041f4d,0 16px 26px rgba(0,0,0,.42)}
.ft-copy{margin:0;color:#d6ecff;font-size:.92rem;font-weight:500}
.ft-copy strong{color:#ffffff;font-weight:800}
.ft-bottom-actions{display:flex;flex-wrap:wrap;align-items:center;gap:.85rem}
.ft-legal-link{color:var(--ice);text-decoration:none;font-size:.9rem;font-weight:700;padding:.4rem .75rem;border-radius:10px;transition:background .2s ease,color .2s ease}
.ft-legal-link:hover{color:#ffffff;background:rgba(255,255,255,.12)}
.ft-top-btn{display:inline-flex;align-items:center;gap:.45rem;padding:.58rem 1rem;border-radius:14px;border:1px solid rgba(127,224,255,.4);cursor:pointer;color:#ffffff;font:800 .9rem/1 var(--font-arabic),sans-serif;
  background:linear-gradient(180deg,#38c8ff,#0a4cc4);box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 3px 0 #062f80,0 10px 16px rgba(0,0,0,.35);transition:transform .2s cubic-bezier(.22,1,.36,1),filter .2s}
.ft-top-btn:hover{transform:translateY(-3px);filter:brightness(1.08)}
.ft-top-btn:active{transform:translateY(2px)}

/* ---------- Designer Credit Signature ---------- */
.ft-credit{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.55rem;padding-top:.15rem;font-size:.88rem;font-weight:500;color:rgba(191,233,255,.78);text-align:center}
.ft-credit-sign{position:relative;display:inline-flex;flex-direction:column;align-items:center;padding:.22rem .9rem .32rem;border-radius:999px;text-decoration:none;direction:ltr;color:#ffffff;
  background:linear-gradient(135deg,rgba(56,200,255,.18),rgba(10,76,196,.38));border:1px solid rgba(127,224,255,.38);box-shadow:inset 0 1px 0 rgba(255,255,255,.42),0 2px 0 #052a6b,0 8px 16px rgba(0,0,0,.28);
  transition:transform .22s cubic-bezier(.22,1,.36,1),box-shadow .22s ease,border-color .22s ease,background .22s ease}
.ft-credit-word{font-family:var(--font-arabic),sans-serif;font-weight:800;font-size:1.02rem;line-height:1.1;letter-spacing:.14em;font-style:italic;background:linear-gradient(90deg,#ffffff 0%,#7fe0ff 55%,#38c8ff 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.ft-credit-flourish{width:64px;height:7px;margin-top:1px;color:#38c8ff;opacity:.9;transition:transform .22s cubic-bezier(.22,1,.36,1),color .22s ease}
.ft-credit-sign:hover{transform:translateY(-2px);border-color:#7fe0ff;background:linear-gradient(135deg,rgba(56,200,255,.32),rgba(10,76,196,.62));box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 4px 0 #052a6b,0 12px 22px rgba(0,0,0,.4),0 0 22px rgba(0,174,255,.45)}
.ft-credit-sign:hover .ft-credit-flourish{color:#ffffff;transform:scaleX(1.08)}

.ft a:focus-visible,.ft button:focus-visible{outline:3px solid #ffffff;outline-offset:3px}

/* ---------- Responsive (down to 390px safely) ---------- */
@media (max-width:1100px){
  .ft-grid{grid-template-columns:1fr 1.35fr}
  .ft-side{grid-column:1 / -1;grid-template-columns:repeat(2,minmax(0,1fr));align-items:start}
}
@media (max-width:780px){
  .ft-grid{grid-template-columns:1fr}
  .ft-side{grid-template-columns:1fr}
  .ft-cta{text-align:center;justify-content:center}
  .ft-cta-actions{width:100%;justify-content:center}
  .ft-bottom{justify-content:center;text-align:center}
  .ft-social{justify-content:center;text-align:center}
  .ft-social-copy .ft-col-title{justify-content:center}
}
@media (max-width:560px){
  .ft-services-grid{grid-template-columns:1fr}
  .ft-cta-actions{flex-direction:column;align-items:stretch}
  .ft-btn{width:100%}
  .ft-soc{--s:60px}
  .ft-social-row{gap:1.1rem 1.2rem}
}
@media (prefers-reduced-motion:reduce){
  .ft *{animation:none!important;transition:none!important}
  .ft-cta{transform:none!important}
}
`;

export default function Footer({ pathname = "/" }: { pathname?: string }) {
  const ctaRef = useRef<HTMLDivElement>(null);
  const topWaRef = useRef<HTMLDivElement>(null);
  const sideWaRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  const [topWaOpen, setTopWaOpen] = useState(false);
  const [sideWaOpen, setSideWaOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (topWaRef.current && !topWaRef.current.contains(target)) {
        setTopWaOpen(false);
      }
      if (sideWaRef.current && !sideWaRef.current.contains(target)) {
        setSideWaOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setTopWaOpen(false);
        setSideWaOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onOutside);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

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

  const onSocMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${(-y * 32).toFixed(1)}deg`);
    el.style.setProperty("--ry", `${(x * 32).toFixed(1)}deg`);
  };

  const onSocLeave = (e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty("--rx", "0deg");
    e.currentTarget.style.setProperty("--ry", "0deg");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      className="ft"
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
                ضمان على الإصلاح وأسعار تنافسية حسب الاتفاق.
              </p>
            </div>

            <div className="ft-cta-actions">
              <div ref={topWaRef} className="ft-wa-box">
                <button
                  type="button"
                  onClick={() => setTopWaOpen((o) => !o)}
                  aria-expanded={topWaOpen}
                  aria-controls="ft-top-wa-menu"
                  className="ft-btn ft-btn-pulse"
                  title="تواصل عبر واتساب - لغة البيت"
                >
                  <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
                  <span>واتساب الآن</span>
                </button>

                <div
                  id="ft-top-wa-menu"
                  role="dialog"
                  aria-label="اختر خط الواتساب للتواصل"
                  data-open={topWaOpen ? "true" : "false"}
                  className="ft-wa-pop"
                >
                  <div className="ft-wa-pop-hd">
                    <span>اختر خط التواصل عبر واتساب</span>
                    <button
                      type="button"
                      onClick={() => setTopWaOpen(false)}
                      aria-label="إغلاق القائمة"
                      className="ft-wa-x"
                    >
                      <X size={14} weight="bold" />
                    </button>
                  </div>
                  <div className="ft-wa-list">
                    {WHATSAPP_ACCOUNTS.map((item) => (
                      <a
                        key={item.id}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ft-wa-opt"
                        onClick={() => setTopWaOpen(false)}
                      >
                        <span className="ft-wa-opt-ico" aria-hidden="true">
                          <WhatsappLogo size={20} weight="fill" />
                        </span>
                        <span className="ft-wa-opt-txt">
                          <strong>{item.title}</strong>
                          <small>{item.subtitle}</small>
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                className="ft-btn ft-btn-call"
                href={PAGES.contact}
                title="نموذج التواصل وحجز المعاينة - لغة البيت"
              >
                <span>احجز معاينة الآن</span>
                <CaretLeft size={18} weight="bold" aria-hidden="true" />
              </Link>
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
                title="لغة البيت - الصفحة الرئيسية"
                aria-label="لغة البيت الصفحة الرئيسية"
              >
                <Image
                  src="/Logo.webp"
                  alt="شعار لغة البيت"
                  title="شعار شركة لغة البيت للخدمات المنزلية"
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
                منظومة متكاملة تضم 17 خدمة منزلية وهندسية متخصصة في الرياض، تشمل
                كشف تسربات المياه والمسابح وخطوط الحريق بأجهزة إلكترونية حديثة
                بدون تكسير مع الضمان.
              </p>

              <div className="ft-badges">
                <span className="ft-badge">
                  <ShieldCheck size={16} weight="duotone" aria-hidden="true" />
                  <span>ضمان على الإصلاح</span>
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

            {/* العمود الثاني: جميع الخدمات الـ 16 بنفس روابط الهيدر */}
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
                      title={`${s.t} - ${s.d}`}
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

                <button
                  type="button"
                  onClick={() => setSideWaOpen(true)}
                  className="ft-svc ft-svc-wa"
                  title="محتاج استشارة؟ اختر خط الواتساب الآن"
                >
                  <span className="ft-svc-ico" aria-hidden="true">
                    <WhatsappLogo size={24} weight="fill" />
                  </span>
                  <span className="ft-svc-txt">
                    <strong>محتاج استشارة؟</strong>
                    <small>اختر خط الواتساب الآن</small>
                  </span>
                </button>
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
                          title={`${link.label} - لغة البيت`}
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
                  <div ref={sideWaRef} className="ft-wa-box" style={{ width: "100%" }}>
                    <button
                      type="button"
                      onClick={() => setSideWaOpen((o) => !o)}
                      aria-expanded={sideWaOpen}
                      aria-controls="ft-side-wa-menu"
                      className="ft-contact-item"
                      title="واتساب فوري - اختر خط خدمة العملاء"
                    >
                      <span className="ft-contact-ico" aria-hidden="true">
                        <WhatsappLogo size={18} weight="fill" />
                      </span>
                      <span>واتساب فوري · اختر الخط</span>
                    </button>

                    <div
                      id="ft-side-wa-menu"
                      role="dialog"
                      aria-label="اختر خط الواتساب للتواصل"
                      data-open={sideWaOpen ? "true" : "false"}
                      className="ft-wa-pop ft-wa-pop-up"
                    >
                      <div className="ft-wa-pop-hd">
                        <span>اختر خط التواصل عبر واتساب</span>
                        <button
                          type="button"
                          onClick={() => setSideWaOpen(false)}
                          aria-label="إغلاق القائمة"
                          className="ft-wa-x"
                        >
                          <X size={14} weight="bold" />
                        </button>
                      </div>
                      <div className="ft-wa-list">
                        {WHATSAPP_ACCOUNTS.map((item) => (
                          <a
                            key={item.id}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ft-wa-opt"
                            onClick={() => setSideWaOpen(false)}
                          >
                            <span className="ft-wa-opt-ico" aria-hidden="true">
                              <WhatsappLogo size={20} weight="fill" />
                            </span>
                            <span className="ft-wa-opt-txt">
                              <strong>{item.title}</strong>
                              <small>{item.subtitle}</small>
                            </span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="ft-contact-item" style={{ cursor: "default" }}>
                    <span className="ft-contact-ico" aria-hidden="true">
                      <Clock size={18} weight="duotone" />
                    </span>
                    <span>متاحون على مدار 24 ساعة</span>
                  </div>

                  <div className="ft-contact-item" style={{ cursor: "default" }}>
                    <span className="ft-contact-ico" aria-hidden="true">
                      <MapPin size={18} weight="duotone" />
                    </span>
                    <span>الرياض · المملكة العربية السعودية</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* منصة وسائل التواصل الاجتماعي ثلاثية الأبعاد */}
          <div className="ft-social">
            <div className="ft-social-copy">
              <h3 className="ft-col-title">تابعنا على وسائل التواصل</h3>
              <p>شاهد أحدث أعمالنا وتابع عروضنا أولاً بأول على منصاتنا.</p>
            </div>

            <ul className="ft-social-row">
              {socials.map((s, i) => {
                const SocialIcon = s.Icon;
                return (
                  <li key={s.key}>
                    <a
                      className="ft-soc"
                      data-k={s.key}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer me"
                      title={`تابع لغة البيت على ${s.name}`}
                      aria-label={`تابع لغة البيت على ${s.name}`}
                      onPointerMove={onSocMove}
                      onPointerLeave={onSocLeave}
                      style={
                        {
                          "--c1": s.c1,
                          "--c2": s.c2,
                          "--edge": s.edge,
                          "--deep": s.deep,
                          "--glow": s.glow,
                          "--d": `${i * 0.35}s`,
                        } as CSSProperties
                      }
                    >
                      <span className="ft-soc-tile">
                        <SocialIcon size={32} weight="fill" aria-hidden="true" />
                      </span>
                      <span className="ft-soc-floor" aria-hidden="true" />
                      <span className="ft-soc-name">{s.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* الشريط السفلي ثلاثي الأبعاد */}
        <div className="ft-bottom">
          <p className="ft-copy">
            جميع الحقوق محفوظة © 2026 لشركة <strong>لغة البيت</strong> للخدمات
            المنزلية.
          </p>

          <div className="ft-bottom-actions">
            <Link
              href={PAGES.privacy}
              className="ft-legal-link"
              title="سياسة الخصوصية - لغة البيت"
            >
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

        {/* توقيع التصميم */}
        <div className="ft-credit">
          <span>تم التصميم بواسطة</span>
          <a
            href="https://www.uniquee-ws.com/"
            target="_blank"
            rel="noopener noreferrer"
            title="تم التصميم بواسطة unique"
            className="ft-credit-sign"
          >
            <span className="ft-credit-word">unique</span>
            <svg
              className="ft-credit-flourish"
              viewBox="0 0 92 10"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M2 7.5C28 2 62 1.5 90 6.5"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}