"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactElement,
} from "react";
import Link from "next/link";
import Image from "next/image";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import {
  ArrowLeft,
  Bug,
  Buildings,
  CaretDown,
  CaretLeft,
  CaretRight,
  CheckCircle,
  Compass,
  Cpu,
  Drop,
  Eye,
  Flame,
  Gauge,
  Handshake,
  House,
  ImageSquare,
  MagnifyingGlassPlus,
  MapPin,
  PhoneCall,
  SealCheck,
  ShieldCheck,
  Shower,
  Sparkle,
  Target,
  Tree,
  Truck,
  UsersThree,
  Waves,
  WhatsappLogo,
  Wrench,
  X,
} from "@phosphor-icons/react";
import {
  ABOUT_CONTACT,
  ABOUT_FAQS,
  ABOUT_GALLERY,
  ABOUT_HERO_METRICS,
  ABOUT_JUMP_LINKS,
  ABOUT_SERVICES,
  COMPARISON_ROWS,
  METHODOLOGY_STEPS,
  REGION_ZONES,
  SECTORS_SERVED,
  SERVICE_CATEGORIES,
  TAGLINE_REVEAL_TEXT,
  TEAM_DELEGATES,
  TECHNOLOGIES,
  VISION_MISSION_VALUES,
  buildAboutWhatsAppUrl,
  type ServiceCategoryId,
  type ServiceIconKey,
} from "@/data/aboutData";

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

function renderServiceIcon(key: ServiceIconKey, size = 24): ReactElement {
  switch (key) {
    case "waves":
      return <Waves size={size} weight="duotone" aria-hidden="true" />;
    case "drop":
      return <Drop size={size} weight="duotone" aria-hidden="true" />;
    case "flame":
      return <Flame size={size} weight="duotone" aria-hidden="true" />;
    case "wrench":
      return <Wrench size={size} weight="duotone" aria-hidden="true" />;
    case "shield":
      return <ShieldCheck size={size} weight="duotone" aria-hidden="true" />;
    case "bug":
      return <Bug size={size} weight="duotone" aria-hidden="true" />;
    case "sparkle":
      return <Sparkle size={size} weight="duotone" aria-hidden="true" />;
    case "shower":
      return <Shower size={size} weight="duotone" aria-hidden="true" />;
    case "truck":
      return <Truck size={size} weight="duotone" aria-hidden="true" />;
    case "tree":
      return <Tree size={size} weight="duotone" aria-hidden="true" />;
    case "house":
      return <House size={size} weight="duotone" aria-hidden="true" />;
  }
}

const ABOUT_PAGE_CSS = `
.abp {
  --navy-950: #001233;
  --navy-900: #001d4a;
  --navy-700: #002b6b;
  --royal: #0052b4;
  --sky: #00a8f3;
  --sky-light: #38c6ff;
  --ice: #d6ecff;
  --wa: #25d366;
  --wa-dark: #128c4a;
  --wa-deep: #0b5d33;

  position: relative;
  overflow-x: clip;
  direction: rtl;
  color: #ffffff;
  font-family: var(--font-body), system-ui, sans-serif;
  background: linear-gradient(180deg, #002b6b 0%, #001d4a 35%, #001233 70%, #001d4a 100%);
}

.abp *,
.abp *::before,
.abp *::after {
  box-sizing: border-box;
}

.abp a:focus-visible,
.abp button:focus-visible {
  outline: 3px solid var(--sky-light);
  outline-offset: 4px;
}

.abp-container {
  position: relative;
  width: 100%;
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: clamp(1rem, 4.5vw, 3rem);
}

.abp-section {
  position: relative;
  padding-block: clamp(3.5rem, 6.5vw, 5.5rem);
  border-top: 1px solid rgba(56, 198, 255, 0.14);
}

.abp-section-head {
  text-align: center;
  max-width: 680px;
  margin: 0 auto clamp(2rem, 4vw, 3.25rem);
}

.abp-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--ice);
  border: 1px solid rgba(56, 198, 255, 0.34);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 8px 18px rgba(0, 0, 0, 0.25);
}

.abp-pill i {
  width: 0.52rem;
  height: 0.52rem;
  border-radius: 50%;
  background: var(--wa);
  box-shadow: 0 0 0 4px rgba(37, 211, 102, 0.25);
}

.abp-h2 {
  margin: 0.85rem 0 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(2.15rem, 4.6vw, 3.5rem);
  line-height: 1.15;
  color: #eff8ff;
  text-wrap: balance;
  text-shadow:
    0 1px 0 #7fcfff,
    0 2px 0 #38c6ff,
    0 3px 0 #00a8f3,
    0 4px 0 #0052b4,
    0 5px 0 #002b6b,
    0 14px 20px rgba(0, 0, 0, 0.45);
}

.abp-bar {
  width: 88px;
  height: 8px;
  margin: 0.9rem auto 1.15rem;
  border-radius: 8px;
  background: linear-gradient(90deg, #38c6ff, #0052b4);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.6),
    0 2px 0 #003f8c,
    0 3px 0 #002b6b,
    0 10px 14px rgba(0, 0, 0, 0.4);
}

.abp-lead {
  margin: 0;
  color: var(--ice);
  font-size: clamp(1rem, 1.4vw, 1.12rem);
  line-height: 1.9;
  text-wrap: pretty;
}

/* ---------- 3D Tactile Buttons ---------- */
.abp-btn {
  --face-top: #4cf08c;
  --face-bot: #1fb457;
  --edge: var(--wa-dark);
  --edge-deep: var(--wa-deep);
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  padding: 0.9rem 1.6rem;
  border-radius: 18px;
  border: 0;
  text-decoration: none;
  cursor: pointer;
  color: #ffffff;
  font: 800 1.05rem/1.2 var(--font-display), var(--font-body), sans-serif;
  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.25);
  background: linear-gradient(180deg, var(--face-top), var(--face-bot));
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.6),
    inset 0 -3px 6px rgba(0, 0, 0, 0.18),
    0 1px 0 var(--edge),
    0 2px 0 var(--edge),
    0 3px 0 var(--edge),
    0 4px 0 var(--edge-deep),
    0 5px 0 var(--edge-deep),
    0 16px 22px rgba(0, 0, 0, 0.42);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), filter 0.2s ease, box-shadow 0.2s ease;
}

.abp-btn::after {
  content: "";
  position: absolute;
  inset: 2px 2px 52% 2px;
  border-radius: 16px 16px 40% 40%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.38), rgba(255, 255, 255, 0));
  pointer-events: none;
}

.abp-btn:hover {
  transform: translateY(-3px);
  filter: brightness(1.06);
}

.abp-btn:active {
  transform: translateY(4px);
}

.abp-btn-blue {
  --face-top: #38c6ff;
  --face-bot: #0052b4;
  --edge: #003f8c;
  --edge-deep: #002b6b;
}

.abp-num {
  direction: ltr;
  unicode-bidi: isolate;
}

/* ---------- 1. Hero Section ---------- */
.abp-hero {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: 7.75rem 0 4rem;
  background:
    radial-gradient(52% 45% at 24% 40%, rgba(0, 168, 243, 0.3), transparent 70%),
    radial-gradient(45% 45% at 88% 85%, rgba(0, 82, 180, 0.45), transparent 70%),
    linear-gradient(160deg, #002b6b 0%, #001d4a 58%, #001233 100%);
}

.abp-hero-floor {
  position: absolute;
  inset: auto -20% -14% -20%;
  height: 55%;
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(rgba(0, 168, 243, 0.26) 1px, transparent 1px) 0 0 / 64px 64px,
    linear-gradient(90deg, rgba(0, 168, 243, 0.26) 1px, transparent 1px) 0 0 / 64px 64px;
  transform: perspective(900px) rotateX(68deg);
  transform-origin: 50% 100%;
  -webkit-mask-image: linear-gradient(to top, #000 12%, transparent 88%);
  mask-image: linear-gradient(to top, #000 12%, transparent 88%);
}

.abp-breadcrumb {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-bottom: 1.5rem;
  padding: 0.45rem 0.95rem;
  border-radius: 14px;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--ice);
  background: rgba(0, 18, 51, 0.55);
  border: 1px solid rgba(56, 198, 255, 0.28);
}

.abp-breadcrumb a {
  color: #ffffff;
  text-decoration: none;
  transition: color 0.2s ease;
}

.abp-breadcrumb a:hover {
  color: var(--sky-light);
}

.abp-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: clamp(2rem, 4.5vw, 4rem);
  align-items: center;
}

.abp-h1 {
  margin: 1rem 0 0.75rem;
  max-width: 680px;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(2.5rem, 5vw, 4.1rem);
  line-height: 1.15;
  color: #eff8ff;
  text-wrap: balance;
  text-shadow:
    0 1px 0 #7fcfff,
    0 2px 0 #38c6ff,
    0 3px 0 #00a8f3,
    0 4px 0 #0077d4,
    0 5px 0 #0052b4,
    0 6px 0 #002b6b,
    0 16px 24px rgba(0, 0, 0, 0.5);
}

.abp-hero-sub {
  max-width: 680px;
  margin: 0 0 1.85rem;
  color: var(--ice);
  font-size: clamp(1.02rem, 1.45vw, 1.14rem);
  line-height: 1.95;
  text-wrap: pretty;
}

.abp-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.95rem;
  margin-bottom: 1.75rem;
}

.abp-proof-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem 1.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.abp-proof-strip li {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.92rem;
  font-weight: 700;
  color: #eff8ff;
}

.abp-proof-strip svg {
  color: var(--sky-light);
}

/* 3D Brand Pedestal Card in Hero */
.abp-hero-stage {
  perspective: 1500px;
}

.abp-hero-card {
  position: relative;
  border-radius: 32px;
  padding: 1.75rem;
  transform-style: preserve-3d;
  will-change: transform;
  transform: rotateY(calc(var(--tx, 0) * 12deg)) rotateX(calc(var(--ty, 0) * -9deg));
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  background: linear-gradient(155deg, #1654ba 0%, #082b6e 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.4);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.48),
    0 1px 0 #0052b4,
    0 2px 0 #003f8c,
    0 3px 0 #003f8c,
    0 4px 0 #002b6b,
    0 5px 0 #002b6b,
    0 6px 0 #001d4a,
    0 7px 0 #001d4a,
    0 34px 54px rgba(0, 0, 0, 0.55),
    0 0 56px rgba(0, 168, 243, 0.3);
}

.abp-hero-logo-plate {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.9rem;
  padding: 1.5rem 1rem;
  border-radius: 22px;
  margin-bottom: 1.25rem;
  background: radial-gradient(75% 65% at 50% 45%, rgba(127, 224, 255, 0.36), rgba(0, 29, 74, 0.55));
  border: 1px solid rgba(127, 224, 255, 0.3);
  transform: translateZ(34px);
}

.abp-hero-logo-img {
  height: 92px;
  width: auto;
  object-fit: contain;
  filter: drop-shadow(0 14px 16px rgba(0, 0, 0, 0.48)) drop-shadow(0 0 20px rgba(0, 168, 243, 0.5));
}

.abp-hero-logo-caption {
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.1rem;
  color: #eff8ff;
  text-align: center;
}

.abp-metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
  transform: translateZ(20px);
}

.abp-metric-box {
  padding: 0.95rem 0.9rem;
  border-radius: 18px;
  background: rgba(0, 18, 51, 0.62);
  border: 1px solid rgba(56, 198, 255, 0.28);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 3px 0 #001438;
}

.abp-metric-val {
  display: block;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.9rem;
  line-height: 1.1;
  color: #7fe0ff;
}

.abp-metric-label {
  display: block;
  margin-top: 0.2rem;
  font-weight: 700;
  font-size: 0.92rem;
  color: #ffffff;
}

.abp-metric-note {
  display: block;
  margin-top: 0.2rem;
  font-size: 0.78rem;
  line-height: 1.5;
  color: var(--ice);
}

/* ---------- 2. Quick Jump Navigation Strip ---------- */
.abp-jump-wrap {
  margin-top: 2.75rem;
  padding: 0.75rem;
  border-radius: 22px;
  background: rgba(0, 18, 51, 0.65);
  border: 1px solid rgba(56, 198, 255, 0.25);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 14px 28px rgba(0, 0, 0, 0.35);
}

.abp-jump-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.abp-jump-link {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 0.95rem;
  border-radius: 13px;
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--ice);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(127, 224, 255, 0.18);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease, color 0.2s ease;
}

.abp-jump-link:hover {
  color: #ffffff;
  transform: translateY(-2px);
  background: linear-gradient(180deg, #2f8dff, #0052b4);
  border-color: rgba(127, 224, 255, 0.6);
}

/* ---------- 3. Story + Vision / Mission / Values ---------- */
.abp-story-deck {
  border-radius: 30px;
  padding: clamp(1.5rem, 3.6vw, 2.75rem);
  background: linear-gradient(160deg, rgba(16, 66, 150, 0.84) 0%, rgba(7, 40, 99, 0.92) 55%, rgba(4, 27, 71, 0.96) 100%);
  border: 1px solid rgba(127, 224, 255, 0.34);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.42),
    0 1px 0 #0052b4,
    0 2px 0 #003f8c,
    0 3px 0 #002b6b,
    0 4px 0 #002b6b,
    0 5px 0 #001d4a,
    0 30px 48px rgba(0, 0, 0, 0.48);
}

.abp-bismillah-row {
  display: flex;
  justify-content: center;
  margin-bottom: 1.5rem;
}

.abp-bismillah {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.55rem 1.4rem;
  border-radius: 16px;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.05rem, 1.9vw, 1.32rem);
  color: #ffffff;
  background: linear-gradient(180deg, #2f8dff, #0052b4);
  border: 1px solid rgba(127, 224, 255, 0.5);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.5), 0 4px 0 #002b6b, 0 12px 18px rgba(0, 0, 0, 0.35);
}

.abp-story-cols {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.5rem, 3vw, 2.5rem);
}

.abp-story-col {
  display: grid;
  gap: 1rem;
  align-content: start;
}

.abp-story-col h3 {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.35rem;
  color: #7fe0ff;
}

.abp-story-col p {
  margin: 0;
  color: #e6f4ff;
  font-size: 1.02rem;
  line-height: 1.95;
  text-wrap: pretty;
}

.abp-story-col strong {
  color: #7fe0ff;
}

.abp-vmv-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  margin-top: 2rem;
}

.abp-vmv-card {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: 1.4rem 1.25rem;
  border-radius: 24px;
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.03));
  border: 1px solid rgba(127, 224, 255, 0.28);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.35),
    0 4px 0 #002052,
    0 18px 28px rgba(0, 0, 0, 0.35);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease;
}

.abp-vmv-card:hover {
  transform: translateY(-6px);
  border-color: rgba(56, 198, 255, 0.8);
}

.abp-vmv-top {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.abp-icon-badge {
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 15px;
  display: grid;
  place-items: center;
  color: #ffffff;
  background: linear-gradient(180deg, #38c6ff, #0052b4);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.6), 0 3px 0 #002b6b, 0 8px 14px rgba(0, 0, 0, 0.32);
}

.abp-vmv-tag {
  font-size: 0.84rem;
  font-weight: 700;
  color: #7fe0ff;
}

.abp-vmv-card h3 {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.18rem;
  line-height: 1.35;
  color: #ffffff;
}

.abp-vmv-card p {
  margin: 0;
  color: var(--ice);
  font-size: 0.95rem;
  line-height: 1.85;
}

/* ---------- 4. Mandatory Tagline Reveal Section (B11) ---------- */
.abp-tagline-section {
  position: relative;
  padding-block: clamp(4.5rem, 8.5vw, 7rem);
  border-top: 1px solid rgba(56, 198, 255, 0.16);
  background: #001233;
}

.abp-tagline-box {
  max-width: 680px;
  margin-inline: auto;
  text-align: center;
}

.abp-tagline-words {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(2rem, 4.4vw, 3.25rem);
  line-height: 1.45;
  text-wrap: balance;
}

.abp-tagline-word {
  display: inline-block;
  margin-inline: 0.2em;
  color: #ffffff;
  transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), color 0.55s cubic-bezier(0.22, 1, 0.36, 1);
}

/* ---------- 5. Interactive 4-Step Methodology ---------- */
.abp-method-layout {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: 1.5rem;
  align-items: start;
}

.abp-method-tabs {
  display: grid;
  gap: 0.85rem;
}

.abp-method-tab {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  padding: 1.05rem 1.15rem;
  border-radius: 22px;
  text-align: right;
  cursor: pointer;
  color: #ffffff;
  border: 1px solid rgba(127, 224, 255, 0.24);
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.03));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 4px 0 #002052, 0 14px 20px rgba(0, 0, 0, 0.32);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), background 0.25s ease, border-color 0.25s ease;
}

.abp-method-tab:hover {
  transform: translateX(-6px);
}

.abp-method-tab[data-active="true"] {
  transform: translateX(-10px);
  border-color: rgba(127, 224, 255, 0.8);
  background: linear-gradient(155deg, #2f8dff 0%, #0052b4 60%, #003f8c 100%);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.55),
    0 5px 0 #002b6b,
    0 20px 28px rgba(0, 0, 0, 0.45),
    0 0 28px rgba(0, 168, 243, 0.45);
}

.abp-step-num {
  flex: none;
  width: 48px;
  height: 48px;
  border-radius: 15px;
  display: grid;
  place-items: center;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.2rem;
  color: #ffffff;
  background: rgba(0, 18, 51, 0.55);
  border: 1px solid rgba(127, 224, 255, 0.42);
}

.abp-method-tab strong {
  display: block;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.08rem;
}

.abp-method-tab small {
  display: block;
  margin-top: 0.15rem;
  font-size: 0.84rem;
  color: var(--ice);
}

.abp-method-panel {
  border-radius: 28px;
  padding: clamp(1.5rem, 3.2vw, 2.25rem);
  background: linear-gradient(155deg, #1652b5 0%, #082b6e 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.38);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.45),
    0 2px 0 #003f8c,
    0 4px 0 #002b6b,
    0 6px 0 #001d4a,
    0 28px 46px rgba(0, 0, 0, 0.48);
}

.abp-method-panel h3 {
  margin: 0.75rem 0 0.75rem;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.35rem, 2.3vw, 1.75rem);
  line-height: 1.35;
  color: #ffffff;
}

.abp-method-panel > p {
  margin: 0 0 1.25rem;
  color: #e6f4ff;
  font-size: 1rem;
  line-height: 1.9;
}

.abp-method-list {
  list-style: none;
  margin: 0 0 1.5rem;
  padding: 0;
  display: grid;
  gap: 0.75rem;
}

.abp-method-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.65rem;
  padding: 0.75rem 0.9rem;
  border-radius: 15px;
  background: rgba(0, 18, 51, 0.55);
  border: 1px solid rgba(56, 198, 255, 0.22);
  color: #eff8ff;
  font-size: 0.94rem;
  line-height: 1.7;
}

.abp-method-list svg {
  flex: none;
  margin-top: 0.15rem;
  color: var(--sky-light);
}

.abp-deliverable {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.9rem 1.1rem;
  border-radius: 16px;
  background: rgba(0, 168, 243, 0.18);
  border: 1px solid rgba(127, 224, 255, 0.42);
  font-weight: 700;
  color: #ffffff;
  font-size: 0.95rem;
}

/* ---------- 6. Filterable 11 Services 3D Directory ---------- */
.abp-filter-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.65rem;
  margin-bottom: 2rem;
}

.abp-filter-btn {
  padding: 0.65rem 1.2rem;
  border-radius: 15px;
  cursor: pointer;
  color: var(--ice);
  font: 700 0.94rem/1.2 var(--font-body), sans-serif;
  border: 1px solid rgba(127, 224, 255, 0.25);
  background: rgba(0, 29, 74, 0.72);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.2), 0 3px 0 #00163a;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), background 0.2s ease, color 0.2s ease;
}

.abp-filter-btn:hover {
  transform: translateY(-2px);
  color: #ffffff;
}

.abp-filter-btn[data-active="true"] {
  color: #ffffff;
  border-color: rgba(127, 224, 255, 0.8);
  background: linear-gradient(180deg, #38c6ff, #0052b4);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.55), 0 4px 0 #002b6b, 0 0 20px rgba(0, 168, 243, 0.45);
}

.abp-services-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.abp-svc-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.35rem 1.25rem;
  border-radius: 24px;
  text-decoration: none;
  color: #ffffff;
  background: linear-gradient(155deg, #104296 0%, #072863 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.3);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.4),
    0 2px 0 #003f8c,
    0 4px 0 #002b6b,
    0 18px 28px rgba(0, 0, 0, 0.4);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease, box-shadow 0.3s ease;
}

.abp-svc-card:hover {
  transform: translateY(-7px);
  border-color: rgba(56, 198, 255, 0.9);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.6),
    0 4px 0 #003f8c,
    0 6px 0 #002b6b,
    0 28px 40px rgba(0, 0, 0, 0.52),
    0 0 36px rgba(0, 168, 243, 0.45);
}

.abp-svc-top {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.abp-svc-card h3 {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.15rem;
  line-height: 1.3;
}

.abp-svc-hl {
  display: inline-block;
  margin-top: 0.25rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: #7fe0ff;
}

.abp-svc-card p {
  margin: 0;
  color: var(--ice);
  font-size: 0.92rem;
  line-height: 1.8;
}

.abp-svc-foot {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(127, 224, 255, 0.18);
  font-size: 0.9rem;
  font-weight: 700;
  color: #7fe0ff;
}

/* ---------- 7. Technologies & Equipment ---------- */
.abp-tech-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.abp-tech-card {
  display: flex;
  flex-direction: column;
  gap: 0.7rem;
  padding: 1.35rem 1.25rem;
  border-radius: 24px;
  background: linear-gradient(160deg, rgba(16, 66, 150, 0.72), rgba(4, 27, 71, 0.95));
  border: 1px solid rgba(127, 224, 255, 0.26);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 4px 0 #002052, 0 18px 28px rgba(0, 0, 0, 0.38);
}

.abp-tech-scope {
  width: fit-content;
  padding: 0.22rem 0.7rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  color: #001d4a;
  background: #7fe0ff;
}

.abp-tech-card h3 {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.12rem;
  line-height: 1.35;
}

.abp-tech-card p {
  margin: 0;
  color: var(--ice);
  font-size: 0.92rem;
  line-height: 1.8;
}

.abp-tech-benefit {
  margin-top: auto;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 0.8rem;
  border-radius: 13px;
  background: rgba(0, 18, 51, 0.55);
  border: 1px solid rgba(56, 198, 255, 0.22);
  font-size: 0.84rem;
  font-weight: 700;
  color: #eff8ff;
}

.abp-tech-benefit svg {
  flex: none;
  color: var(--sky-light);
}

/* ---------- 8. Sectors Served ---------- */
.abp-sectors-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.abp-sector-card {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1.5rem 1.35rem;
  border-radius: 26px;
  background: linear-gradient(160deg, #134ca6 0%, #072863 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.32);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42), 0 4px 0 #002b6b, 0 22px 34px rgba(0, 0, 0, 0.42);
}

.abp-sector-sub {
  font-size: 0.84rem;
  font-weight: 700;
  color: #7fe0ff;
}

.abp-sector-card h3 {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.22rem;
  line-height: 1.35;
}

.abp-sector-card p {
  margin: 0;
  color: var(--ice);
  font-size: 0.94rem;
  line-height: 1.85;
}

.abp-sector-list {
  list-style: none;
  margin: auto 0 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}

.abp-sector-list li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.88rem;
  font-weight: 700;
  color: #eff8ff;
}

.abp-sector-list svg {
  flex: none;
  color: var(--sky-light);
}

/* ---------- 9. Coverage & Regional Team Hub ---------- */
.abp-region-tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 1.75rem;
}

.abp-region-panel {
  border-radius: 28px;
  padding: clamp(1.4rem, 3vw, 2.25rem);
  margin-bottom: 1.75rem;
  background: linear-gradient(155deg, #1652b5 0%, #082b6e 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.36);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.42), 0 5px 0 #002b6b, 0 26px 42px rgba(0, 0, 0, 0.46);
}

.abp-region-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  margin-bottom: 0.85rem;
}

.abp-region-head h3 {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.3rem, 2.3vw, 1.7rem);
}

.abp-region-panel > p {
  margin: 0 0 1.25rem;
  color: var(--ice);
  font-size: 1rem;
  line-height: 1.85;
}

.abp-districts-grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.abp-districts-grid li {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.75rem 0.95rem;
  border-radius: 15px;
  background: rgba(0, 18, 51, 0.56);
  border: 1px solid rgba(56, 198, 255, 0.24);
  font-size: 0.92rem;
  font-weight: 700;
  color: #eff8ff;
}

.abp-districts-grid svg {
  flex: none;
  color: var(--sky-light);
}

.abp-delegates-grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 0.9rem;
}

.abp-delegate-card {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 1.1rem 0.95rem;
  border-radius: 20px;
  text-decoration: none;
  color: #ffffff;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.03));
  border: 1px solid rgba(127, 224, 255, 0.26);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 4px 0 #002052;
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease;
}

.abp-delegate-card:hover {
  transform: translateY(-5px);
  border-color: rgba(56, 198, 255, 0.85);
}

.abp-delegate-card strong {
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1rem;
  line-height: 1.3;
}

.abp-delegate-card small {
  font-size: 0.82rem;
  line-height: 1.6;
  color: var(--ice);
}

.abp-delegate-more {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.82rem;
  font-weight: 700;
  color: #7fe0ff;
}

/* ---------- 10. 3D Photo Gallery ---------- */
.abp-gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.4rem;
  perspective: 1400px;
}

.abp-photo-card {
  display: flex;
  flex-direction: column;
  width: 100%;
  padding: 10px;
  border-radius: 24px;
  text-align: right;
  cursor: pointer;
  color: #ffffff;
  border: 1px solid rgba(127, 224, 255, 0.36);
  background: linear-gradient(155deg, #1654ba 0%, #082b6e 55%, #041b47 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.45),
    0 2px 0 #003f8c,
    0 4px 0 #002b6b,
    0 22px 34px rgba(0, 0, 0, 0.48);
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.3s ease;
}

.abp-photo-card:hover {
  transform: translateY(-8px);
  border-color: rgba(56, 198, 255, 0.92);
}

.abp-photo-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 14px;
  overflow: hidden;
  background: #001233;
  border: 1px solid rgba(127, 224, 255, 0.25);
}

.abp-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.abp-photo-fallback {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  width: 100%;
  height: 100%;
  color: var(--ice);
  font-size: 0.85rem;
}

.abp-photo-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 0.85rem 0.5rem 0.35rem;
}

.abp-photo-meta strong {
  display: block;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1rem;
}

.abp-photo-meta small {
  display: block;
  margin-top: 0.15rem;
  font-size: 0.8rem;
  color: var(--ice);
}

/* ---------- 11. Comparison Table ---------- */
.abp-table-shell {
  border-radius: 28px;
  padding: 10px;
  background: linear-gradient(155deg, #1652b5 0%, #082b6e 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.36);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.42), 0 5px 0 #002b6b, 0 26px 42px rgba(0, 0, 0, 0.48);
}

.abp-table-scroll {
  overflow-x: auto;
  border-radius: 18px;
  background: #00163a;
  border: 1px solid rgba(127, 224, 255, 0.22);
}

.abp-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 640px;
  text-align: right;
}

.abp-table th,
.abp-table td {
  padding: 1rem 1.15rem;
  border-bottom: 1px solid rgba(56, 198, 255, 0.16);
  vertical-align: top;
  font-size: 0.94rem;
  line-height: 1.7;
}

.abp-table thead th {
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.02rem;
  color: #ffffff;
  background: linear-gradient(180deg, #0b337d 0%, #062254 100%);
}

.abp-table tbody tr:last-child td {
  border-bottom: 0;
}

.abp-table td:first-child {
  font-weight: 700;
  color: #ffffff;
  width: 24%;
}

.abp-table td:nth-child(2) {
  color: #eff8ff;
  background: rgba(0, 168, 243, 0.08);
  font-weight: 700;
}

.abp-table td:nth-child(3) {
  color: rgba(214, 236, 255, 0.72);
}

/* ---------- 12. 12-Question FAQ Accordion ---------- */
.abp-faq-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  align-items: start;
}

.abp-faq-item {
  border-radius: 22px;
  overflow: hidden;
  background: linear-gradient(155deg, rgba(16, 66, 150, 0.78), rgba(4, 27, 71, 0.95));
  border: 1px solid rgba(127, 224, 255, 0.28);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 4px 0 #002052;
  transition: border-color 0.25s ease;
}

.abp-faq-item[data-open="true"] {
  border-color: rgba(56, 198, 255, 0.82);
}

.abp-faq-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.9rem;
  width: 100%;
  padding: 1.1rem 1.2rem;
  border: 0;
  background: transparent;
  color: #ffffff;
  text-align: right;
  cursor: pointer;
  font: 800 1.02rem/1.5 var(--font-display), var(--font-body), sans-serif;
}

.abp-faq-chev {
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  background: rgba(0, 168, 243, 0.2);
  border: 1px solid rgba(127, 224, 255, 0.32);
  transition: transform 0.3s cubic-bezier(0.22, 1, 0.36, 1);
}

.abp-faq-item[data-open="true"] .abp-faq-chev {
  transform: rotate(180deg);
  background: linear-gradient(180deg, #38c6ff, #0052b4);
}

.abp-faq-body {
  padding: 0 1.2rem 1.2rem;
  color: var(--ice);
  font-size: 0.95rem;
  line-height: 1.9;
}

/* ---------- Final CTA Box ---------- */
.abp-final-cta {
  border-radius: 32px;
  padding: clamp(1.75rem, 4vw, 3rem);
  text-align: center;
  background: linear-gradient(150deg, #1853b8 0%, #0a2e78 55%, #051b45 100%);
  border: 1px solid rgba(127, 224, 255, 0.42);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.48),
    0 2px 0 #003f8c,
    0 4px 0 #002b6b,
    0 6px 0 #001d4a,
    0 32px 54px rgba(0, 0, 0, 0.52),
    0 0 60px rgba(0, 168, 243, 0.3);
}

.abp-final-cta h2 {
  margin: 0.85rem auto 0.75rem;
  max-width: 680px;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.85rem, 3.8vw, 2.85rem);
  line-height: 1.25;
  text-wrap: balance;
}

.abp-final-cta p {
  margin: 0 auto 1.75rem;
  max-width: 640px;
  color: var(--ice);
  font-size: 1.04rem;
  line-height: 1.9;
}

.abp-final-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.95rem;
}

/* ---------- Modal Lightbox ---------- */
.abp-overlay {
  position: fixed;
  inset: 0;
  z-index: 1100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: clamp(1rem, 3vw, 2rem);
  direction: rtl;
  background: rgba(0, 14, 42, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.abp-modal {
  width: 100%;
  max-width: 880px;
  border-radius: 26px;
  padding: 10px;
  background: linear-gradient(150deg, #38c6ff 0%, #0052b4 48%, #002b6b 100%);
  box-shadow: 0 36px 64px rgba(0, 0, 0, 0.7);
}

.abp-modal-inner {
  border-radius: 16px;
  overflow: hidden;
  background: #00163a;
}

.abp-modal-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.95rem 1.2rem;
  border-bottom: 1px solid rgba(56, 198, 255, 0.22);
}

.abp-modal-top h3 {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.18rem;
}

.abp-modal-close {
  width: 38px;
  height: 38px;
  border-radius: 12px;
  border: 1px solid rgba(127, 224, 255, 0.42);
  display: grid;
  place-items: center;
  cursor: pointer;
  color: #ffffff;
  background: #002b6b;
}

.abp-modal-stage {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  max-height: 62vh;
  background: #000c24;
}

.abp-modal-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.abp-modal-foot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.85rem;
  padding: 0.95rem 1.2rem;
  border-top: 1px solid rgba(56, 198, 255, 0.22);
}

.abp-modal-foot p {
  margin: 0;
  color: var(--ice);
  font-size: 0.92rem;
}

.abp-modal-nav {
  display: flex;
  gap: 0.55rem;
}

.abp-nav-mini {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.55rem 0.9rem;
  border-radius: 12px;
  border: 1px solid rgba(127, 224, 255, 0.38);
  cursor: pointer;
  color: #ffffff;
  font: 700 0.88rem/1 var(--font-body), sans-serif;
  background: linear-gradient(180deg, #1b5ec9, #003f8c);
}

/* ---------- Responsive (390px verified) ---------- */
@media (max-width: 1120px) {
  .abp-delegates-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 1024px) {
  .abp-hero-grid,
  .abp-story-cols,
  .abp-method-layout {
    grid-template-columns: 1fr;
  }

  .abp-vmv-grid,
  .abp-services-grid,
  .abp-tech-grid,
  .abp-sectors-grid,
  .abp-gallery-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .abp-faq-grid {
    grid-template-columns: 1fr;
  }

  .abp-method-tab:hover,
  .abp-method-tab[data-active="true"] {
    transform: translateY(-2px);
  }
}

@media (max-width: 680px) {
  .abp-hero {
    padding-top: 6.75rem;
    padding-bottom: 3rem;
  }

  .abp-vmv-grid,
  .abp-services-grid,
  .abp-tech-grid,
  .abp-sectors-grid,
  .abp-gallery-grid,
  .abp-districts-grid,
  .abp-delegates-grid,
  .abp-metrics-grid {
    grid-template-columns: 1fr;
  }

  .abp-hero-actions,
  .abp-final-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .abp-btn {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .abp * {
    animation: none !important;
    transition: none !important;
  }

  .abp-hero-card {
    transform: none !important;
  }
}
`;

export default function AboutUsPageClient() {
  const [activeStep, setActiveStep] = useState(0);
  const [selectedCategory, setSelectedCategory] =
    useState<ServiceCategoryId>("all");
  const [activeRegionIndex, setActiveRegionIndex] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string>(ABOUT_FAQS[0].id);
  const [modalPhotoIndex, setModalPhotoIndex] = useState<number | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [revealProgress, setRevealProgress] = useState(1);

  const heroCardRef = useRef<HTMLDivElement>(null);
  const tiltRafRef = useRef(0);
  const taglineRef = useRef<HTMLElement>(null);
  const closeModalRef = useRef<HTMLButtonElement>(null);

  const taglineWords = TAGLINE_REVEAL_TEXT.split(" ");
  const filteredServices =
    selectedCategory === "all"
      ? ABOUT_SERVICES
      : ABOUT_SERVICES.filter((s) => s.category === selectedCategory);
  const currentStep = METHODOLOGY_STEPS[activeStep];
  const currentRegion = REGION_ZONES[activeRegionIndex];
  const activeModalPhoto =
    modalPhotoIndex !== null ? ABOUT_GALLERY[modalPhotoIndex] : null;

  // B11 Tagline word-by-word scroll reveal (throttled via requestAnimationFrame + reduced-motion support)
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setRevealProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = taglineRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.28;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setRevealProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => () => cancelAnimationFrame(tiltRafRef.current), []);

  // Lightbox keyboard & scroll lock
  useEffect(() => {
    if (modalPhotoIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeModalRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalPhotoIndex(null);
      } else if (event.key === "ArrowLeft") {
        setModalPhotoIndex((prev) =>
          prev === null ? 0 : (prev + 1) % ABOUT_GALLERY.length
        );
      } else if (event.key === "ArrowRight") {
        setModalPhotoIndex((prev) =>
          prev === null
            ? 0
            : (prev - 1 + ABOUT_GALLERY.length) % ABOUT_GALLERY.length
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalPhotoIndex]);

  const onHeroCardMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || tiltRafRef.current) return;
    const { clientX, clientY } = e;
    tiltRafRef.current = requestAnimationFrame(() => {
      tiltRafRef.current = 0;
      const el = heroCardRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--tx", String((clientX - r.left) / r.width - 0.5));
      el.style.setProperty("--ty", String((clientY - r.top) / r.height - 0.5));
    });
  };

  const onHeroCardLeave = () => {
    heroCardRef.current?.style.setProperty("--tx", "0");
    heroCardRef.current?.style.setProperty("--ty", "0");
  };

  return (
    <main
      id="main-content"
      className={`abp ${display.variable} ${body.variable}`}
      dir="rtl"
      lang="ar"
    >
      <style dangerouslySetInnerHTML={{ __html: ABOUT_PAGE_CSS }} />

      {/* =========================================================
          1. HERO SECTION & BREADCRUMBS
      ========================================================= */}
      <section className="abp-hero" aria-labelledby="about-hero-h1">
        <div className="abp-hero-floor" aria-hidden="true" />

        <div className="abp-container">
          <nav className="abp-breadcrumb" aria-label="مسار التنقل">
            <Link href="/" title="العودة إلى الصفحة الرئيسية - لغة البيت">
              الرئيسية
            </Link>
            <CaretLeft size={14} weight="bold" aria-hidden="true" />
            <span aria-current="page">من نحن</span>
          </nav>

          <div className="abp-hero-grid">
            <div>
              <span className="abp-pill">
                <i aria-hidden="true" />
                <span>الرياض والدمام والمنطقة الشرقية · {ABOUT_CONTACT.phoneDisplay}</span>
              </span>

              <h1 id="about-hero-h1" className="abp-h1">
                عن شركة لغة البيت للخدمات المنزلية والمقاولات العامة
              </h1>

              <p className="abp-hero-sub">
                نجمع بين أحدث أجهزة الكشف الإلكتروني بدون تكسير وطاقم فني متكامل
                يضم مختصي كشف التسربات والسباكين والمبلطين وخبراء العوازل
                والترميم لتقديم 11 خدمة منزلية وهندسية بضمان معتمد وسعر واضح
                بدون أي رسوم إضافية.
              </p>

              <div className="abp-hero-actions">
                <a
                  href={buildAboutWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="احجز معاينة فورية عبر واتساب - لغة البيت"
                  className="abp-btn"
                >
                  <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
                  <span>احجز معاينة فورية عبر واتساب</span>
                </a>
                <a
                  href={`tel:${ABOUT_CONTACT.phoneE164}`}
                  title={`اتصال مباشر على ${ABOUT_CONTACT.phoneDisplay}`}
                  className="abp-btn abp-btn-blue"
                >
                  <PhoneCall size={22} weight="duotone" aria-hidden="true" />
                  <span className="abp-num">{ABOUT_CONTACT.phoneDisplay}</span>
                </a>
              </div>

              <ul className="abp-proof-strip">
                <li>
                  <Cpu size={18} weight="duotone" aria-hidden="true" />
                  <span>كشف إلكتروني بدون تكسير</span>
                </li>
                <li>
                  <ShieldCheck size={18} weight="duotone" aria-hidden="true" />
                  <span>ضمان معتمد على الإصلاح الفوري</span>
                </li>
                <li>
                  <SealCheck size={18} weight="duotone" aria-hidden="true" />
                  <span>التزام بالسعر المتفق عليه</span>
                </li>
              </ul>
            </div>

            <div className="abp-hero-stage">
              <div
                ref={heroCardRef}
                className="abp-hero-card"
                onPointerMove={onHeroCardMove}
                onPointerLeave={onHeroCardLeave}
              >
                <div className="abp-hero-logo-plate">
                  <Image
                    src={ABOUT_CONTACT.logoPath}
                    alt="شعار شركة لغة البيت للخدمات المنزلية"
                    title="شعار شركة لغة البيت للخدمات المنزلية"
                    width={220}
                    height={140}
                    priority
                    className="abp-hero-logo-img"
                  />
                  <span className="abp-hero-logo-caption">
                    منظومة متكاملة لحماية منزلك ومنشأتك
                  </span>
                </div>

                <div className="abp-metrics-grid">
                  {ABOUT_HERO_METRICS.map((metric) => (
                    <div key={metric.label} className="abp-metric-box">
                      <span className="abp-metric-val">{metric.value}</span>
                      <span className="abp-metric-label">{metric.label}</span>
                      <span className="abp-metric-note">{metric.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 2. Quick Section Jump Bar */}
          <nav className="abp-jump-wrap" aria-label="أقسام صفحة من نحن">
            <ul className="abp-jump-list">
              {ABOUT_JUMP_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    title={`الانتقال إلى قسم ${item.label}`}
                    className="abp-jump-link"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* =========================================================
          3. COMPANY STORY + VISION / MISSION / VALUES
      ========================================================= */}
      <section
        id="story"
        className="abp-section"
        aria-labelledby="about-story-h2"
      >
        <div className="abp-container">
          <header className="abp-section-head">
            <span className="abp-pill">
              <Buildings size={17} weight="duotone" aria-hidden="true" />
              <span>هويتنا وقصة تأسيس لغة البيت</span>
            </span>
            <h2 id="about-story-h2" className="abp-h2">
              شريكك الموثوق لسلامة المنازل والمباني
            </h2>
            <div className="abp-bar" aria-hidden="true" />
            <p className="abp-lead">
              انطلقت شركة لغة البيت لتقديم حلول هندسية ومنزلية فعّالة التكلفة
              تجمع بين الكشف الإلكتروني الدقيق والترميم المعماري تحت سقف واحد.
            </p>
          </header>

          <article className="abp-story-deck">
            <div className="abp-bismillah-row">
              <span className="abp-bismillah">
                <Drop size={20} weight="duotone" aria-hidden="true" />
                <span>بسم الله الرحمن الرحيم</span>
              </span>
            </div>

            <div className="abp-story-cols">
              <div className="abp-story-col">
                <h3>لماذا تأسست شركة لغة البيت؟</h3>
                <p>
                  مرحباً بكم في <strong>لغة البيت</strong>، الشريك الموثوق للكشف
                  عن تسربات المياه والخدمات العامة بالرياض والمملكة العربية
                  السعودية. تأسست شركتنا بهدف واضح هو توفير حلول تجمع بين دقة
                  التنفيذ وفعالية التكلفة؛ فمشكلات التسربات والرطوبة لا تحتاج
                  إلى فني كشف فقط، بل تحتاج إلى طاقم متكامل يضم السباكين
                  والمبلطين ومختصي <strong>الترميمات الإنشائية والمعمارية</strong>{" "}
                  جنباً إلى جنب تحت مظلة واحدة.
                </p>
                <p>
                  باستخدام أحدث الأجهزة الإلكترونية العالمية وفريق من الخبراء
                  المدربين، نحدد مواقع التسرب في المياه والمسابح وخطوط الحريق
                  وتمديدات الغاز المركزي دون الحاجة إلى تكسير أو إتلاف الممتلكات،
                  مع التزام تام بالسعر المتفق عليه دون تقاضي أي أموال إضافية.
                </p>
              </div>

              <div className="abp-story-col">
                <h3>تحية طيبة من الشركة إلى كل عملائنا الكرام</h3>
                <p>
                  نحن ندرك أن تسربات المياه تعد من أكثر المشكلات إزعاجاً لأنها
                  تؤدي إلى ارتفاع فاتورة المياه والغاز وتُلحق الضرر بالجدران
                  والأسطح نتيجة الرطوبة وترشيح المياه. لذلك نغطي إلى جانب كشف
                  التسربات خدمات العوازل المائية، وغسيل وتعقيم الخزانات، وتسليك
                  المجاري بالضغط، ومكافحة جميع الحشرات بمبيدات مصرّح بها مع
                  الضمان، ونقل وتخزين الأثاث في مستودعات مستقلة، وتنسيق الحدائق
                  وتركيب الجبس بورد.
                </p>
                <p>
                  نخدم القطاعات السكنية والتجارية وأماكن العمل ومراكز التسوق في{" "}
                  <strong>الرياض والدمام والمنطقة الشرقية</strong> وأنحاء
                  المملكة، لنمنحك راحة البال ونطيل العمر الافتراضي لمنزلك للأجيال
                  القادمة.
                </p>
              </div>
            </div>

            <div className="abp-vmv-grid">
              {VISION_MISSION_VALUES.map((item, idx) => (
                <div key={item.id} className="abp-vmv-card">
                  <div className="abp-vmv-top">
                    <span className="abp-icon-badge" aria-hidden="true">
                      {idx === 0 && <Eye size={24} weight="duotone" />}
                      {idx === 1 && <Target size={24} weight="duotone" />}
                      {idx === 2 && <Handshake size={24} weight="duotone" />}
                    </span>
                    <span className="abp-vmv-tag">{item.badge}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* =========================================================
          4. MANDATORY TAGLINE REVEAL SECTION (B11)
      ========================================================= */}
      <section
        ref={taglineRef}
        className="abp-tagline-section"
        aria-label="رسالة لغة البيت الجوهرية"
      >
        <div className="abp-container">
          <div className="abp-tagline-box">
            <p className="abp-tagline-words">
              {taglineWords.map((word, index) => {
                const threshold = index / taglineWords.length;
                const isLit = revealProgress >= threshold;
                return (
                  <span
                    key={`${word}-${index}`}
                    className="abp-tagline-word"
                    style={{
                      opacity: isLit ? 1 : 0.28,
                      color: isLit ? "#ffffff" : "#93c5fd",
                    }}
                  >
                    {word}
                  </span>
                );
              })}
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. INTERACTIVE 4-STEP METHODOLOGY
      ========================================================= */}
      <section
        id="methodology"
        className="abp-section"
        aria-labelledby="about-method-h2"
      >
        <div className="abp-container">
          <header className="abp-section-head">
            <span className="abp-pill">
              <Gauge size={17} weight="duotone" aria-hidden="true" />
              <span>كيف نعمل من لحظة اتصالك حتى الضمان</span>
            </span>
            <h2 id="about-method-h2" className="abp-h2">
              منهجية العمل والفحص الإلكتروني
            </h2>
            <div className="abp-bar" aria-hidden="true" />
            <p className="abp-lead">
              أربع خطوات هندسية واضحة تضمن لك التشخيص الصحيح من المرة الأولى
              والتنفيذ النظيف دون أي مفاجآت في التكلفة.
            </p>
          </header>

          <div className="abp-method-layout">
            <div
              className="abp-method-tabs"
              role="tablist"
              aria-label="خطوات العمل في شركة لغة البيت"
            >
              {METHODOLOGY_STEPS.map((step, index) => (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={activeStep === index}
                  data-active={activeStep === index}
                  onClick={() => setActiveStep(index)}
                  className="abp-method-tab"
                >
                  <span className="abp-step-num">{step.stepNumber}</span>
                  <span>
                    <strong>{step.shortTitle}</strong>
                    <small>{step.deliverable}</small>
                  </span>
                </button>
              ))}
            </div>

            <div className="abp-method-panel" role="tabpanel" aria-live="polite">
              <span className="abp-pill">
                <span>المرحلة {currentStep.stepNumber}</span>
              </span>
              <h3>{currentStep.title}</h3>
              <p>{currentStep.summary}</p>
              <ul className="abp-method-list">
                {currentStep.details.map((detail) => (
                  <li key={detail}>
                    <CheckCircle size={20} weight="duotone" aria-hidden="true" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
              <div className="abp-deliverable">
                <SealCheck size={22} weight="duotone" aria-hidden="true" />
                <span>المخرج المضمون: {currentStep.deliverable}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          6. COMPLETE 11-SERVICES FILTERABLE DIRECTORY (INTERNAL SEO)
      ========================================================= */}
      <section
        id="services-directory"
        className="abp-section"
        aria-labelledby="about-services-h2"
      >
        <div className="abp-container">
          <header className="abp-section-head">
            <span className="abp-pill">
              <Wrench size={17} weight="duotone" aria-hidden="true" />
              <span>دليل الخدمات الشامل</span>
            </span>
            <h2 id="about-services-h2" className="abp-h2">
              11 خدمة متخصصة تحت مظلة لغة البيت
            </h2>
            <div className="abp-bar" aria-hidden="true" />
            <p className="abp-lead">
              اختر التصنيف لاستعراض خدماتنا، واضغط على أي خدمة للانتقال إلى
              صفحتها التفصيلية الكاملة.
            </p>
          </header>

          <div
            className="abp-filter-bar"
            role="tablist"
            aria-label="تصنيفات خدمات لغة البيت"
          >
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.id}
                data-active={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className="abp-filter-btn"
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="abp-services-grid">
            {filteredServices.map((service) => (
              <Link
                key={service.id}
                href={`${ABOUT_CONTACT.servicesBase}/${encodeURI(service.slug)}`}
                title={`${service.title} - ${service.shortDesc}`}
                className="abp-svc-card"
              >
                <div>
                  <div className="abp-svc-top">
                    <span className="abp-icon-badge">
                      {renderServiceIcon(service.icon, 24)}
                    </span>
                    <div>
                      <h3>{service.title}</h3>
                      <span className="abp-svc-hl">{service.highlight}</span>
                    </div>
                  </div>
                  <p style={{ marginTop: "0.85rem" }}>{service.fullDesc}</p>
                </div>

                <span className="abp-svc-foot">
                  <span>استعرض تفاصيل الخدمة</span>
                  <ArrowLeft size={16} weight="bold" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          7. TECHNOLOGY & EQUIPMENT
      ========================================================= */}
      <section
        id="technology"
        className="abp-section"
        aria-labelledby="about-tech-h2"
      >
        <div className="abp-container">
          <header className="abp-section-head">
            <span className="abp-pill">
              <Cpu size={17} weight="duotone" aria-hidden="true" />
              <span>القدرات الفنية والمعدات الحديثة</span>
            </span>
            <h2 id="about-tech-h2" className="abp-h2">
              الأجهزة والتقنيات التي يعتمدها فريقنا
            </h2>
            <div className="abp-bar" aria-hidden="true" />
            <p className="abp-lead">
              نستثمر في معدات القياس والفحص والتعقيم الحديثة لنقدم دقة أعلى
              ووقت تنفيذ أسرع مع الحفاظ التام على سلامة التشطيبات.
            </p>
          </header>

          <div className="abp-tech-grid">
            {TECHNOLOGIES.map((tech) => (
              <article key={tech.id} className="abp-tech-card">
                <span className="abp-tech-scope">{tech.scope}</span>
                <h3>{tech.title}</h3>
                <p>{tech.description}</p>
                <div className="abp-tech-benefit">
                  <CheckCircle size={18} weight="duotone" aria-hidden="true" />
                  <span>{tech.benefit}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          8. SECTORS SERVED & CONTRACTING
      ========================================================= */}
      <section className="abp-section" aria-labelledby="about-sectors-h2">
        <div className="abp-container">
          <header className="abp-section-head">
            <span className="abp-pill">
              <UsersThree size={17} weight="duotone" aria-hidden="true" />
              <span>القطاعات التي نخدمها</span>
            </span>
            <h2 id="about-sectors-h2" className="abp-h2">
              حلول مصممة للمنازل والمنشآت والمقاولات
            </h2>
            <div className="abp-bar" aria-hidden="true" />
          </header>

          <div className="abp-sectors-grid">
            {SECTORS_SERVED.map((sector) => (
              <article key={sector.id} className="abp-sector-card">
                <span className="abp-sector-sub">{sector.subtitle}</span>
                <h3>{sector.title}</h3>
                <p>{sector.description}</p>
                <ul className="abp-sector-list">
                  {sector.servicesCovered.map((item) => (
                    <li key={item}>
                      <CheckCircle
                        size={17}
                        weight="duotone"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          9. GEOGRAPHIC COVERAGE & 5 REGIONAL TEAMS
      ========================================================= */}
      <section
        id="coverage"
        className="abp-section"
        aria-labelledby="about-coverage-h2"
      >
        <div className="abp-container">
          <header className="abp-section-head">
            <span className="abp-pill">
              <MapPin size={17} weight="duotone" aria-hidden="true" />
              <span>التغطية الجغرافية وشبكة المندوبين</span>
            </span>
            <h2 id="about-coverage-h2" className="abp-h2">
              متواجدون بالرياض والدمام والمنطقة الشرقية
            </h2>
            <div className="abp-bar" aria-hidden="true" />
            <p className="abp-lead">
              فرق ميدانية موزعة بعناية لتقليل زمن الوصول وتقديم خدمة سريعة في
              مختلف الأحياء والمناطق.
            </p>
          </header>

          <div
            className="abp-region-tabs"
            role="tablist"
            aria-label="نطاقات التغطية الجغرافية"
          >
            {REGION_ZONES.map((zone, idx) => (
              <button
                key={zone.id}
                type="button"
                role="tab"
                aria-selected={activeRegionIndex === idx}
                data-active={activeRegionIndex === idx}
                onClick={() => setActiveRegionIndex(idx)}
                className="abp-filter-btn"
              >
                {zone.name}
              </button>
            ))}
          </div>

          <div className="abp-region-panel" role="tabpanel" aria-live="polite">
            <div className="abp-region-head">
              <h3>{currentRegion.name}</h3>
              <span className="abp-pill">{currentRegion.badge}</span>
            </div>
            <p>{currentRegion.summary}</p>
            <ul className="abp-districts-grid">
              {currentRegion.districts.map((district) => (
                <li key={district}>
                  <Compass size={19} weight="duotone" aria-hidden="true" />
                  <span>{district}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="abp-delegates-grid">
            {TEAM_DELEGATES.map((delegate) => (
              <Link
                key={delegate.id}
                href={`${ABOUT_CONTACT.teamBase}/${encodeURI(delegate.slug)}`}
                title={`${delegate.name} - ${delegate.area}`}
                className="abp-delegate-card"
              >
                <strong>{delegate.name}</strong>
                <small>{delegate.desc}</small>
                <span className="abp-delegate-more">
                  <span>صفحة المندوب</span>
                  <ArrowLeft size={14} weight="bold" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          10. 3D PHOTO GALLERY (aa.png · bb.png · cc.png)
      ========================================================= */}
      <section
        id="gallery"
        className="abp-section"
        aria-labelledby="about-gallery-h2"
      >
        <div className="abp-container">
          <header className="abp-section-head">
            <span className="abp-pill">
              <ImageSquare size={17} weight="duotone" aria-hidden="true" />
              <span>لقطات من الميدان</span>
            </span>
            <h2 id="about-gallery-h2" className="abp-h2">
              من واقع أعمال الكشف والمعالجة
            </h2>
            <div className="abp-bar" aria-hidden="true" />
            <p className="abp-lead">
              اضغط على أي صورة لعرضها بالحجم الكامل والتعرف على نماذج معالجة
              التسربات والتمديدات.
            </p>
          </header>

          <div className="abp-gallery-grid">
            {ABOUT_GALLERY.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setModalPhotoIndex(index)}
                aria-label={`تكبير صورة ${photo.title}`}
                className="abp-photo-card"
              >
                <div className="abp-photo-frame">
                  {failedImages[photo.file] ? (
                    <div className="abp-photo-fallback">
                      <ImageSquare size={32} weight="duotone" aria-hidden="true" />
                      <span>تعذّر تحميل {photo.file}</span>
                    </div>
                  ) : (
                    <Image
                      src={`/${photo.file}`}
                      alt={photo.alt}
                      title={`${photo.title} | لغة البيت`}
                      width={640}
                      height={400}
                      className="abp-photo-img"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [photo.file]: true,
                        }))
                      }
                    />
                  )}
                </div>

                <div className="abp-photo-meta">
                  <div>
                    <strong>{photo.title}</strong>
                    <small>{photo.subtitle}</small>
                  </div>
                  <span className="abp-icon-badge" style={{ width: 38, height: 38 }}>
                    <MagnifyingGlassPlus size={18} weight="bold" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          11. COMPARISON TABLE (CONVERSION & SEO)
      ========================================================= */}
      <section
        id="comparison"
        className="abp-section"
        aria-labelledby="about-compare-h2"
      >
        <div className="abp-container">
          <header className="abp-section-head">
            <span className="abp-pill">
              <ShieldCheck size={17} weight="duotone" aria-hidden="true" />
              <span>مقارنة شفافة قبل اتخاذ القرار</span>
            </span>
            <h2 id="about-compare-h2" className="abp-h2">
              لماذا يختار العملاء منهجية لغة البيت؟
            </h2>
            <div className="abp-bar" aria-hidden="true" />
          </header>

          <div className="abp-table-shell">
            <div className="abp-table-scroll">
              <table className="abp-table">
                <thead>
                  <tr>
                    <th scope="col">معيار التقييم</th>
                    <th scope="col">شركة لغة البيت (الفحص الإلكتروني)</th>
                    <th scope="col">الطرق التقليدية</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterion}>
                      <td>{row.criterion}</td>
                      <td>{row.modernMethod}</td>
                      <td>{row.traditionalMethod}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          12. 12-QUESTION FAQ ACCORDION (AEO + FAQ SCHEMA MATCH)
      ========================================================= */}
      <section id="faq" className="abp-section" aria-labelledby="about-faq-h2">
        <div className="abp-container">
          <header className="abp-section-head">
            <span className="abp-pill">
              <SealCheck size={17} weight="duotone" aria-hidden="true" />
              <span>إجابات واضحة ومباشرة</span>
            </span>
            <h2 id="about-faq-h2" className="abp-h2">
              الأسئلة الشائعة حول شركة لغة البيت
            </h2>
            <div className="abp-bar" aria-hidden="true" />
            <p className="abp-lead">
              كل ما تحتاج معرفته عن الفحص الإلكتروني، الضمان، الأسعار، ونطاق
              التغطية قبل طلب الخدمة.
            </p>
          </header>

          <div className="abp-faq-grid">
            {ABOUT_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <article
                  key={faq.id}
                  data-open={isOpen}
                  className="abp-faq-item"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="abp-faq-btn"
                  >
                    <span>{faq.question}</span>
                    <span className="abp-faq-chev" aria-hidden="true">
                      <CaretDown size={18} weight="bold" />
                    </span>
                  </button>
                  {isOpen && (
                    <div id={`panel-${faq.id}`} className="abp-faq-body">
                      {faq.answer}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          13. FINAL CONVERSION CTA
      ========================================================= */}
      <section className="abp-section" aria-labelledby="about-final-cta-h2">
        <div className="abp-container">
          <div className="abp-final-cta">
            <span className="abp-pill">
              <i aria-hidden="true" />
              <span>نتشرف بخدمتكم والإجابة عن جميع استفساراتكم</span>
            </span>
            <h2 id="about-final-cta-h2">
              اطلب المعاينة الإلكترونية الآن واحمِ منزلك بدون تكسير
            </h2>
            <p>
              تواصل مباشرة مع فريق شركة لغة البيت في الرياض والدمام والمنطقة
              الشرقية لحجز الفحص الفوري أو الاستفسار عن أي من خدماتنا الـ 11
              بأفضل سعر وضمان معتمد.
            </p>
            <div className="abp-final-actions">
              <a
                href={buildAboutWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                title="احجز معاينة فورية عبر واتساب - لغة البيت"
                className="abp-btn"
              >
                <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
                <span>احجز معاينة فورية عبر واتساب</span>
              </a>
              <a
                href={`tel:${ABOUT_CONTACT.phoneE164}`}
                title={`اتصال مباشر على ${ABOUT_CONTACT.phoneDisplay}`}
                className="abp-btn abp-btn-blue"
              >
                <PhoneCall size={22} weight="duotone" aria-hidden="true" />
                <span className="abp-num">{ABOUT_CONTACT.phoneDisplay}</span>
              </a>
              <Link
                href="/contact-us"
                title="صفحة اتصل بنا - لغة البيت"
                className="abp-btn abp-btn-blue"
              >
                <span>صفحة اتصل بنا</span>
                <ArrowLeft size={18} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3D PHOTO LIGHTBOX MODAL
      ========================================================= */}
      {activeModalPhoto && modalPhotoIndex !== null && (
        <div
          className="abp-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="abp-modal-title"
          onClick={() => setModalPhotoIndex(null)}
        >
          <div className="abp-modal" onClick={(e) => e.stopPropagation()}>
            <div className="abp-modal-inner">
              <div className="abp-modal-top">
                <h3 id="abp-modal-title">{activeModalPhoto.title}</h3>
                <button
                  ref={closeModalRef}
                  type="button"
                  onClick={() => setModalPhotoIndex(null)}
                  aria-label="إغلاق نافذة الصورة"
                  className="abp-modal-close"
                >
                  <X size={20} weight="bold" aria-hidden="true" />
                </button>
              </div>

              <div className="abp-modal-stage">
                {failedImages[activeModalPhoto.file] ? (
                  <div className="abp-photo-fallback">
                    <ImageSquare size={42} weight="duotone" aria-hidden="true" />
                    <span>تعذّر تحميل /{activeModalPhoto.file}</span>
                  </div>
                ) : (
                  <Image
                    src={`/${activeModalPhoto.file}`}
                    alt={activeModalPhoto.alt}
                    title={`${activeModalPhoto.title} | لغة البيت`}
                    width={1200}
                    height={750}
                    className="abp-modal-img"
                  />
                )}
              </div>

              <div className="abp-modal-foot">
                <p>{activeModalPhoto.subtitle}</p>
                <div className="abp-modal-nav">
                  <button
                    type="button"
                    onClick={() =>
                      setModalPhotoIndex((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + ABOUT_GALLERY.length) %
                            ABOUT_GALLERY.length
                      )
                    }
                    className="abp-nav-mini"
                  >
                    <CaretRight size={16} weight="bold" aria-hidden="true" />
                    <span>السابق</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setModalPhotoIndex((prev) =>
                        prev === null ? 0 : (prev + 1) % ABOUT_GALLERY.length
                      )
                    }
                    className="abp-nav-mini"
                  >
                    <span>التالي</span>
                    <CaretLeft size={16} weight="bold" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}