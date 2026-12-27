"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { whatsappAccounts } from "@/data/contactLines";
import Link from "next/link";
import Image from "next/image";

const WHATSAPP_ACCOUNTS = whatsappAccounts();

const SERVICES_BASE = "/our-services";
const PAGES = {
  team: "/team",
  branches: "/branches",
  blog: "/blog",
  about: "/about-us",
  contact: "/contact-us",
};

const services = [
  { t: "كشف تسربات المسابح", d: "بدون تكسير", i: "🏊", slug: "كشف-تسريب-المسابح" },
  { t: "كشف تسربات المياه", d: "إصلاح فوري مع الضمان", i: "💧", slug: "كشف-تسربات-المياه" },
  { t: "كشف خطوط الحريق", d: "فحص كامل للتمديدات", i: "🔥", slug: "كشف-خطوط-الحريق" },
  { t: "تمديد غاز مركزي", d: "أسعار مميزة", i: "🔧", slug: "شركه-تمديد-غاز-مركزي" },
  { t: "كشف تسربات الغاز", d: "اختبار ضغط وإصلاح", i: "🔎", slug: "كشف-تسربات-الغاز" },
  { t: "عوازل مائية", d: "ضد الرطوبة والأمطار", i: "☔", slug: "شركة-عوازل-مائيه" },
  { t: "عزل أسطح", d: "مائي وحراري وفوم", i: "🏠", slug: "عزل-اسطح" },
  { t: "عزل خزانات", d: "أرضية وعلوية", i: "🛢️", slug: "عزل-خزانات-المياه" },
  { t: "مكافحة الحشرات", d: "مبيدات مصرح بها", i: "🐜", slug: "شركه-مكافحه-الحشرات" },
  { t: "غسيل خزانات", d: "تنظيف وتعقيم", i: "🛢️", slug: "غسيل-خزانات-مع-التعقيم" },
  { t: "تسليك مجاري", d: "بالضغط مع التنظيف", i: "🚿", slug: "شركه-تسليك-مجاري" },
  { t: "نقل أثاث مع التخزين", d: "مستودعات مستقلة", i: "🚚", slug: "نقل-اثاث-مع-التخزين" },
  { t: "تنسيق حدائق", d: "جميع المساحات", i: "🌿", slug: "تنسيق-حدائق" },
  { t: "تركيب جبس", d: "ديكورات جبس بورد", i: "🏠", slug: "تركيب-جبس" },
  { t: "لحام خزانات", d: "فايبر جلاس وبلاستيك", i: "🛠️", slug: "لحام-خزانات-فايبر-جلاس-وبلاستيك" },
  { t: "تنظيف أفران الغاز", d: "منازل ومطاعم", i: "🍳", slug: "تنظيف-افران-الغاز" },
  { t: "عزل مواسير حراري", d: "حماية من حرارة الشمس", i: "☀️", slug: "عزل-مواسير-المياه-من-الشمس" },
];

const serviceHref = (slug: string) => `${SERVICES_BASE}/${encodeURI(slug)}`;

/* ---------- وسائل التواصل الاجتماعي ---------- */
const socials = [
  {
    id: "tiktok",
    title: "حساب لغة البيت على تيك توك",
    href: "https://www.tiktok.com/@albayt2002",
    path: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z",
    c1: "#3a3a3f",
    c2: "#0a0a0c",
    edge: "#050506",
    deep: "#000000",
    glow: "rgba(37,244,238,.6)",
  },
  {
    id: "youtube",
    title: "قناة لغة البيت على يوتيوب",
    href: "https://www.youtube.com/channel/UCg4Y_om2DMB3KnGi2AZSv3g",
    path: "M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81zM9.6 15.62V8.38L15.88 12 9.6 15.62z",
    c1: "#ff5a4d",
    c2: "#e00000",
    edge: "#a30000",
    deep: "#6e0000",
    glow: "rgba(255,40,40,.65)",
  },
  {
    id: "facebook",
    title: "صفحة لغة البيت على فيسبوك",
    href: "https://www.facebook.com/people/%D9%84%D8%BA%D9%87-%D8%A7%D9%84%D8%A8%D9%8A%D8%AA/pfbid035aPG6em4nB23dAoGbBK2Y5uHfunWfXmFKtNsFx5kMFZHZ1rsN2t6KkjprvD3FZtRl/",
    path: "M22.68 0H1.32C.59 0 0 .59 0 1.32v21.36C0 23.41.59 24 1.32 24h11.5v-9.29H9.69v-3.62h3.13V8.41c0-3.1 1.89-4.79 4.66-4.79 1.32 0 2.46.1 2.79.14v3.24h-1.92c-1.5 0-1.79.72-1.79 1.76v2.31h3.59l-.47 3.62h-3.12V24h6.12c.73 0 1.32-.59 1.32-1.32V1.32C24 .59 23.41 0 22.68 0z",
    c1: "#4a9bff",
    c2: "#1558c9",
    edge: "#0f449a",
    deep: "#0a2f6e",
    glow: "rgba(24,119,242,.7)",
  },
  {
    id: "x",
    title: "حساب لغة البيت على منصة إكس",
    href: "https://x.com/albayt2002",
    path: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z",
    c1: "#5a6169",
    c2: "#15181c",
    edge: "#07080a",
    deep: "#000000",
    glow: "rgba(190,200,215,.55)",
  },
  {
    id: "pinterest",
    title: "حساب لغة البيت على بنترست",
    href: "https://www.pinterest.com/albaytsa/",
    path: "M12.02 0C5.39 0 0 5.38 0 12.02c0 5.09 3.16 9.43 7.63 11.18-.1-.95-.2-2.41.04-3.45.22-.94 1.41-5.97 1.41-5.97s-.36-.72-.36-1.78c0-1.67.97-2.92 2.17-2.92 1.02 0 1.52.77 1.52 1.69 0 1.03-.66 2.57-.99 4-.28 1.19.6 2.17 1.77 2.17 2.13 0 3.77-2.25 3.77-5.49 0-2.87-2.06-4.88-5.01-4.88-3.41 0-5.41 2.56-5.41 5.2 0 1.03.4 2.13.89 2.73.1.12.11.22.08.34-.09.38-.29 1.19-.33 1.36-.05.22-.18.27-.4.16-1.5-.7-2.44-2.89-2.44-4.65 0-3.79 2.75-7.27 7.93-7.27 4.16 0 7.4 2.97 7.4 6.93 0 4.14-2.61 7.47-6.23 7.47-1.22 0-2.36-.63-2.75-1.38l-.75 2.86c-.27 1.04-1 2.35-1.49 3.15 1.12.35 2.31.54 3.54.54 6.63 0 12.02-5.38 12.02-12.02S18.65 0 12.02 0z",
    c1: "#ff3d57",
    c2: "#b5001a",
    edge: "#82000f",
    deep: "#55000a",
    glow: "rgba(230,0,35,.65)",
  },
];

const WA_PATH =
  "M16 3C9 3 3.3 8.6 3.3 15.5c0 2.3.7 4.4 1.8 6.3L3 29l7.4-1.9c1.8 1 3.8 1.5 5.6 1.5 7 0 12.7-5.6 12.7-12.5S23 3 16 3zm6.9 17.8c-.3.8-1.7 1.5-2.3 1.6-.6.1-1.3.1-2.1-.1-.5-.2-1.1-.4-1.9-.7-3.3-1.4-5.4-4.7-5.6-4.9-.2-.2-1.3-1.7-1.3-3.2s.8-2.3 1.1-2.6c.3-.3.6-.4.8-.4h.6c.2 0 .5-.1.7.5l1 2.3c.1.2.1.4 0 .6l-.4.6-.5.6c-.2.2-.4.4-.2.8.2.4 1 1.6 2.1 2.6 1.4 1.2 2.6 1.6 3 1.8.4.2.6.2.8-.1.2-.3 1-1.2 1.3-1.6.3-.4.5-.3.9-.2l2.1 1c.4.2.7.3.8.5.1.2.1.9-.2 1.7z";

const css = `
.hd{position:fixed;top:14px;left:0;right:0;z-index:1000;padding:0 clamp(.75rem,3vw,2rem);
  direction:rtl;font-family:var(--font-arabic),system-ui,sans-serif;perspective:1400px;pointer-events:none}
.hd *,.hd *::before,.hd *::after{box-sizing:border-box}
.hd-wrap{position:relative;max-width:1280px;margin-inline:auto;pointer-events:auto}

.hd-bar{position:relative;display:flex;align-items:center;gap:.75rem;height:76px;padding:0 1.05rem;border-radius:26px;
  background:linear-gradient(180deg,#143c8c 0%,#0a2a6b 55%,#06204f 100%);
  border:1px solid rgba(255,255,255,.22);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),inset 0 -3px 8px rgba(0,0,0,.28),
    0 1px 0 #0a4cc4,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #041f4d,0 7px 0 #041f4d,
    0 22px 30px rgba(0,0,0,.4),0 0 44px rgba(0,174,255,.22);
  transition:height .3s ease,box-shadow .3s ease}
.hd-bar::before{content:"";position:absolute;inset:2px 2px 52% 2px;border-radius:24px 24px 50% 50%;
  background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,0));pointer-events:none}
.hd[data-scrolled="true"] .hd-bar{height:64px}

/* logo */
.hd-logo{position:relative;display:flex;align-items:center;gap:.6rem;text-decoration:none;flex:none}
.hd-logo-img{display:block;height:66px;width:auto;object-fit:contain;
  filter:drop-shadow(0 6px 6px rgba(0,0,0,.45)) drop-shadow(0 0 10px rgba(0,174,255,.45));
  transition:transform .3s ease,height .3s ease}
.hd-logo:hover .hd-logo-img{transform:scale(1.06) rotate(-2deg)}
.hd[data-scrolled="true"] .hd-logo-img{height:54px}

/* nav */
.hd-nav{position:relative;margin-inline:auto}
.hd-nav ul{display:flex;align-items:center;gap:.2rem;list-style:none;margin:0;padding:0}
.hd-link{position:relative;display:inline-flex;align-items:center;gap:.35rem;padding:.62rem .78rem;border:0;border-radius:14px;
  font:700 .95rem/1 var(--font-arabic),sans-serif;color:#dcefff;text-decoration:none;cursor:pointer;background:transparent;white-space:nowrap;
  transition:transform .18s ease,box-shadow .18s ease,background .18s ease,color .18s}
.hd-link:hover,.hd-link[data-open="true"]{color:#fff;transform:translateY(-3px);
  background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.05));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 1px 0 #0a4cc4,0 2px 0 #083a96,0 3px 0 #062f80,0 10px 14px rgba(0,0,0,.4)}
.hd-link:active{transform:translateY(0);box-shadow:inset 0 2px 4px rgba(0,0,0,.3),0 1px 0 #083a96}
.hd-link[aria-current="page"],.hd-link[data-current="true"]{color:#fff;text-shadow:0 1px 0 rgba(0,0,0,.35);
  background:linear-gradient(180deg,#38a0ff,#0a4cc4);transform:translateY(-2px);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #062f80,0 4px 0 #052a6b,
    0 10px 14px rgba(0,0,0,.4),0 0 20px rgba(0,174,255,.45)}
.hd a:focus-visible,.hd button:focus-visible{outline:3px solid #fff;outline-offset:3px}
.hd-chev{width:14px;height:14px;transition:transform .25s}
.hd-link[data-open="true"] .hd-chev{transform:rotate(180deg)}

/* social media (3D brand tiles) */
.hd-soc{display:flex;align-items:center;gap:.4rem;flex:none;list-style:none;margin:0;padding:0}
.hd-soc::before{content:"";width:2px;height:32px;margin-inline-end:.25rem;border-radius:2px;
  background:linear-gradient(180deg,transparent,rgba(127,224,255,.65),transparent)}
.hd-soc li{display:flex}
.hd-sb{--s:36px;position:relative;display:grid;place-items:center;width:var(--s);height:var(--s);border-radius:12px;color:#fff;text-decoration:none;
  background:linear-gradient(160deg,var(--c1),var(--c2));border:1px solid rgba(255,255,255,.3);transform-style:preserve-3d;
  box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -4px 7px rgba(0,0,0,.25),
    0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--deep),0 5px 0 var(--deep),
    0 10px 14px rgba(0,0,0,.42);
  transition:transform .2s cubic-bezier(.2,.8,.2,1),box-shadow .2s ease,filter .2s ease}
.hd-sb::after{content:"";position:absolute;inset:2px 2px 50% 2px;border-radius:10px 10px 40% 40%;
  background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,0));pointer-events:none}
.hd-sb svg{position:relative;z-index:1;width:46%;height:46%;fill:currentColor;filter:drop-shadow(0 2px 2px rgba(0,0,0,.45));
  transition:transform .2s cubic-bezier(.2,.8,.2,1)}
.hd-sb[data-k="tiktok"] svg{filter:drop-shadow(-1px -1px 0 #25f4ee) drop-shadow(1px 1px 0 #fe2c55) drop-shadow(0 2px 2px rgba(0,0,0,.4))}
.hd-sb:hover,.hd-sb:focus-visible{transform:translateY(-5px) rotateX(14deg);filter:brightness(1.1);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.65),inset 0 -4px 7px rgba(0,0,0,.2),
    0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--deep),0 5px 0 var(--deep),
    0 18px 22px rgba(0,0,0,.5),0 0 24px var(--glow)}
.hd-sb:hover svg{transform:scale(1.14) translateZ(10px)}
.hd-sb:active{transform:translateY(2px);box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 1px 0 var(--edge),0 2px 0 var(--deep),0 4px 8px rgba(0,0,0,.45)}
.hd-soc-m{display:none}

/* mega dropdown */
.hd-panel{position:absolute;top:calc(100% + 14px);left:0;right:0;padding:1.3rem;border-radius:28px;
  background:linear-gradient(180deg,#123a85 0%,#0a2a6b 60%,#06204f 100%);
  border:1px solid rgba(255,255,255,.22);transform-origin:50% 0;
  transform:rotateX(-16deg) translateY(-12px);opacity:0;visibility:hidden;
  transition:transform .32s cubic-bezier(.2,.8,.2,1),opacity .22s ease,visibility .22s;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 1px 0 #0a4cc4,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,
    0 5px 0 #062f80,0 6px 0 #041f4d,0 30px 50px rgba(0,0,0,.5),0 0 50px rgba(0,174,255,.2)}
.hd-panel::before{content:"";position:absolute;left:0;right:0;top:-16px;height:16px}
.hd-panel[data-open="true"]{transform:rotateX(0) translateY(0);opacity:1;visibility:visible}
.hd-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:.8rem}
.hd-item{display:flex;align-items:center;gap:.85rem;padding:.8rem .9rem;border-radius:20px;text-decoration:none;color:#fff;
  background:linear-gradient(150deg,rgba(255,255,255,.14),rgba(255,255,255,.03));border:1px solid rgba(255,255,255,.16);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 3px 0 #052a6b;
  transition:transform .2s ease,box-shadow .2s ease,background .2s}
.hd-item:hover{transform:translateY(-4px);
  background:linear-gradient(150deg,rgba(255,255,255,.26),rgba(0,174,255,.18));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.5),0 5px 0 #052a6b,0 14px 20px rgba(0,0,0,.4),0 0 22px rgba(0,174,255,.45)}
.hd-ico{flex:none;width:50px;height:50px;border-radius:15px;display:grid;place-items:center;font-size:1.6rem;
  background:linear-gradient(180deg,#38c8ff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.7),0 3px 0 #062f80,0 8px 10px rgba(0,0,0,.35)}
.hd-item strong{display:block;font:800 1.08rem/1.3 var(--font-arabic),sans-serif;text-shadow:0 2px 0 rgba(4,26,69,.7)}
.hd-item small{display:block;margin-top:.15rem;font-size:.85rem;color:#bfe9ff}
.hd-tile-wa{width:100%;text-align:right;cursor:pointer;font-family:inherit;
  background:linear-gradient(180deg,#4cf08c,#1fb457);border-color:rgba(255,255,255,.4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 3px 0 #128c4a,0 4px 0 #0b5d33}
.hd-tile-wa:hover{background:linear-gradient(180deg,#5cf59a,#25c262);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 5px 0 #0b5d33,0 14px 20px rgba(0,0,0,.4),0 0 26px rgba(37,211,102,.55)}
.hd-tile-wa .hd-ico{background:linear-gradient(180deg,#fff,#d6ffe6);box-shadow:inset 0 2px 0 #fff,0 3px 0 #0b5d33}
.hd-tile-wa .hd-ico svg{fill:#128c4a}
.hd-tile-wa small{color:#eafff2}

/* whatsapp button & 3D popup menu */
.hd-wa-box{position:relative;flex:none}
.hd-wa{--edge:#128c4a;--deep:#0b5d33;position:relative;display:inline-flex;align-items:center;gap:.55rem;
  padding:.78rem 1.15rem;border:0;border-radius:17px;text-decoration:none;color:#fff;cursor:pointer;
  font:800 1rem/1 var(--font-arabic),sans-serif;text-shadow:0 2px 0 rgba(0,0,0,.25);
  background:linear-gradient(180deg,#4cf08c,#1fb457);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.65),inset 0 -3px 5px rgba(0,0,0,.18),
    0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--edge),0 5px 0 var(--deep),0 6px 0 var(--deep),
    0 14px 18px rgba(0,0,0,.4),0 0 26px rgba(37,211,102,.35);
  transition:transform .15s ease,box-shadow .15s ease,filter .2s}
.hd-wa::after{content:"";position:absolute;inset:2px 2px 50% 2px;border-radius:15px 15px 40% 40%;
  background:linear-gradient(180deg,rgba(255,255,255,.45),rgba(255,255,255,0));pointer-events:none}
.hd-wa:hover{transform:translateY(-3px);filter:brightness(1.07)}
.hd-wa:active{transform:translateY(5px);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 1px 0 var(--edge),0 2px 0 var(--deep),0 5px 8px rgba(0,0,0,.5)}
.hd-wa svg{flex:none;width:23px;height:23px;fill:#fff}

.hd-wa-pop{position:absolute;top:calc(100% + 14px);left:0;width:280px;padding:.85rem;border-radius:22px;z-index:1100;
  background:linear-gradient(165deg,#002b6b 0%,#001d4a 60%,#001233 100%);
  border:1px solid rgba(56,198,255,.45);transform-origin:top left;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 6px 0 #001233,0 24px 42px rgba(0,0,0,.68),0 0 32px rgba(0,168,243,.25);
  transition:opacity .24s cubic-bezier(.22,1,.36,1),transform .24s cubic-bezier(.22,1,.36,1),visibility .24s}
.hd-wa-pop[data-open="false"]{opacity:0;visibility:hidden;pointer-events:none;
  transform:perspective(700px) rotateX(14deg) translateY(-8px) scale(.95)}
.hd-wa-pop[data-open="true"]{opacity:1;visibility:visible;pointer-events:auto;
  transform:perspective(700px) rotateX(0deg) translateY(0) scale(1)}
.hd-wa-pop-hd{display:flex;align-items:center;justify-content:space-between;padding:.1rem .25rem .6rem;margin-bottom:.6rem;
  border-bottom:1px solid rgba(56,198,255,.22)}
.hd-wa-pop-hd span{font-size:.84rem;font-weight:800;color:#7fe0ff}
.hd-wa-x{width:26px;height:26px;border-radius:999px;border:1px solid rgba(56,198,255,.3);background:rgba(0,18,51,.7);
  color:#d6ecff;display:grid;place-items:center;cursor:pointer;font-size:.8rem;line-height:1}
.hd-wa-x:hover{background:#0052b4;color:#fff}
.hd-wa-list{display:flex;flex-direction:column;gap:.55rem}
.hd-wa-opt{display:flex;align-items:center;gap:.65rem;padding:.7rem .8rem;border-radius:16px;text-decoration:none;color:#fff;
  border:1px solid rgba(114,245,165,.45);background:linear-gradient(180deg,#163d66 0%,#0b2749 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 4px 0 #05162d,0 10px 18px rgba(0,0,0,.38);
  transition:transform .2s cubic-bezier(.22,1,.36,1),border-color .2s,filter .2s}
.hd-wa-opt:hover{transform:translateY(-2px);border-color:#4cf08c;filter:brightness(1.08)}
.hd-wa-opt:active{transform:translateY(2px);box-shadow:inset 0 1px 0 rgba(255,255,255,.15),0 2px 0 #05162d}
.hd-wa-opt-ico{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;flex:none;
  background:linear-gradient(180deg,#4cf08c 0%,#1fb457 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 3px 0 #0b5d33}
.hd-wa-opt-ico svg{width:20px;height:20px;fill:#fff}
.hd-wa-opt-txt{display:flex;flex-direction:column;line-height:1.3}
.hd-wa-opt-txt strong{font-size:.85rem;font-weight:800;color:#fff}
.hd-wa-opt-txt small{font-size:.71rem;font-weight:600;color:#bfe6ff}

/* burger */
.hd-burger{display:none;position:relative;flex:none;width:50px;height:50px;border:0;border-radius:15px;cursor:pointer;padding:0;
  background:linear-gradient(180deg,#2f8dff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.5),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #062f80,0 4px 0 #052a6b,0 10px 14px rgba(0,0,0,.4);
  transition:transform .15s,box-shadow .15s}
.hd-burger:active{transform:translateY(3px);box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 1px 0 #083a96}
.hd-burger i{position:absolute;left:14px;right:14px;height:3px;border-radius:3px;background:#fff;box-shadow:0 1px 0 rgba(0,0,0,.3);
  transition:transform .3s,opacity .2s,top .3s}
.hd-burger i:nth-child(1){top:16px}.hd-burger i:nth-child(2){top:23px}.hd-burger i:nth-child(3){top:30px}
.hd-burger[aria-expanded="true"] i:nth-child(1){top:23px;transform:rotate(45deg)}
.hd-burger[aria-expanded="true"] i:nth-child(2){opacity:0}
.hd-burger[aria-expanded="true"] i:nth-child(3){top:23px;transform:rotate(-45deg)}

/* mobile drawer */
.hd-drawer{display:none}

@media (max-width:1280px){.hd-wa-txt{display:none}.hd-wa{padding:.78rem .85rem}.hd-sb{--s:34px}.hd-link{padding:.6rem .65rem;font-size:.92rem}}
@media (max-width:1100px){.hd-soc{display:none}}
@media (max-width:960px){
  .hd-nav,.hd-panel{display:none}
  .hd-burger{display:block}
  .hd-logo{margin-inline-end:auto}
  .hd-bar{height:66px;gap:.7rem}
  .hd-logo-img{height:54px}
  .hd[data-scrolled="true"] .hd-logo-img{height:48px}
  .hd-drawer{display:block;position:absolute;top:calc(100% + 12px);left:0;right:0;max-height:calc(100vh - 110px);overflow:auto;
    padding:1rem;border-radius:26px;background:linear-gradient(180deg,#123a85 0%,#0a2a6b 60%,#06204f 100%);
    border:1px solid rgba(255,255,255,.22);transform-origin:50% 0;transform:rotateX(-14deg) translateY(-10px);
    opacity:0;visibility:hidden;transition:transform .3s cubic-bezier(.2,.8,.2,1),opacity .2s,visibility .2s;
    box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 1px 0 #0a4cc4,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,
      0 5px 0 #041f4d,0 26px 40px rgba(0,0,0,.5)}
  .hd-drawer[data-open="true"]{transform:none;opacity:1;visibility:visible}
  .hd-drawer ul{list-style:none;margin:0;padding:0;display:grid;gap:.6rem}
  .hd-drawer .hd-link{width:100%;justify-content:space-between;padding:1rem 1.1rem;font-size:1.1rem;
    background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04));
    box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 3px 0 #052a6b}
  .hd-drawer .hd-link[aria-current="page"],.hd-drawer .hd-link[data-current="true"]{transform:none;
    background:linear-gradient(180deg,#38a0ff,#0a4cc4);box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 3px 0 #062f80}
  .hd-sub{display:grid;gap:.5rem;margin-top:.6rem;padding:.2rem 0 .2rem .2rem}
  .hd-sub[hidden]{display:none}
  .hd-sub .hd-item{padding:.6rem .7rem}
  .hd-sub .hd-ico{width:42px;height:42px;font-size:1.3rem}
  .hd-drawer .hd-soc-m{display:block;margin-top:1rem;padding:1rem .8rem 1.1rem;border-radius:20px;text-align:center;
    background:rgba(2,14,42,.45);border:1px solid rgba(127,224,255,.22);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 3px 0 #031436}
  .hd-soc-m p{margin:0 0 .9rem;font:800 1rem/1.3 var(--font-arabic),sans-serif;color:#eff8ff;text-shadow:0 2px 0 rgba(4,26,69,.7)}
  .hd-drawer .hd-soc-m ul{display:flex;flex-wrap:wrap;justify-content:center;gap:.9rem}
  .hd-soc-m .hd-sb{--s:56px;border-radius:17px}
  .hd-drawer-wa{margin-top:1rem;display:grid;gap:.55rem}
}
@media (prefers-reduced-motion:reduce){
  .hd *{transition:none!important}
}
`;

function Chevron() {
  return (
    <svg className="hd-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export default function Header({ pathname = "/" }: { pathname?: string }) {
  const [open, setOpen] = useState(false); // desktop dropdown
  const [mobile, setMobile] = useState(false); // mobile drawer
  const [mSvc, setMSvc] = useState(false); // mobile services accordion
  const [waOpen, setWaOpen] = useState(false); // whatsapp 3D popup
  const [scrolled, setScrolled] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const timer = useRef<number | null>(null);
  const hoverOpened = useRef(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const servicesActive = isActive(SERVICES_BASE);

  const closeAll = () => {
    setOpen(false);
    setMobile(false);
    setMSvc(false);
    setWaOpen(false);
    hoverOpened.current = false;
  };

  const cancel = () => {
    if (timer.current) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };
  const enter = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    cancel();
    hoverOpened.current = true;
    setOpen(true);
  };
  const leave = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    cancel();
    timer.current = window.setTimeout(() => {
      setOpen(false);
      hoverOpened.current = false;
    }, 180);
  };
  const onServicesClick = () => {
    if (hoverOpened.current) {
      hoverOpened.current = false;
      return;
    }
    setOpen((o) => !o);
  };

  // shrink on scroll
  useEffect(() => {
    const on = () => {
      const v = window.scrollY > 20;
      setScrolled((p) => (p === v ? p : v));
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Escape, outside click, leaving mobile width
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setMobile(false);
        setWaOpen(false);
      }
    };
    const onDown = (e: globalThis.PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
        setMobile(false);
        setWaOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 960) setMobile(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("resize", onResize);
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  // lock page scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const pageLinks = [
    { label: "الفريق", href: PAGES.team },
    { label: "فروعنا", href: PAGES.branches },
    { label: "المدونة", href: PAGES.blog },
    { label: "من نحن", href: PAGES.about },
    { label: "اتصل بنا", href: PAGES.contact },
  ];

  const waIcon = (
    <svg width="24" height="24" viewBox="0 0 32 32" aria-hidden="true">
      <path d={WA_PATH} />
    </svg>
  );

  const socialItems = socials.map((s) => (
    <li key={s.id}>
      <a
        className="hd-sb"
        data-k={s.id}
        href={s.href}
        target="_blank"
        rel="noopener noreferrer me"
        title={s.title}
        aria-label={s.title}
        style={
          {
            "--c1": s.c1,
            "--c2": s.c2,
            "--edge": s.edge,
            "--deep": s.deep,
            "--glow": s.glow,
          } as CSSProperties
        }
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={s.path} />
        </svg>
      </a>
    </li>
  ));

  return (
    <header className="hd" data-scrolled={scrolled} dir="rtl" lang="ar">
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <div className="hd-wrap" ref={wrapRef}>
        <div className="hd-bar">
          <Link
            href="/"
            className="hd-logo"
            title="لغة البيت - الصفحة الرئيسية"
            aria-label="لغة البيت - الصفحة الرئيسية"
            onClick={closeAll}
          >
            <Image
              src="/Logo.webp"
              alt="لغة البيت"
              title="لغة البيت للخدمات المنزلية"
              width={150}
              height={100}
              priority
              className="hd-logo-img"
            />
          </Link>

          <nav className="hd-nav" aria-label="القائمة الرئيسية">
            <ul>
              <li>
                <Link
                  href="/"
                  className="hd-link"
                  title="الرئيسية - لغة البيت"
                  aria-current={isActive("/") ? "page" : undefined}
                  onClick={closeAll}
                >
                  الرئيسية
                </Link>
              </li>

              <li onPointerEnter={enter} onPointerLeave={leave}>
                <button
                  type="button"
                  className="hd-link"
                  data-open={open}
                  data-current={servicesActive}
                  aria-haspopup="true"
                  aria-expanded={open}
                  aria-controls="hd-services-panel"
                  onClick={onServicesClick}
                >
                  الخدمات
                  <Chevron />
                </button>
              </li>

              {pageLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="hd-link"
                    title={`${l.label} - لغة البيت`}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    onClick={closeAll}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="hd-soc" aria-label="حسابات لغة البيت على وسائل التواصل الاجتماعي">
            {socialItems}
          </ul>

          <div className="hd-wa-box">
            <button
              type="button"
              className="hd-wa"
              aria-expanded={waOpen}
              aria-controls="hd-wa-popup"
              title="تواصل عبر واتساب - لغة البيت"
              aria-label="تواصل عبر واتساب"
              onClick={() => {
                setOpen(false);
                setMobile(false);
                setWaOpen((w) => !w);
              }}
            >
              {waIcon}
              <span className="hd-wa-txt">واتساب</span>
            </button>

            <div
              id="hd-wa-popup"
              role="dialog"
              aria-label="اختر خط الواتساب للتواصل"
              data-open={waOpen ? "true" : "false"}
              className="hd-wa-pop"
            >
              <div className="hd-wa-pop-hd">
                <span>اختر خط التواصل عبر واتساب</span>
                <button
                  type="button"
                  className="hd-wa-x"
                  aria-label="إغلاق القائمة"
                  onClick={() => setWaOpen(false)}
                >
                  ✕
                </button>
              </div>
              <div className="hd-wa-list">
                {WHATSAPP_ACCOUNTS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hd-wa-opt"
                    onClick={closeAll}
                  >
                    <span className="hd-wa-opt-ico" aria-hidden="true">
                      {waIcon}
                    </span>
                    <span className="hd-wa-opt-txt">
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="hd-burger"
            aria-label={mobile ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={mobile}
            aria-controls="hd-drawer"
            onClick={() => {
              setWaOpen(false);
              setMobile((m) => !m);
            }}
          >
            <i />
            <i />
            <i />
          </button>
        </div>

        {/* desktop mega dropdown */}
        <div
          id="hd-services-panel"
          className="hd-panel"
          data-open={open}
          aria-hidden={!open}
          onPointerEnter={enter}
          onPointerLeave={leave}
        >
          <div className="hd-grid">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={serviceHref(s.slug)}
                className="hd-item"
                title={`${s.t} - ${s.d}`}
                onClick={closeAll}
              >
                <span className="hd-ico" aria-hidden="true">{s.i}</span>
                <span>
                  <strong>{s.t}</strong>
                  <small>{s.d}</small>
                </span>
              </Link>
            ))}
            <button
              type="button"
              className="hd-item hd-tile-wa"
              title="محتاج استشارة؟ اختر خط الواتساب"
              onClick={() => {
                setOpen(false);
                setWaOpen(true);
              }}
            >
              <span className="hd-ico" aria-hidden="true">{waIcon}</span>
              <span>
                <strong>محتاج استشارة؟</strong>
                <small>اختر خط الواتساب الآن</small>
              </span>
            </button>
          </div>
        </div>

        {/* mobile drawer */}
        <div id="hd-drawer" className="hd-drawer" data-open={mobile} aria-hidden={!mobile}>
          <ul>
            <li>
              <Link
                href="/"
                className="hd-link"
                title="الرئيسية - لغة البيت"
                aria-current={isActive("/") ? "page" : undefined}
                onClick={closeAll}
              >
                الرئيسية
              </Link>
            </li>
            <li>
              <button
                type="button"
                className="hd-link"
                data-open={mSvc}
                data-current={servicesActive}
                aria-expanded={mSvc}
                onClick={() => setMSvc((v) => !v)}
              >
                الخدمات
                <Chevron />
              </button>
              <div className="hd-sub" hidden={!mSvc}>
                {services.map((s) => (
                  <Link
                    key={s.slug}
                    href={serviceHref(s.slug)}
                    className="hd-item"
                    title={`${s.t} - ${s.d}`}
                    onClick={closeAll}
                  >
                    <span className="hd-ico" aria-hidden="true">{s.i}</span>
                    <span>
                      <strong>{s.t}</strong>
                      <small>{s.d}</small>
                    </span>
                  </Link>
                ))}
              </div>
            </li>
            {pageLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="hd-link"
                  title={`${l.label} - لغة البيت`}
                  aria-current={isActive(l.href) ? "page" : undefined}
                  onClick={closeAll}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hd-soc-m">
            <p>تابعنا على وسائل التواصل</p>
            <ul aria-label="حسابات لغة البيت على وسائل التواصل الاجتماعي">{socialItems}</ul>
          </div>

          <div className="hd-drawer-wa">
            {WHATSAPP_ACCOUNTS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hd-wa-opt"
                onClick={closeAll}
              >
                <span className="hd-wa-opt-ico" aria-hidden="true">
                  {waIcon}
                </span>
                <span className="hd-wa-opt-txt">
                  <strong>{item.title}</strong>
                  <small>{item.subtitle}</small>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}