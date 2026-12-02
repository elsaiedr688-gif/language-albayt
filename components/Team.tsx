"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type ReactElement,
} from "react";
import Link from "next/link";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import { ArrowLeft, WhatsappLogo, X } from "@phosphor-icons/react";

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

const TEAM_BASE = "/team";
const WHATSAPP_LINES = [
  {
    id: "tm-wa-1",
    title: "خدمة العملاء — الخط الأول",
    subtitle: "رد فوري واستفسارات الحجز",
    phone: "966504461815",
  },
  {
    id: "tm-wa-2",
    title: "خدمة العملاء — الخط الثاني",
    subtitle: "الدعم الفني ومتابعة الطلبات",
    phone: "966536764310",
  },
];

const SOCIALS_URLS = {
  youtube: "",
  tiktok: "",
  x: "",
  facebook: "",
  email: "",
};
const AUTOPLAY_MS = 6000;

type Member = {
  id: string;
  name: string;
  role: string;
  area: string;
  slug: string;
  img: string;
  desc: string;
};

const TEAM: Member[] = [
  {
    id: "east",
    name: "مندوب شرق الرياض",
    role: "فني",
    area: "شرق الرياض",
    slug: "مندوب-شرق-الرياض",
    img: "/team/east.webp",
    desc: "فني متخصص في الكشف عن تسرب المياه بأحدث الأجهزة وتقديم تقارير شركة المياه الوطنية",
  },
  {
    id: "north",
    name: "مندوب شمال الرياض",
    role: "فني",
    area: "شمال الرياض",
    slug: "مندوب-شمال-الرياض",
    img: "/team/north.webp",
    desc: "فني في شمال الرياض للكشف الإلكتروني بدون تكسير وتغطية الخدمات المنزلية المتكاملة",
  },
  {
    id: "west",
    name: "مندوب غرب الرياض",
    role: "فني",
    area: "غرب الرياض",
    slug: "مندوب-غرب-الرياض",
    img: "/team/west.webp",
    desc: "أفضل فني في غرب الرياض للكشف بالموجات فوق الصوتية وحماية الأساسات والأرضيات",
  },
  {
    id: "south",
    name: "مندوب جنوب الرياض",
    role: "فني",
    area: "جنوب الرياض",
    slug: "مندوب-جنوب-الرياض",
    img: "/team/south.webp",
    desc: "فني متخصص في إصلاح وكشف تسربات المياه والغاز وتقديم تقارير الصيانة بجنوب الرياض",
  },
  {
    id: "outside",
    name: "مندوب خارج الرياض",
    role: "فني",
    area: "الدمام والمنطقة الشرقية والقصيم والخرج",
    slug: "مندوب-خارج-الرياض",
    img: "/team/outside.webp",
    desc: "فني يغطي الدمام والمنطقة الشرقية والقصيم والخرج بأحدث الأجهزة مع الصيانة والضمان",
  },
];

const memberHref = (m: Member) => `${TEAM_BASE}/${encodeURI(m.slug)}`;
const imgAlt = (m: Member) =>
  `${m.name} - ${m.role} معتمد في ${m.area} | لغة البيت`;

const LEAD =
  "شركة لغة البيت للخدمات المنزلية لديها أفضل الفنيين المتخصصين في جميع المجالات في كشف تسرب المياه والغاز وتسرب المسابح وتسرب خطوط الحريق وتنفيذ العوازل ومكافحة الحشرات وتنظيف الخزانات وتسليك المجاري";

const ICON_PATHS: Record<string, string> = {
  youtube:
    "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.500 2.500 0 0 0 1.800-1.800C22 15.200 22 12 22 12s0-3.200-.4-4.800zM10 15V9l5.200 3z",
  tiktok:
    "M16.6 3c.3 2.300 1.700 3.800 4 3.900V10c-1.400.1-2.700-.4-4-1.200v5.800c0 3.700-3 6-6 5.400-2.700-.5-4.600-3-4.200-5.800.4-3 3.100-4.900 6-4.400v3.200c-1.500-.4-3 .6-3 2.200 0 1.500 1.300 2.500 2.600 2.200 1-.2 1.700-1.100 1.700-2.200V3z",
  x: "M17.800 3h3.100l-6.800 7.700L22 21h-6.200l-4.900-6.300L5.200 21H2.100l7.300-8.300L2 3h6.400l4.400 5.800zm-1.100 16.200h1.700L7.300 4.700H5.500z",
  facebook:
    "M13.500 21v-8h2.700l.4-3.200h-3.100V7.800c0-.9.3-1.500 1.600-1.500h1.700V3.400c-.3 0-1.300-.1-2.400-.1-2.400 0-4.100 1.500-4.100 4.200v2.300H7.600V13h2.700v8z",
};

function SocialIcon({ k }: { k: string }): ReactElement {
  if (k === "email") {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={ICON_PATHS[k]} />
    </svg>
  );
}

function extraSocials() {
  return [
    { k: "youtube", label: "يوتيوب", href: SOCIALS_URLS.youtube },
    { k: "tiktok", label: "تيك توك", href: SOCIALS_URLS.tiktok },
    { k: "x", label: "تويتر", href: SOCIALS_URLS.x },
    { k: "facebook", label: "فيسبوك", href: SOCIALS_URLS.facebook },
    { k: "email", label: "البريد الإلكتروني", href: SOCIALS_URLS.email },
  ].filter((s) => s.href);
}

const css = `
.tm{--ice:#bfe9ff;position:relative;overflow-x:clip;direction:rtl;color:#fff;
  content-visibility:visible!important;contain:none!important;
  font-family:var(--font-body),system-ui,sans-serif;perspective:1600px;
  padding:clamp(4rem,8vw,7rem) clamp(1.25rem,6vw,6rem) clamp(5rem,9vw,8rem);
  background:radial-gradient(45% 35% at 80% 15%,rgba(0,174,255,.28),transparent 70%),
    radial-gradient(40% 40% at 8% 90%,rgba(10,76,196,.45),transparent 70%),
    linear-gradient(180deg,#06255f 0%,#041a45 100%)}
.tm *,.tm *::before,.tm *::after{box-sizing:border-box}
.tm::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;
  background:linear-gradient(rgba(0,174,255,.12) 1px,transparent 1px) 0 0/64px 64px,
    linear-gradient(90deg,rgba(0,174,255,.12) 1px,transparent 1px) 0 0/64px 64px;
  -webkit-mask-image:linear-gradient(180deg,transparent,#000 40%,transparent);mask-image:linear-gradient(180deg,transparent,#000 40%,transparent)}

.tm-head{position:relative;text-align:center;margin-bottom:clamp(2.5rem,5vw,4rem)}
.tm-h2{margin:0;font-family:var(--font-display),sans-serif;font-weight:800;font-size:clamp(3rem,7vw,5.2rem);line-height:1.1;color:#e8f6ff;
  text-shadow:0 1px 0 #7fcfff,0 2px 0 #4db8ff,0 3px 0 #1f8fe6,0 4px 0 #0f6fd0,0 5px 0 #0a56b0,0 6px 0 #08418f,
    0 7px 0 #063376,0 8px 0 #052a63,0 14px 18px rgba(0,0,0,.5),0 0 50px rgba(0,174,255,.4)}
.tm-bar{width:96px;height:9px;margin:1rem auto 1.4rem;border-radius:9px;background:linear-gradient(90deg,#38c8ff,#0a4cc4);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #052a6b,0 10px 14px rgba(0,0,0,.4),0 0 20px rgba(0,174,255,.5)}
.tm-lead{max-width:62rem;margin:0 auto;color:#d6ecff;font-size:clamp(1.05rem,1.6vw,1.25rem);line-height:2}

.tm-stage{position:relative;display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(1.5rem,4vw,3.5rem);
  max-width:1240px;margin:0 auto;align-items:center}

/* featured card */
.tm-card{position:relative;margin-bottom:34px;transform-style:preserve-3d;will-change:transform;
  transform:rotateY(calc(var(--tx,0)*14deg)) rotateX(calc(var(--ty,0)*-10deg));transition:transform .2s cubic-bezier(.22,1,.36,1)}
.tm-body{position:relative;border-radius:32px;transform-style:preserve-3d;
  background:linear-gradient(160deg,#1b4fae 0%,#0a2a6b 55%,#06204f 100%);border:1px solid rgba(255,255,255,.25);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),
    0 1px 0 #0a4cc4,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #052a6b,0 7px 0 #052a6b,0 8px 0 #041f4d,0 9px 0 #041f4d,
    0 40px 60px rgba(0,0,0,.5),0 0 60px rgba(0,174,255,.25)}
.tm-photo{position:relative;height:clamp(340px,44vw,470px);transform-style:preserve-3d}
.tm-plate{position:absolute;inset:10px 10px 0 10px;border-radius:24px 24px 0 0;
  background:radial-gradient(70% 60% at 50% 42%,rgba(120,220,255,.6),rgba(0,120,230,.28) 55%,rgba(255,255,255,.05));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.5),inset 0 -30px 40px rgba(4,26,69,.35)}
.tm-fig{position:absolute;inset:0;display:grid;place-items:end center;transform:translateZ(50px);padding:14px 12px 10px}
.tm-img{position:relative;z-index:2;height:92%;width:auto;max-width:90%;object-fit:contain;border-radius:18px;
  filter:drop-shadow(0 26px 22px rgba(0,0,0,.45));animation:tmIn .6s cubic-bezier(.22,1,.36,1)}

@keyframes tmIn{from{opacity:0;transform:translateX(46px) rotateY(-28deg) scale(.92)}to{opacity:1;transform:none}}
@keyframes tmFade{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.tm-disc{position:absolute;bottom:14px;left:50%;width:70%;height:46px;border-radius:50%;
  background:radial-gradient(ellipse,rgba(0,0,0,.55),transparent 70%);transform:translateX(-50%) translateZ(8px)}

/* 3D WhatsApp Floating Pill & Menu */
.tm-social-wrap{position:absolute;top:18px;left:18px;z-index:40;transform:translateZ(95px)}
.tm-social{display:flex;align-items:center;gap:.35rem;padding:.42rem .55rem;border-radius:18px;
  background:linear-gradient(180deg,#fff,#d9ecff);
  box-shadow:inset 0 1px 0 #fff,0 3px 0 #8db8e8,0 4px 0 #6a9bd6,0 14px 18px rgba(0,0,0,.35)}
.tm-wa-trigger{display:inline-flex;align-items:center;gap:.45rem;padding:.45rem .85rem;border:0;border-radius:13px;cursor:pointer;
  color:#ffffff;font:800 .9rem/1 var(--font-body),sans-serif;
  background:linear-gradient(180deg,#4cf08c,#1fb457);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.65),0 3px 0 #0b5d33,0 8px 12px rgba(0,0,0,.28);
  transition:transform .18s ease,filter .18s ease}
.tm-wa-trigger:hover{transform:translateY(-2px);filter:brightness(1.07)}
.tm-wa-trigger:active{transform:translateY(2px)}
.tm-social a{display:grid;place-items:center;width:34px;height:34px;border-radius:12px;color:#0a2a6b;text-decoration:none;
  transition:transform .18s,background .18s,color .18s,box-shadow .18s}
.tm-social a:hover{transform:translateY(-3px);color:#fff;background:linear-gradient(180deg,#38a0ff,#0a4cc4);
  box-shadow:0 3px 0 #052a6b,0 8px 10px rgba(0,0,0,.3)}

.tm-wa-pop{position:absolute;top:calc(100% + 10px);left:0;width:272px;padding:.8rem;border-radius:20px;z-index:90;text-align:right;
  background:linear-gradient(165deg,#002b6b 0%,#001d4a 60%,#001233 100%);
  border:1px solid rgba(56,198,255,.45);transform-origin:top left;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 6px 0 #001233,0 22px 38px rgba(0,0,0,.68),0 0 30px rgba(0,168,243,.25);
  transition:opacity .24s cubic-bezier(.22,1,.36,1),transform .24s cubic-bezier(.22,1,.36,1),visibility .24s}
.tm-wa-pop[data-open="false"]{opacity:0;visibility:hidden;pointer-events:none;
  transform:perspective(700px) rotateX(14deg) translateY(-8px) scale(.95)}
.tm-wa-pop[data-open="true"]{opacity:1;visibility:visible;pointer-events:auto;
  transform:perspective(700px) rotateX(0deg) translateY(0) scale(1)}
.tm-wa-hd{display:flex;align-items:center;justify-content:space-between;padding:.1rem .2rem .55rem;margin-bottom:.55rem;
  border-bottom:1px solid rgba(56,198,255,.22)}
.tm-wa-hd span{font-size:.82rem;font-weight:800;color:#7fe0ff}
.tm-wa-x{width:25px;height:25px;border-radius:999px;border:1px solid rgba(56,198,255,.3);background:rgba(0,18,51,.7);
  color:#d6ecff;display:grid;place-items:center;cursor:pointer}
.tm-wa-x:hover{background:#0052b4;color:#fff}
.tm-wa-list{display:flex;flex-direction:column;gap:.5rem}
.tm-wa-opt{display:flex;align-items:center;justify-content:space-between;gap:.55rem;padding:.65rem .75rem;border-radius:14px;text-decoration:none;color:#fff;
  border:1px solid rgba(114,245,165,.45);background:linear-gradient(180deg,#163d66 0%,#0b2749 100%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.22),0 3px 0 #05162d,0 8px 14px rgba(0,0,0,.38);
  transition:transform .2s cubic-bezier(.22,1,.36,1),border-color .2s,filter .2s}
.tm-wa-opt:hover{transform:translateY(-2px);border-color:#4cf08c;filter:brightness(1.08)}
.tm-wa-opt-left{display:flex;align-items:center;gap:.55rem}
.tm-wa-opt-ico{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;flex:none;color:#fff;
  background:linear-gradient(180deg,#4cf08c 0%,#1fb457 100%);box-shadow:inset 0 1px 0 rgba(255,255,255,.55),0 2px 0 #0b5d33}
.tm-wa-opt-txt{display:flex;flex-direction:column;line-height:1.25}
.tm-wa-opt-txt strong{font-size:.82rem;font-weight:800;color:#fff}
.tm-wa-opt-txt small{font-size:.69rem;font-weight:600;color:#bfe6ff}

.tm-info{position:relative;padding:1.4rem 1.4rem 2.8rem;text-align:center;border-radius:0 0 32px 32px;
  border-top:1px solid rgba(255,255,255,.2);background:linear-gradient(180deg,rgba(255,255,255,.12),rgba(255,255,255,.03));transform:translateZ(20px)}
.tm-info > div{animation:tmFade .5s ease}
.tm-info h3{margin:0;font:800 clamp(1.6rem,2.6vw,2.1rem)/1.3 var(--font-display),sans-serif;text-shadow:0 3px 0 rgba(4,26,69,.75),0 10px 14px rgba(0,0,0,.35)}
.tm-pill{display:inline-block;margin:.45rem 0 .7rem;padding:.18rem .9rem;border-radius:999px;font-size:.95rem;font-weight:700;color:var(--ice);
  background:rgba(0,174,255,.22);border:1px solid rgba(255,255,255,.28)}
.tm-info p{margin:0 auto;max-width:28rem;color:#d6ecff;line-height:1.9;font-size:1.08rem}
.tm-more{position:absolute;left:50%;bottom:-30px;display:inline-flex;align-items:center;gap:.5rem;padding:1.05rem 2.4rem;border-radius:18px;
  text-decoration:none;color:#fff;font:800 1.2rem/1 var(--font-display),var(--font-body),sans-serif;text-shadow:0 2px 0 rgba(0,0,0,.3);
  background:linear-gradient(180deg,#2f8dff,#0a4cc4);transform:translateX(-50%) translateZ(70px);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #052a6b,0 7px 0 #052a6b,
    0 18px 22px rgba(0,0,0,.45),0 0 30px rgba(0,174,255,.4);
  transition:transform .15s,box-shadow .15s,filter .2s}
.tm-more::after{content:"";position:absolute;inset:2px 2px 50% 2px;border-radius:16px 16px 40% 40%;background:linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,0));pointer-events:none}
.tm-more:hover{transform:translateX(-50%) translateY(-4px) translateZ(70px);filter:brightness(1.08)}
.tm-more:active{transform:translateX(-50%) translateY(5px) translateZ(70px);box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 1px 0 #083a96,0 2px 0 #052a6b,0 6px 10px rgba(0,0,0,.5)}

/* list */
.tm-list{list-style:none;margin:0;padding:0;display:grid;gap:1.05rem}
.tm-row{position:relative;display:flex;align-items:center;gap:1.15rem;padding:.85rem 1.1rem .95rem;border-radius:24px;text-decoration:none;color:#fff;
  background:linear-gradient(150deg,rgba(255,255,255,.17),rgba(255,255,255,.04)),rgba(10,42,107,.92);border:1px solid rgba(255,255,255,.22);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #062f80,0 4px 0 #052a6b,0 16px 22px rgba(0,0,0,.35);
  transition:transform .25s cubic-bezier(.22,1,.36,1),box-shadow .25s ease,background .25s}
.tm-row:hover{transform:translateX(8px)}
.tm-row[data-active="true"]{transform:translateX(18px) translateY(-3px);border-color:rgba(255,255,255,.5);
  background:linear-gradient(150deg,rgba(255,255,255,.35),rgba(255,255,255,.05) 50%),linear-gradient(180deg,#2f8dff,#0a4cc4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #062f80,0 5px 0 #062f80,0 6px 0 #052a6b,
    0 22px 30px rgba(0,0,0,.45),0 0 34px rgba(0,174,255,.5)}
.tm-row:focus-visible{outline:3px solid #fff;outline-offset:4px}

.tm-av{position:relative;flex:none;width:88px;height:88px;border-radius:24px;overflow:hidden;display:grid;place-items:center;
  background:linear-gradient(155deg,#38c6ff,#0052b4);
  border:2px solid rgba(255,255,255,.48);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.65),0 4px 0 #002b6b,0 6px 0 #00163a,0 12px 16px rgba(0,0,0,.4)}
.tm-av img{display:block;width:100%;height:100%;object-fit:cover}

.tm-txt{display:grid;gap:.25rem}
.tm-txt b{font:800 clamp(1.15rem,1.9vw,1.45rem)/1.3 var(--font-display),sans-serif;text-shadow:0 2px 0 rgba(4,26,69,.6)}
.tm-txt small{width:fit-content;padding:.05rem .7rem;border-radius:999px;font-size:.92rem;font-weight:700;color:var(--ice);background:rgba(0,174,255,.2);border:1px solid rgba(255,255,255,.22)}
.tm-go{margin-inline-start:auto;flex:none;display:grid;place-items:center;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.12);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 3px 0 #052a6b}
.tm-go svg{width:18px;height:18px}
.tm-prog{position:absolute;left:24px;right:24px;bottom:8px;height:4px;border-radius:4px;background:rgba(255,255,255,.9);
  transform-origin:right center;animation:tmProg ${AUTOPLAY_MS}ms linear forwards}
@keyframes tmProg{from{transform:scaleX(0)}to{transform:scaleX(1)}}

@media (max-width:900px){
  .tm-stage{grid-template-columns:1fr}
  .tm-card{margin-bottom:46px}
  .tm-row[data-active="true"],.tm-row:hover{transform:translateY(-2px)}
  .tm-av{width:74px;height:74px;border-radius:20px}
}
@media (prefers-reduced-motion:reduce){
  .tm *{animation:none!important;transition:none!important}
}
`;

export default function Team() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [waOpen, setWaOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const waBoxRef = useRef<HTMLDivElement>(null);
  const raf = useRef(0);
  const lastPointer = useRef("mouse");

  const m = TEAM[active];

  useEffect(() => {
    if (paused || waOpen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(
      () => setActive((a) => (a + 1) % TEAM.length),
      AUTOPLAY_MS
    );
    return () => window.clearTimeout(t);
  }, [active, paused, waOpen]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  useEffect(() => {
    const onOutside = (e: globalThis.MouseEvent) => {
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

  const onTilt = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || raf.current) return;
    const { clientX, clientY } = e;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      const el = cardRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--tx", String((clientX - r.left) / r.width - 0.5));
      el.style.setProperty("--ty", String((clientY - r.top) / r.height - 0.5));
    });
  };

  const onTiltEnd = () => {
    cardRef.current?.style.setProperty("--tx", "0");
    cardRef.current?.style.setProperty("--ty", "0");
  };

  const onRowClick = (e: MouseEvent<HTMLAnchorElement>, i: number) => {
    if (lastPointer.current === "touch" && active !== i) {
      e.preventDefault();
      setActive(i);
    }
  };

  const socials = extraSocials();

  return (
    <section
      className={`tm ${display.variable} ${body.variable}`}
      dir="rtl"
      lang="ar"
      aria-labelledby="tm-title"
    >
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <header className="tm-head">
        <h2 id="tm-title" className="tm-h2">
          الفريق
        </h2>
        <div className="tm-bar" aria-hidden="true" />
        <p className="tm-lead">{LEAD}</p>
      </header>

      <div
        className="tm-stage"
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={(e) => e.pointerType === "mouse" && setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        {/* featured member */}
        <div
          className="tm-card"
          ref={cardRef}
          onPointerMove={onTilt}
          onPointerLeave={onTiltEnd}
        >
          <div className="tm-body">
            <div className="tm-photo">
              <div className="tm-plate" aria-hidden="true" />
              <div className="tm-disc" aria-hidden="true" />
              <div className="tm-fig" key={m.id}>
                <img
                  className="tm-img"
                  src={m.img}
                  alt={imgAlt(m)}
                  title={`${m.name} - ${m.role}`}
                  loading="eager"
                  decoding="async"
                />
              </div>

              <div ref={waBoxRef} className="tm-social-wrap">
                <nav className="tm-social" aria-label={`تواصل مع ${m.name}`}>
                  <button
                    type="button"
                    onClick={() => setWaOpen((o) => !o)}
                    aria-expanded={waOpen}
                    aria-controls="tm-wa-menu"
                    title={`واتساب - ${m.name}`}
                    className="tm-wa-trigger"
                  >
                    <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
                    <span>واتساب</span>
                  </button>

                  {socials.map((s) => (
                    <a
                      key={s.k}
                      href={s.href}
                      title={`${s.label} - ${m.name}`}
                      aria-label={`${s.label} - ${m.name}`}
                      {...(s.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      <SocialIcon k={s.k} />
                    </a>
                  ))}
                </nav>

                <div
                  id="tm-wa-menu"
                  role="dialog"
                  aria-label="اختر خط الواتساب للتواصل"
                  data-open={waOpen ? "true" : "false"}
                  className="tm-wa-pop"
                >
                  <div className="tm-wa-hd">
                    <span>اختر خط التواصل عبر واتساب</span>
                    <button
                      type="button"
                      onClick={() => setWaOpen(false)}
                      aria-label="إغلاق القائمة"
                      className="tm-wa-x"
                    >
                      <X size={13} weight="bold" />
                    </button>
                  </div>
                  <div className="tm-wa-list">
                    {WHATSAPP_LINES.map((line) => (
                      <a
                        key={line.id}
                        href={`https://wa.me/${line.phone}?text=${encodeURIComponent(
                          `السلام عليكم، أريد التواصل مع ${m.name}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tm-wa-opt"
                        onClick={() => setWaOpen(false)}
                      >
                        <span className="tm-wa-opt-left">
                          <span className="tm-wa-opt-ico" aria-hidden="true">
                            <WhatsappLogo size={18} weight="fill" />
                          </span>
                          <span className="tm-wa-opt-txt">
                            <strong>{line.title}</strong>
                            <small>{line.subtitle}</small>
                          </span>
                        </span>
                        <ArrowLeft
                          size={15}
                          weight="bold"
                          color="#4cf08c"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="tm-info" aria-live="polite">
              <div key={m.id}>
                <h3>{m.name}</h3>
                <span className="tm-pill">{m.role}</span>
                <p>{m.desc}</p>
              </div>
              <Link
                href={memberHref(m)}
                className="tm-more"
                title={`اقرأ المزيد عن ${m.name}`}
                aria-label={`اقرأ المزيد عن ${m.name}`}
              >
                اقرأ المزيد
              </Link>
            </div>
          </div>
        </div>

        {/* list */}
        <ul className="tm-list">
          {TEAM.map((t, i) => (
            <li key={t.id}>
              <Link
                href={memberHref(t)}
                className="tm-row"
                data-active={active === i}
                title={`${t.name} - ${t.role}`}
                aria-label={`${t.name} - ${t.role}`}
                aria-current={active === i ? "true" : undefined}
                onPointerEnter={(e) =>
                  e.pointerType === "mouse" && setActive(i)
                }
                onPointerDown={(e) => {
                  lastPointer.current = e.pointerType;
                }}
                onFocus={() => setActive(i)}
                onClick={(e) => onRowClick(e, i)}
              >
                <span className="tm-av">
                  <img
                    src={t.img}
                    alt={imgAlt(t)}
                    title={`${t.name} - ${t.role}`}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="tm-txt">
                  <b>{t.name}</b>
                  <small>{t.role}</small>
                </span>
                <span className="tm-go" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m15 6-6 6 6 6" />
                  </svg>
                </span>
                {active === i && !paused && !waOpen && (
                  <i className="tm-prog" aria-hidden="true" />
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}