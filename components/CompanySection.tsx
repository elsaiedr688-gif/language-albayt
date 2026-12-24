"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Image from "next/image";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import {
  Buildings,
  CaretLeft,
  CaretRight,
  Coins,
  Cpu,
  Drop,
  Flame,
  Handshake,
  ImageSquare,
  Lightbulb,
  MagnifyingGlassPlus,
  MapPin,
  PhoneCall,
  ShieldCheck,
  Sparkle,
  Target,
  UsersThree,
  Warning,
  WhatsappLogo,
  Wrench,
  X,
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

/* ---------- إعدادات سهلة التعديل ---------- */
// لو الصور داخل public مباشرة اتركه فارغاً ""، ولو داخل public/images اجعله "/images"
const IMAGE_BASE = "";
const PHONE_DISPLAY = "055 118 4634";
const PHONE_E164 = "+966551184634";
const WHATSAPP_URL =
  "https://wa.me/966551184634?text=" +
  encodeURIComponent("السلام عليكم، قرأت نبذة شركة لغة البيت وأرغب في الاستفسار عن خدماتكم.");

type GalleryItem = {
  id: string;
  file: string;
  title: string;
  subtitle: string;
  alt: string;
  position: "right" | "center" | "left";
};

const GALLERY: GalleryItem[] = [
  {
    id: "img-aa",
    file: "aa.png",
    title: "معالجة تسربات الأسقف والجدران",
    subtitle: "كشف دقيق لمصدر الرطوبة والترشيح بدون تكسير",
    alt: "كشف ومعالجة تسرب المياه من الأسقف والجدران | شركة لغة البيت",
    position: "right",
  },
  {
    id: "img-bb",
    file: "bb.png",
    title: "تحديد أعطال التمديدات المخفية",
    subtitle: "فحص إلكتروني متطور لشبكات المياه والمسابح",
    alt: "كشف تسربات خطوط المياه والتمديدات المخفية بأجهزة حديثة | شركة لغة البيت",
    position: "center",
  },
  {
    id: "img-cc",
    file: "cc.png",
    title: "إصلاح فوري لأنابيب ووصلات الشبكة",
    subtitle: "طاقم متكامل من السباكين والمبلطين وفنيي الكشف",
    alt: "إصلاح فوري لتسربات المواسير ووصلات الشبكة مع الضمان | شركة لغة البيت",
    position: "left",
  },
];

const REGIONS = ["الرياض", "الدمام", "المنطقة الشرقية"];

/* ---------- نص المقال بعد تحويله إلى بطاقات تفاعلية (الوجه الأمامي: ملخص · الخلفي: النص الكامل) ---------- */
const STORY = [
  {
    Icon: Handshake,
    title: "الشريك الموثوق",
    teaser: "نحمي منازلكم ومبانيكم من خطر التسربات",
    text: "مرحباً بكم في لغة البيت، الشريك الموثوق للكشف عن تسربات المياه. نتقن فن الحفاظ على سلامة المنازل والمباني باستخدام تقنيات متفوقة وفريق من الخبراء المحترفين، ونحدد مواقع التسرب دون الحاجة إلى تكسير أو إتلاف الممتلكات.",
  },
  {
    Icon: Flame,
    title: "خطوط الحريق والغاز والخدمات العامة",
    teaser: "كشف بأفضل الأجهزة وبدون تكسير",
    text: "نتشرف بخدمتكم وحماية ممتلكاتكم، والكشف على خطوط الحريق والغاز المركزي بأفضل الأجهزة والأساليب الحديثة وبدون تكسير، إلى جانب رش المبيدات والنظافة العامة وغسيل الخزانات وتسليك المجاري والترميمات العامة.",
  },
  {
    Icon: Lightbulb,
    title: "ابتكار وضمان",
    teaser: "حياة أكثر سطوعاً وبيئة خالية من التسربات",
    text: "ومن خلال إبداعاتنا وابتكاراتنا نطلق العنان للإمكانات الهائلة للخدمات العامة والضمان، للاستمتاع بحياة أكثر سطوعاً والعيش في بيئة أفضل خالية من التسربات.",
  },
  {
    Icon: Buildings,
    title: "نخدم جميع القطاعات",
    teaser: "منازل ومبانٍ ومراكز تسوق وأماكن عمل",
    text: "نخدم الأسواق الاحترافية والاستهلاكية، ونحدث تحولاً حقيقياً في المساحات الحضرية والمجتمعات وأماكن العمل والمباني ومراكز التسوق فضلاً عن المنازل، عبر نظم وخدمات تساعد عملاءنا على الاستفادة من البيت بدون أي مشاكل.",
  },
  {
    Icon: Target,
    title: "هدفنا",
    teaser: "حلول فعّالة التكلفة تلبي كل احتياجاتك",
    text: "كان الهدف من إنشاء شركتنا تقديم حلول تتميز بفعالية التكلفة وتلبي مختلف احتياجات العملاء في كشف تسربات المياه، إذ تحتاج هذه المشاكل إلى فنيين مختصين في الترميمات الإنشائية والمعمارية جنباً إلى جنب تحت مظلة واحدة.",
  },
  {
    Icon: Coins,
    title: "حلول اقتصادية بجودة عالية",
    teaser: "أسعار تنافسية مع مكافحة جميع الحشرات",
    text: "ننفرد بقدرتنا على توفير أفضل الحلول الاقتصادية مع الحفاظ على الجودة العالية، إلى جانب مكافحة جميع الحشرات بأسعار تنافسية تتيح لنا العمل مع القطاعات العامة والخاصة ومع شريحة أكبر من العملاء.",
  },
  {
    Icon: Warning,
    title: "لماذا الكشف المبكر؟",
    teaser: "فواتير أعلى وجدران متضررة وأسطح متآكلة",
    text: "تعد تسربات المياه من أكبر المشاكل التي تسبب القلق وعدم الراحة نتيجة ارتفاع فاتورة المياه والغاز، كما تلحق الضرر بالجدران بسبب الرطوبة وتتسبب في تآكل الأسطح نتيجة ترشيح المياه.",
  },
  {
    Icon: Drop,
    title: "نظافة الخزانات والمسابح",
    teaser: "تعقيم كامل وكشف إلكتروني بدقة متناهية",
    text: "نقدم نظافة الخزانات والمسابح مع التعقيم، مع الاعتماد على مختص في الكشف الإلكتروني وتحديد منطقة التسريب بدقة متناهية.",
  },
  {
    Icon: MapPin,
    title: "الرياض والدمام والشرقية",
    teaser: "طاقم متكامل وأجهزة عالية الدقة",
    text: "شركة لغة البيت متخصصة في كشف التسربات بالرياض والدمام والمنطقة الشرقية، وتمتلك طاقماً متكاملاً من المبلطين والسباكين وفنيي تحديد التسرب بأجهزة متطورة عالية الدقة في كشف التسربات وعوازل الأسطح وخزانات المياه وكشف المسابح.",
  },
];

const CAPABILITIES = [
  {
    Icon: Cpu,
    title: "أجهزة كشف إلكترونية دقيقة",
    text: "تحديد موقع التسرب بدقة عالية دون الحاجة إلى تكسير أو إتلاف الممتلكات.",
  },
  {
    Icon: UsersThree,
    title: "طاقم فني متكامل تحت مظلة واحدة",
    text: "فنيو تحديد التسرب والسباكون والمبلطون وخبراء الترميم الإنشائي والمعماري.",
  },
  {
    Icon: ShieldCheck,
    title: "حلول اقتصادية وضمان شامل",
    text: "أسعار تنافسية للقطاعات العامة والخاصة مع أعلى معايير الجودة والضمان.",
  },
  {
    Icon: Wrench,
    title: "تغطية شاملة لكل خدمات المبنى",
    text: "خطوط الحريق والغاز المركزي والعوازل والخزانات والمسابح ومكافحة الحشرات.",
  },
];

const imgSrc = (file: string) => `${IMAGE_BASE}/${file}`;

const COMPANY_STYLES = `
.albayt-co3d{--navy-950:#001233;--navy-900:#001d4a;--navy-700:#002b6b;--royal:#0052b4;--sky:#00a8f3;--sky-light:#38c6ff;--ice:#d6ecff;--wa:#25d366;--wa-dark:#128c4a;--wa-deep:#0b5d33;
  position:relative;overflow:hidden;isolation:isolate;direction:rtl;color:#ffffff;font-family:var(--font-body),system-ui,sans-serif;
  padding:clamp(4.25rem,8vw,7rem) clamp(1.25rem,5.5vw,5rem) clamp(4.75rem,8.5vw,7.5rem);
  background:radial-gradient(50% 42% at 50% 24%,rgba(0,168,243,.28),transparent 70%),radial-gradient(42% 42% at 88% 82%,rgba(0,82,180,.44),transparent 70%),linear-gradient(180deg,#002b6b 0%,#001d4a 52%,#001233 100%);
  border-top:1px solid rgba(56,198,255,.18)}
.albayt-co3d *,.albayt-co3d *::before,.albayt-co3d *::after{box-sizing:border-box}
.albayt-co3d-floor{position:absolute;inset:auto -20% -14% -20%;height:52%;z-index:-1;pointer-events:none;
  background:linear-gradient(rgba(0,168,243,.24) 1px,transparent 1px) 0 0/64px 64px,linear-gradient(90deg,rgba(0,168,243,.24) 1px,transparent 1px) 0 0/64px 64px;
  transform:perspective(900px) rotateX(68deg);transform-origin:50% 100%;-webkit-mask-image:linear-gradient(to top,#000 14%,transparent 88%);mask-image:linear-gradient(to top,#000 14%,transparent 88%)}
.albayt-co3d-wrap{position:relative;max-width:1240px;margin-inline:auto;display:grid;gap:clamp(2.25rem,4.5vw,3.5rem)}

/* ---------- العنوان العلوي ---------- */
.albayt-co3d-head{text-align:center;max-width:680px;margin-inline:auto}
.albayt-co3d-badge{display:inline-flex;align-items:center;gap:.55rem;padding:.42rem 1rem;border-radius:999px;font-weight:700;font-size:.9rem;color:var(--ice);border:1px solid rgba(56,198,255,.34);
  background:linear-gradient(180deg,rgba(255,255,255,.14),rgba(255,255,255,.04));box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 8px 18px rgba(0,0,0,.28)}
.albayt-co3d-h2{margin:.9rem 0 0;font-family:var(--font-display),sans-serif;font-weight:800;font-size:clamp(2.8rem,6.2vw,4.8rem);line-height:1.1;color:#eff8ff;
  text-shadow:0 1px 0 #7fcfff,0 2px 0 #38c6ff,0 3px 0 #00a8f3,0 4px 0 #0077d4,0 5px 0 #0052b4,0 6px 0 #003f8c,0 7px 0 #002b6b,0 8px 0 #001d4a,0 16px 20px rgba(0,0,0,.5),0 0 48px rgba(0,168,243,.38)}
.albayt-co3d-bar{width:96px;height:9px;margin:1rem auto 0;border-radius:9px;background:linear-gradient(90deg,#38c6ff,#0052b4);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 0 #003f8c,0 2px 0 #003f8c,0 3px 0 #002b6b,0 10px 14px rgba(0,0,0,.4),0 0 22px rgba(0,168,243,.5)}

/* ---------- معرض الصور الثلاثي الأبعاد ---------- */
.albayt-co3d-gallery-stage{position:relative;perspective:1600px;padding:.75rem 0 1.25rem}
.albayt-co3d-gallery{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(1.1rem,2.4vw,1.85rem);align-items:center;transform-style:preserve-3d;
  transform:rotateY(calc(var(--mx,0)*4deg)) rotateX(calc(var(--my,0)*-3deg));transition:transform .25s cubic-bezier(.22,1,.36,1)}
.albayt-co3d-photo-card{position:relative;display:flex;flex-direction:column;width:100%;padding:10px;border-radius:26px;text-align:right;cursor:pointer;color:#ffffff;
  border:1px solid rgba(127,224,255,.38);background:linear-gradient(155deg,#1654ba 0%,#082b6e 54%,#041b47 100%);transform-style:preserve-3d;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.48),0 1px 0 #0052b4,0 2px 0 #003f8c,0 3px 0 #003f8c,0 4px 0 #002b6b,0 5px 0 #002b6b,0 6px 0 #001d4a,0 24px 36px rgba(0,0,0,.5),0 0 34px rgba(0,168,243,.2);
  transition:transform .45s cubic-bezier(.22,1,.36,1),box-shadow .45s cubic-bezier(.22,1,.36,1),border-color .3s ease}
.albayt-co3d-photo-card[data-pos="right"]{transform:rotateY(-11deg) rotateX(4deg)}
.albayt-co3d-photo-card[data-pos="center"]{transform:translateY(-10px) translateZ(26px) rotateX(3deg);border-color:rgba(127,224,255,.62);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.58),0 1px 0 #0052b4,0 2px 0 #003f8c,0 3px 0 #003f8c,0 4px 0 #002b6b,0 5px 0 #002b6b,0 6px 0 #001d4a,0 32px 48px rgba(0,0,0,.58),0 0 48px rgba(0,168,243,.36)}
.albayt-co3d-photo-card[data-pos="left"]{transform:rotateY(11deg) rotateX(4deg)}
.albayt-co3d-photo-card:hover{transform:translateY(-14px) translateZ(38px) rotateY(0) rotateX(0);border-color:rgba(56,198,255,.95);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.7),0 1px 0 #0052b4,0 2px 0 #003f8c,0 3px 0 #003f8c,0 4px 0 #002b6b,0 5px 0 #002b6b,0 6px 0 #001d4a,0 38px 54px rgba(0,0,0,.62),0 0 56px rgba(0,168,243,.56)}
.albayt-co3d-photo-card:active{transform:translateY(-6px) scale(.99)}
.albayt-co3d-photo-card:focus-visible,.albayt-co3d-btn:focus-visible,.albayt-co3d-close:focus-visible,.albayt-co3d-nav-btn:focus-visible,.albayt-co3d-flip:focus-visible{outline:3px solid var(--sky-light);outline-offset:4px}
.albayt-co3d-img-box{position:relative;width:100%;aspect-ratio:16/10;border-radius:16px;overflow:hidden;background:#001233;border:1px solid rgba(127,224,255,.28)}
.albayt-co3d-img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.22,1,.36,1)}
.albayt-co3d-photo-card:hover .albayt-co3d-img{transform:scale(1.04)}
.albayt-co3d-fallback{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.45rem;width:100%;height:100%;padding:1rem;text-align:center;color:var(--ice);background:#00163a;font-size:.85rem}
.albayt-co3d-photo-meta{display:flex;align-items:center;justify-content:space-between;gap:.75rem;padding:.85rem .5rem .35rem}
.albayt-co3d-photo-text{display:flex;flex-direction:column;gap:.2rem;min-width:0}
.albayt-co3d-photo-text strong{font-family:var(--font-display),sans-serif;font-weight:800;font-size:1.02rem;line-height:1.35;color:#ffffff}
.albayt-co3d-photo-text small{font-size:.8rem;color:var(--ice);line-height:1.5}
.albayt-co3d-zoom-pill{flex:none;width:38px;height:38px;border-radius:12px;display:grid;place-items:center;color:#ffffff;background:linear-gradient(180deg,#38c6ff,#0052b4);box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 3px 0 #002b6b}

/* ---------- منصة المحتوى ---------- */
.albayt-co3d-deck{position:relative;border-radius:32px;padding:clamp(1.6rem,3.8vw,3rem);
  background:linear-gradient(160deg,rgba(16,66,150,.86) 0%,rgba(7,40,99,.92) 55%,rgba(4,27,71,.97) 100%);border:1px solid rgba(127,224,255,.34);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.42),inset 0 -10px 24px rgba(0,0,0,.24),0 1px 0 #0052b4,0 2px 0 #003f8c,0 3px 0 #003f8c,0 4px 0 #002b6b,0 5px 0 #002b6b,0 6px 0 #001d4a,0 7px 0 #001d4a,0 34px 54px rgba(0,0,0,.52),0 0 54px rgba(0,168,243,.2)}
.albayt-co3d-bismillah-wrap{display:flex;justify-content:center;margin-bottom:.6rem}
.albayt-co3d-bismillah{display:inline-flex;align-items:center;gap:.6rem;padding:.55rem 1.5rem;border-radius:18px;font-family:var(--font-display),sans-serif;font-weight:800;font-size:clamp(1.1rem,2vw,1.38rem);color:#ffffff;
  background:linear-gradient(180deg,#2f8dff,#0052b4);border:1px solid rgba(127,224,255,.55);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 3px 0 #003f8c,0 5px 0 #002b6b,0 14px 20px rgba(0,0,0,.38),0 0 26px rgba(0,168,243,.42)}
.albayt-co3d-story-hint{margin:.4rem 0 1.6rem;text-align:center;color:var(--ice);font-size:.98rem}

/* ---------- بطاقات القصة (قلب 3D) ---------- */
.albayt-co3d-story{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(1.1rem,2.4vw,1.7rem);perspective:1800px}
.albayt-co3d-flip{--rx:0deg;--ry:0deg;position:relative;display:block;width:100%;height:clamp(300px,30vw,340px);padding:0;border:0;background:transparent;cursor:pointer;color:#ffffff;text-align:right;font:inherit;border-radius:26px}
.albayt-co3d-inner{position:absolute;inset:0;display:block;transform-style:preserve-3d;transform:rotateX(var(--rx)) rotateY(calc(var(--ry) + var(--f,0)*180deg));
  transition:transform .7s cubic-bezier(.22,1,.36,1)}
.albayt-co3d-flip[aria-pressed="true"]{--f:1}
.albayt-co3d-flip:hover .albayt-co3d-inner{transition-duration:.25s}
.albayt-co3d-face{position:absolute;inset:0;display:flex;flex-direction:column;border-radius:26px;overflow:hidden;
  -webkit-backface-visibility:hidden;backface-visibility:hidden;border:1px solid rgba(127,224,255,.4);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 1px 0 #0052b4,0 2px 0 #003f8c,0 3px 0 #003f8c,0 4px 0 #002b6b,0 5px 0 #002b6b,0 6px 0 #001d4a,0 22px 30px rgba(0,0,0,.45)}
.albayt-co3d-face::after{content:"";position:absolute;inset:2px 2px 55% 2px;border-radius:24px 24px 50% 50%;background:linear-gradient(180deg,rgba(255,255,255,.13),rgba(255,255,255,0));pointer-events:none}
.albayt-co3d-front{padding:1.5rem 1.4rem 1.2rem;gap:.9rem;background:linear-gradient(155deg,#1654ba 0%,#082b6e 54%,#041b47 100%);transition:box-shadow .3s}
.albayt-co3d-flip:hover .albayt-co3d-front{box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 1px 0 #0052b4,0 2px 0 #003f8c,0 3px 0 #003f8c,0 4px 0 #002b6b,0 5px 0 #002b6b,0 6px 0 #001d4a,0 30px 40px rgba(0,0,0,.5),0 0 40px rgba(0,168,243,.55)}
.albayt-co3d-back{padding:1.4rem 1.4rem 1.2rem;gap:.7rem;transform:rotateY(180deg);background:linear-gradient(155deg,#0a3a8c 0%,#062356 60%,#031538 100%);border-color:rgba(56,198,255,.7)}
.albayt-co3d-num{position:absolute;top:1rem;left:1.2rem;font:800 2.6rem/1 var(--font-display),sans-serif;color:rgba(127,224,255,.2);text-shadow:0 2px 0 rgba(0,0,0,.2)}
.albayt-co3d-story-ico{width:72px;height:72px;border-radius:22px;display:grid;place-items:center;color:#ffffff;background:linear-gradient(180deg,#38c6ff,#0052b4);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.65),0 1px 0 #002b6b,0 2px 0 #002b6b,0 3px 0 #002b6b,0 4px 0 #002b6b,0 5px 0 #002b6b,0 14px 18px rgba(0,0,0,.4)}
.albayt-co3d-face-title{display:block;font-family:var(--font-display),sans-serif;font-weight:800;font-size:1.28rem;line-height:1.4;color:#ffffff;text-shadow:0 2px 0 rgba(0,29,74,.75)}
.albayt-co3d-face-teaser{display:block;color:var(--ice);font-size:.98rem;line-height:1.7}
.albayt-co3d-more{margin-top:auto;align-self:flex-start;display:inline-flex;align-items:center;gap:.4rem;padding:.45rem .95rem;border-radius:12px;font:800 .88rem/1 var(--font-display),var(--font-body),sans-serif;color:#ffffff;
  background:linear-gradient(180deg,#2f8dff,#0a4cc4);box-shadow:inset 0 2px 0 rgba(255,255,255,.5),0 1px 0 #083a96,0 2px 0 #083a96,0 3px 0 #083a96,0 4px 0 #052a6b,0 8px 10px rgba(0,0,0,.38)}
.albayt-co3d-back .albayt-co3d-face-title{font-size:1.12rem;color:#7fe0ff}
.albayt-co3d-back-text{display:block;flex:1;overflow-y:auto;color:#e6f4ff;font-size:1rem;line-height:1.95;text-wrap:pretty;scrollbar-width:thin}
.albayt-co3d-back-text::-webkit-scrollbar{width:6px}
.albayt-co3d-back-text::-webkit-scrollbar-thumb{background:rgba(127,224,255,.4);border-radius:6px}

/* شريط التحية الفاصل 3D */
.albayt-co3d-divider{position:relative;display:flex;align-items:center;justify-content:center;gap:1rem;margin:clamp(1.85rem,3.5vw,2.6rem) auto;max-width:58rem}
.albayt-co3d-divider::before,.albayt-co3d-divider::after{content:"";flex:1;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,rgba(56,198,255,.65),transparent)}
.albayt-co3d-greeting{flex:none;padding:.55rem 1.35rem;border-radius:999px;font-family:var(--font-display),sans-serif;font-weight:800;font-size:clamp(.98rem,1.7vw,1.2rem);color:#eff8ff;text-align:center;
  background:linear-gradient(180deg,rgba(56,198,255,.28),rgba(0,82,180,.45));border:1px solid rgba(127,224,255,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 3px 0 #002b6b,0 12px 18px rgba(0,0,0,.35)}

/* بطاقات القدرات 3D */
.albayt-co3d-caps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:1rem;margin-top:clamp(1rem,2vw,1.5rem)}
.albayt-co3d-cap{display:flex;flex-direction:column;gap:.6rem;padding:1.15rem 1rem;border-radius:20px;background:linear-gradient(155deg,rgba(255,255,255,.14),rgba(255,255,255,.03));border:1px solid rgba(127,224,255,.24);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.32),0 4px 0 #002052,0 14px 20px rgba(0,0,0,.32);transition:transform .25s cubic-bezier(.22,1,.36,1),border-color .25s ease}
.albayt-co3d-cap:hover{transform:translateY(-5px);border-color:rgba(56,198,255,.72)}
.albayt-co3d-cap-ico{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;color:#ffffff;background:linear-gradient(180deg,#38c6ff,#0052b4);box-shadow:inset 0 2px 0 rgba(255,255,255,.6),0 3px 0 #002b6b}
.albayt-co3d-cap h3{margin:0;font-family:var(--font-display),sans-serif;font-weight:800;font-size:1.02rem;line-height:1.35;color:#ffffff}
.albayt-co3d-cap p{margin:0;font-size:.88rem;line-height:1.7;color:var(--ice)}

/* شريط المناطق والاستفسار */
.albayt-co3d-footer-bar{margin-top:clamp(1.75rem,3.5vw,2.5rem);padding:1.25rem 1.4rem;border-radius:24px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1.25rem;
  background:rgba(0,18,51,.62);border:1px solid rgba(56,198,255,.28);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 4px 0 #001438}
.albayt-co3d-regions-col{display:grid;gap:.65rem}
.albayt-co3d-regions-note{margin:0;font-family:var(--font-display),sans-serif;font-weight:800;font-size:1.12rem;color:#ffffff}
.albayt-co3d-regions{display:flex;flex-wrap:wrap;gap:.5rem}
.albayt-co3d-region-pill{display:inline-flex;align-items:center;gap:.35rem;padding:.3rem .78rem;border-radius:999px;font-size:.86rem;font-weight:700;color:#eff8ff;background:rgba(0,168,243,.2);border:1px solid rgba(127,224,255,.35)}
.albayt-co3d-region-pill svg{color:#38c6ff}
.albayt-co3d-actions{display:flex;flex-wrap:wrap;gap:.85rem;align-items:center}
.albayt-co3d-btn{--face-top:#4cf08c;--face-bot:#1fb457;--edge:var(--wa-dark);--edge-deep:var(--wa-deep);position:relative;display:inline-flex;align-items:center;justify-content:center;gap:.6rem;padding:.88rem 1.55rem;border-radius:17px;text-decoration:none;cursor:pointer;
  font:800 1.04rem/1.2 var(--font-display),var(--font-body),sans-serif;color:#ffffff;background:linear-gradient(180deg,var(--face-top),var(--face-bot));text-shadow:0 2px 0 rgba(0,0,0,.25);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.58),inset 0 -3px 6px rgba(0,0,0,.18),0 1px 0 var(--edge),0 2px 0 var(--edge),0 3px 0 var(--edge),0 4px 0 var(--edge-deep),0 5px 0 var(--edge-deep),0 14px 20px rgba(0,0,0,.4);
  transition:transform .2s cubic-bezier(.22,1,.36,1),box-shadow .2s ease,filter .2s}
.albayt-co3d-btn::after{content:"";position:absolute;inset:2px 2px 52% 2px;border-radius:15px 15px 40% 40%;background:linear-gradient(180deg,rgba(255,255,255,.36),rgba(255,255,255,0));pointer-events:none}
.albayt-co3d-btn:hover{transform:translateY(-3px);filter:brightness(1.06)}
.albayt-co3d-btn:active{transform:translateY(4px)}
.albayt-co3d-btn-call{--face-top:#38c6ff;--face-bot:#0052b4;--edge:#003f8c;--edge-deep:#002b6b}

/* ---------- نافذة معاينة الصورة 3D ---------- */
.albayt-co3d-overlay{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:clamp(1rem,3vw,2rem);direction:rtl;background:rgba(0,14,42,.88);
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);perspective:1600px}
.albayt-co3d-modal{position:relative;width:100%;max-width:900px;border-radius:28px;padding:12px;background:linear-gradient(150deg,#38c6ff 0%,#0052b4 45%,#002b6b 100%);
  box-shadow:inset 0 2px 0 rgba(255,255,255,.55),0 2px 0 #003f8c,0 4px 0 #002b6b,0 6px 0 #001d4a,0 40px 70px rgba(0,0,0,.7),0 0 70px rgba(0,168,243,.4);animation:albaytCoModalPop .4s cubic-bezier(.22,1,.36,1)}
@keyframes albaytCoModalPop{from{opacity:0;transform:translateY(24px) rotateX(8deg) scale(.96)}to{opacity:1;transform:none}}
.albayt-co3d-modal-inner{border-radius:18px;overflow:hidden;background:#00163a;border:1px solid rgba(127,224,255,.3)}
.albayt-co3d-modal-top{display:flex;align-items:center;justify-content:space-between;gap:1rem;padding:.95rem 1.25rem;background:linear-gradient(180deg,#06255f 0%,#001d4a 100%);border-bottom:1px solid rgba(56,198,255,.22)}
.albayt-co3d-modal-top h3{margin:0;font-family:var(--font-display),sans-serif;font-weight:800;font-size:clamp(1.05rem,2vw,1.35rem);color:#ffffff}
.albayt-co3d-close{flex:none;width:40px;height:40px;border-radius:12px;border:1px solid rgba(127,224,255,.42);display:grid;place-items:center;cursor:pointer;color:#ffffff;background:linear-gradient(180deg,#0a4cc4,#002b6b);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 3px 0 #00163a}
.albayt-co3d-modal-stage{position:relative;width:100%;aspect-ratio:16/10;max-height:64vh;background:#000c24}
.albayt-co3d-modal-img{width:100%;height:100%;object-fit:contain}
.albayt-co3d-modal-bottom{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:1rem;padding:.95rem 1.25rem;background:linear-gradient(180deg,#001d4a 0%,#001233 100%);border-top:1px solid rgba(56,198,255,.22)}
.albayt-co3d-modal-bottom p{margin:0;color:var(--ice);font-size:.94rem}
.albayt-co3d-modal-nav{display:flex;align-items:center;gap:.6rem}
.albayt-co3d-nav-btn{display:inline-flex;align-items:center;gap:.35rem;padding:.6rem .95rem;border-radius:12px;border:1px solid rgba(127,224,255,.38);cursor:pointer;color:#ffffff;font:700 .9rem/1 var(--font-body),sans-serif;
  background:linear-gradient(180deg,#1b5ec9,#003f8c);box-shadow:inset 0 1px 0 rgba(255,255,255,.4),0 3px 0 #002052}

/* ---------- الاستجابة ---------- */
@media (max-width:1024px){
  .albayt-co3d-caps{grid-template-columns:repeat(2,minmax(0,1fr))}
  .albayt-co3d-story{grid-template-columns:repeat(2,minmax(0,1fr))}
  .albayt-co3d-flip{height:320px}
}
@media (max-width:860px){
  .albayt-co3d-gallery{grid-template-columns:1fr;max-width:540px;margin-inline:auto;transform:none}
  .albayt-co3d-photo-card[data-pos="right"],.albayt-co3d-photo-card[data-pos="center"],.albayt-co3d-photo-card[data-pos="left"]{transform:none}
  .albayt-co3d-photo-card:hover{transform:translateY(-6px)}
}
@media (max-width:640px){
  .albayt-co3d-caps,.albayt-co3d-story{grid-template-columns:1fr}
  .albayt-co3d-flip{height:auto;min-height:300px}
  .albayt-co3d-divider::before,.albayt-co3d-divider::after{display:none}
  .albayt-co3d-footer-bar{justify-content:center;text-align:center}
  .albayt-co3d-regions{justify-content:center}
  .albayt-co3d-actions{width:100%;flex-direction:column;align-items:stretch}
  .albayt-co3d-modal{border-radius:20px;padding:8px}
  .albayt-co3d-modal-inner{border-radius:14px}
}
@media (prefers-reduced-motion:reduce){
  .albayt-co3d *{animation:none!important;transition:none!important}
  .albayt-co3d-gallery,.albayt-co3d-photo-card{transform:none!important}
}
`;

export default function CompanySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});
  const galleryRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const rafRef = useRef(0);

  const activePhoto = selectedIndex !== null ? GALLERY[selectedIndex] : null;

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % GALLERY.length));
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev === null ? 0 : (prev - 1 + GALLERY.length) % GALLERY.length));
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedIndex]);

  const onGalleryMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || rafRef.current) return;
    const { clientX, clientY } = e;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = galleryRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", String(((clientX - r.left) / r.width - 0.5) * 2));
      el.style.setProperty("--my", String(((clientY - r.top) / r.height - 0.5) * 2));
    });
  };

  const onGalleryLeave = () => {
    galleryRef.current?.style.setProperty("--mx", "0");
    galleryRef.current?.style.setProperty("--my", "0");
  };

  // ميل البطاقة مع حركة الماوس (القلب يتم بالضغط أو Enter)
  const onCardMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--ry", `${(x * 14).toFixed(1)}deg`);
    el.style.setProperty("--rx", `${(-y * 12).toFixed(1)}deg`);
  };

  const onCardLeave = (e: PointerEvent<HTMLButtonElement>) => {
    e.currentTarget.style.setProperty("--ry", "0deg");
    e.currentTarget.style.setProperty("--rx", "0deg");
  };

  const goNext = () => setSelectedIndex((prev) => (prev === null ? 0 : (prev + 1) % GALLERY.length));
  const goPrev = () => setSelectedIndex((prev) => (prev === null ? 0 : (prev - 1 + GALLERY.length) % GALLERY.length));

  return (
    <section
      id="company"
      className={`albayt-co3d ${display.variable} ${body.variable}`}
      dir="rtl"
      lang="ar"
      aria-labelledby="company-3d-heading"
    >
      <style dangerouslySetInnerHTML={{ __html: COMPANY_STYLES }} />
      <div className="albayt-co3d-floor" aria-hidden="true" />

      <div className="albayt-co3d-wrap">
        {/* العنوان العلوي */}
        <header className="albayt-co3d-head">
          <span className="albayt-co3d-badge">
            <Buildings size={18} weight="duotone" aria-hidden="true" />
            <span>الشريك الموثوق لسلامة المنازل والمباني</span>
          </span>
          <h2 id="company-3d-heading" className="albayt-co3d-h2">
            عن الشركة
          </h2>
          <div className="albayt-co3d-bar" aria-hidden="true" />
        </header>

        {/* معرض الصور الثلاثي الأبعاد (aa.png · bb.png · cc.png) */}
        <div className="albayt-co3d-gallery-stage" onPointerMove={onGalleryMove} onPointerLeave={onGalleryLeave}>
          <div ref={galleryRef} className="albayt-co3d-gallery">
            {GALLERY.map((item, index) => {
              const hasError = Boolean(failed[item.file]);
              return (
                <button
                  key={item.id}
                  type="button"
                  data-pos={item.position}
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`عرض صورة ${item.title}`}
                  className="albayt-co3d-photo-card"
                >
                  <div className="albayt-co3d-img-box">
                    {hasError ? (
                      <div className="albayt-co3d-fallback">
                        <ImageSquare size={34} weight="duotone" aria-hidden="true" />
                        <span>تعذّر تحميل {item.file}</span>
                      </div>
                    ) : (
                      <Image
                        src={imgSrc(item.file)}
                        alt={item.alt}
                        title={`${item.title} | لغة البيت`}
                        width={640}
                        height={400}
                        className="albayt-co3d-img"
                        onError={() => setFailed((prev) => ({ ...prev, [item.file]: true }))}
                      />
                    )}
                  </div>

                  <div className="albayt-co3d-photo-meta">
                    <div className="albayt-co3d-photo-text">
                      <strong>{item.title}</strong>
                      <small>{item.subtitle}</small>
                    </div>
                    <span className="albayt-co3d-zoom-pill" aria-hidden="true">
                      <MagnifyingGlassPlus size={18} weight="bold" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* منصة المحتوى: بطاقات قصة الشركة */}
        <div className="albayt-co3d-deck">
          <div className="albayt-co3d-bismillah-wrap">
            <span className="albayt-co3d-bismillah">
              <Drop size={20} weight="duotone" aria-hidden="true" />
              <span>بسم الله الرحمن الرحيم</span>
            </span>
          </div>
          <p className="albayt-co3d-story-hint">اضغط على أي بطاقة لقراءة التفاصيل، واضغط مرة أخرى للعودة.</p>

          <div className="albayt-co3d-story">
            {STORY.map((card, i) => {
              const StoryIcon = card.Icon;
              const isFlipped = Boolean(flipped[i]);
              return (
                <button
                  key={card.title}
                  type="button"
                  className="albayt-co3d-flip"
                  aria-pressed={isFlipped}
                  aria-label={`${card.title} - اضغط ${isFlipped ? "للعودة" : "لقراءة التفاصيل"}`}
                  title={card.title}
                  onClick={() => setFlipped((prev) => ({ ...prev, [i]: !prev[i] }))}
                  onPointerMove={onCardMove}
                  onPointerLeave={onCardLeave}
                >
                  <span className="albayt-co3d-inner">
                    <span className="albayt-co3d-face albayt-co3d-front">
                      <span className="albayt-co3d-num" aria-hidden="true">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="albayt-co3d-story-ico" aria-hidden="true">
                        <StoryIcon size={36} weight="duotone" />
                      </span>
                      <span className="albayt-co3d-face-title">{card.title}</span>
                      <span className="albayt-co3d-face-teaser">{card.teaser}</span>
                      <span className="albayt-co3d-more" aria-hidden="true">
                        اقرأ التفاصيل
                        <CaretLeft size={14} weight="bold" />
                      </span>
                    </span>

                    <span className="albayt-co3d-face albayt-co3d-back">
                      <span className="albayt-co3d-face-title">{card.title}</span>
                      <span className="albayt-co3d-back-text">{card.text}</span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* شريط التحية الفاصل */}
          <div className="albayt-co3d-divider">
            <span className="albayt-co3d-greeting">تحية طيبة من الشركة إلى كل عملائنا الكرام</span>
          </div>

          {/* بطاقات المزايا التشغيلية */}
          <div className="albayt-co3d-caps">
            {CAPABILITIES.map((cap) => {
              const CapIcon = cap.Icon;
              return (
                <article key={cap.title} className="albayt-co3d-cap">
                  <span className="albayt-co3d-cap-ico" aria-hidden="true">
                    <CapIcon size={22} weight="duotone" />
                  </span>
                  <h3>{cap.title}</h3>
                  <p>{cap.text}</p>
                </article>
              );
            })}
          </div>

          {/* شريط المناطق والاستفسار */}
          <div className="albayt-co3d-footer-bar">
            <div className="albayt-co3d-regions-col">
              <p className="albayt-co3d-regions-note">في حالة وجود أي استفسار فنحن نتشرف بخدمتكم</p>
              <div className="albayt-co3d-regions">
                {REGIONS.map((region) => (
                  <span key={region} className="albayt-co3d-region-pill">
                    <MapPin size={15} weight="duotone" aria-hidden="true" />
                    <span>{region}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="albayt-co3d-actions">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                title="تواصل واتساب الآن - لغة البيت"
                className="albayt-co3d-btn"
              >
                <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                <span>تواصل واتساب الآن</span>
              </a>
              <a
                href={`tel:${PHONE_E164}`}
                title={`اتصال مباشر على ${PHONE_DISPLAY}`}
                className="albayt-co3d-btn albayt-co3d-btn-call"
              >
                <PhoneCall size={20} weight="duotone" aria-hidden="true" />
                <span dir="ltr">{PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* نافذة تكبير الصور ثلاثية الأبعاد */}
      {activePhoto && selectedIndex !== null && (
        <div
          className="albayt-co3d-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="company-photo-modal-title"
          onClick={() => setSelectedIndex(null)}
        >
          <div className="albayt-co3d-modal" onClick={(event) => event.stopPropagation()}>
            <div className="albayt-co3d-modal-inner">
              <div className="albayt-co3d-modal-top">
                <h3 id="company-photo-modal-title">{activePhoto.title}</h3>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="إغلاق نافذة الصورة"
                  className="albayt-co3d-close"
                >
                  <X size={20} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <div className="albayt-co3d-modal-stage">
                {failed[activePhoto.file] ? (
                  <div className="albayt-co3d-fallback">
                    <ImageSquare size={44} weight="duotone" aria-hidden="true" />
                    <span>تعذّر تحميل {imgSrc(activePhoto.file)}</span>
                  </div>
                ) : (
                  <Image
                    src={imgSrc(activePhoto.file)}
                    alt={activePhoto.alt}
                    title={`${activePhoto.title} | لغة البيت`}
                    width={1200}
                    height={750}
                    className="albayt-co3d-modal-img"
                  />
                )}
              </div>

              <div className="albayt-co3d-modal-bottom">
                <p>{activePhoto.subtitle}</p>
                <div className="albayt-co3d-modal-nav">
                  <button type="button" onClick={goPrev} className="albayt-co3d-nav-btn" aria-label="الصورة السابقة">
                    <CaretRight size={16} weight="bold" aria-hidden="true" />
                    <span>السابق</span>
                  </button>
                  <button type="button" onClick={goNext} className="albayt-co3d-nav-btn" aria-label="الصورة التالية">
                    <span>التالي</span>
                    <CaretLeft size={16} weight="bold" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}