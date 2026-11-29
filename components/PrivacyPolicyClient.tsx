"use client";

import {
  useEffect,
  useMemo,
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
  CaretDown,
  CaretLeft,
  CheckCircle,
  Clock,
  Cookie,
  Database,
  Eye,
  FileText,
  Fingerprint,
  Globe,
  Key,
  LockKey,
  MagnifyingGlass,
  PhoneCall,
  Scales,
  SealCheck,
  ShieldCheck,
  Trash,
  UserCheck,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import {
  DATA_TRANSPARENCY_MATRIX,
  PRIVACY_CLAUSES,
  PRIVACY_CONTACT,
  PRIVACY_FAQS,
  PRIVACY_HERO_METRICS,
  PRIVACY_JUMP_LINKS,
  PRIVACY_SUMMARY_CARDS,
  USER_RIGHTS,
  buildPrivacyWhatsAppUrl,
  type PrivacyIconKey,
} from "@/data/privacyData";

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

function renderPrivacyIcon(key: PrivacyIconKey, size = 24): ReactElement {
  switch (key) {
    case "database":
      return <Database size={size} weight="duotone" aria-hidden="true" />;
    case "eye":
      return <Eye size={size} weight="duotone" aria-hidden="true" />;
    case "whatsapp":
      return <WhatsappLogo size={size} weight="duotone" aria-hidden="true" />;
    case "cookie":
      return <Cookie size={size} weight="duotone" aria-hidden="true" />;
    case "lock":
      return <LockKey size={size} weight="duotone" aria-hidden="true" />;
    case "globe":
      return <Globe size={size} weight="duotone" aria-hidden="true" />;
    case "scales":
      return <Scales size={size} weight="duotone" aria-hidden="true" />;
    case "clock":
      return <Clock size={size} weight="duotone" aria-hidden="true" />;
    case "file":
      return <FileText size={size} weight="duotone" aria-hidden="true" />;
  }
}

const PRIVACY_PAGE_CSS = `
.prp {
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

.prp *,
.prp *::before,
.prp *::after {
  box-sizing: border-box;
}

.prp a:focus-visible,
.prp button:focus-visible,
.prp input:focus-visible {
  outline: 3px solid var(--sky-light);
  outline-offset: 4px;
}

.prp-container {
  position: relative;
  width: 100%;
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: clamp(1rem, 4.5vw, 3rem);
}

.prp-section {
  position: relative;
  padding-block: clamp(3.5rem, 6.5vw, 5.5rem);
  border-top: 1px solid rgba(56, 198, 255, 0.14);
}

.prp-section-head {
  text-align: center;
  max-width: 700px;
  margin: 0 auto clamp(2rem, 4vw, 3.25rem);
}

.prp-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.42rem 1rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--ice);
  border: 1px solid rgba(56, 198, 255, 0.34);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 8px 18px rgba(0, 0, 0, 0.25);
}

.prp-pill i {
  width: 0.52rem;
  height: 0.52rem;
  border-radius: 50%;
  background: var(--wa);
  box-shadow: 0 0 0 4px rgba(37, 211, 102, 0.25);
}

.prp-h2 {
  margin: 0.85rem 0 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(2.1rem, 4.5vw, 3.4rem);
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

.prp-bar {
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

.prp-lead {
  margin: 0;
  color: var(--ice);
  font-size: clamp(1rem, 1.4vw, 1.12rem);
  line-height: 1.9;
  text-wrap: pretty;
}

.prp-btn {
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

.prp-btn::after {
  content: "";
  position: absolute;
  inset: 2px 2px 52% 2px;
  border-radius: 16px 16px 40% 40%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.38), rgba(255, 255, 255, 0));
  pointer-events: none;
}

.prp-btn:hover {
  transform: translateY(-3px);
  filter: brightness(1.06);
}

.prp-btn:active {
  transform: translateY(4px);
}

.prp-btn-blue {
  --face-top: #38c6ff;
  --face-bot: #0052b4;
  --edge: #003f8c;
  --edge-deep: #002b6b;
}

.prp-num {
  direction: ltr;
  unicode-bidi: isolate;
}

.prp-icon-badge {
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

.prp-hero {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: 7.75rem 0 4rem;
  background:
    radial-gradient(52% 45% at 24% 40%, rgba(0, 168, 243, 0.3), transparent 70%),
    radial-gradient(45% 45% at 88% 85%, rgba(0, 82, 180, 0.45), transparent 70%),
    linear-gradient(160deg, #002b6b 0%, #001d4a 58%, #001233 100%);
}

.prp-hero-floor {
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

.prp-breadcrumb {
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

.prp-breadcrumb a {
  color: #ffffff;
  text-decoration: none;
  transition: color 0.2s ease;
}

.prp-breadcrumb a:hover {
  color: var(--sky-light);
}

.prp-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: clamp(2rem, 4.5vw, 4rem);
  align-items: center;
}

.prp-h1 {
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

.prp-hero-sub {
  max-width: 680px;
  margin: 0 0 1.5rem;
  color: var(--ice);
  font-size: clamp(1.02rem, 1.45vw, 1.14rem);
  line-height: 1.95;
  text-wrap: pretty;
}

.prp-meta-strip {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem 1.25rem;
  list-style: none;
  margin: 0 0 1.85rem;
  padding: 0;
}

.prp-meta-strip li {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.92rem;
  font-weight: 700;
  color: #eff8ff;
}

.prp-meta-strip svg {
  color: var(--sky-light);
}

.prp-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.95rem;
}

.prp-hero-stage {
  perspective: 1500px;
}

.prp-hero-card {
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

.prp-shield-plate {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 1.35rem;
  border-radius: 22px;
  margin-bottom: 1.25rem;
  background: radial-gradient(75% 65% at 50% 45%, rgba(127, 224, 255, 0.34), rgba(0, 29, 74, 0.58));
  border: 1px solid rgba(127, 224, 255, 0.32);
  transform: translateZ(34px);
}

.prp-shield-brand {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.prp-shield-logo {
  height: 62px;
  width: auto;
  object-fit: contain;
  filter: drop-shadow(0 10px 12px rgba(0, 0, 0, 0.45));
}

.prp-shield-brand strong {
  display: block;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.18rem;
  color: #ffffff;
}

.prp-shield-brand small {
  display: block;
  color: var(--ice);
  font-size: 0.84rem;
}

.prp-shield-emblem {
  flex: none;
  width: 62px;
  height: 62px;
  border-radius: 18px;
  display: grid;
  place-items: center;
  color: #ffffff;
  background: linear-gradient(180deg, #38c6ff, #0052b4);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.65), 0 4px 0 #002b6b, 0 12px 18px rgba(0, 0, 0, 0.35);
}

.prp-metrics-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.85rem;
  transform: translateZ(20px);
}

.prp-metric-box {
  padding: 0.95rem 0.9rem;
  border-radius: 18px;
  background: rgba(0, 18, 51, 0.62);
  border: 1px solid rgba(56, 198, 255, 0.28);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 3px 0 #001438;
}

.prp-metric-val {
  display: block;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.7rem;
  line-height: 1.15;
  color: #7fe0ff;
}

.prp-metric-label {
  display: block;
  margin-top: 0.2rem;
  font-weight: 700;
  font-size: 0.92rem;
  color: #ffffff;
}

.prp-metric-note {
  display: block;
  margin-top: 0.2rem;
  font-size: 0.78rem;
  line-height: 1.5;
  color: var(--ice);
}

.prp-jump-wrap {
  margin-top: 2.75rem;
  padding: 0.75rem;
  border-radius: 22px;
  background: rgba(0, 18, 51, 0.65);
  border: 1px solid rgba(56, 198, 255, 0.25);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 14px 28px rgba(0, 0, 0, 0.35);
}

.prp-jump-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.prp-jump-link {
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

.prp-jump-link:hover {
  color: #ffffff;
  transform: translateY(-2px);
  background: linear-gradient(180deg, #2f8dff, #0052b4);
  border-color: rgba(127, 224, 255, 0.6);
}

.prp-summary-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

.prp-summary-card {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding: 1.45rem 1.25rem;
  border-radius: 26px;
  background: linear-gradient(155deg, #1248a3 0%, #072863 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.3);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.4),
    0 2px 0 #003f8c,
    0 4px 0 #002b6b,
    0 20px 30px rgba(0, 0, 0, 0.42);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.28s ease;
}

.prp-summary-card:hover {
  transform: translateY(-6px);
  border-color: rgba(56, 198, 255, 0.88);
}

.prp-summary-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
}

.prp-summary-tag {
  padding: 0.24rem 0.72rem;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  color: #001d4a;
  background: #7fe0ff;
}

.prp-summary-card h3 {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.15rem;
  line-height: 1.35;
}

.prp-summary-card p {
  margin: 0;
  color: var(--ice);
  font-size: 0.93rem;
  line-height: 1.85;
}

.prp-search-shell {
  max-width: 680px;
  margin: 0 auto 2.25rem;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 1rem;
  border-radius: 20px;
  background: rgba(0, 18, 51, 0.72);
  border: 1px solid rgba(127, 224, 255, 0.35);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.16), 0 4px 0 #001538, 0 16px 28px rgba(0, 0, 0, 0.36);
}

.prp-search-input {
  flex: 1;
  min-width: 0;
  border: 0;
  background: transparent;
  color: #ffffff;
  font: 700 0.98rem/1.4 var(--font-body), sans-serif;
}

.prp-search-input::placeholder {
  color: rgba(214, 236, 255, 0.62);
}

.prp-search-clear {
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 1px solid rgba(127, 224, 255, 0.35);
  display: grid;
  place-items: center;
  cursor: pointer;
  color: #ffffff;
  background: rgba(0, 82, 180, 0.45);
}

.prp-clauses-layout {
  display: grid;
  grid-template-columns: 300px minmax(0, 1fr);
  gap: 1.75rem;
  align-items: start;
}

.prp-toc-box {
  position: sticky;
  top: 106px;
  padding: 1.25rem;
  border-radius: 26px;
  background: linear-gradient(160deg, rgba(16, 66, 150, 0.8), rgba(4, 27, 71, 0.96));
  border: 1px solid rgba(127, 224, 255, 0.32);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.38), 0 4px 0 #002052, 0 22px 36px rgba(0, 0, 0, 0.42);
}

.prp-toc-title {
  margin: 0 0 0.9rem;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.15rem;
  color: #7fe0ff;
}

.prp-toc-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.48rem;
}

.prp-toc-link {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.58rem 0.75rem;
  border-radius: 13px;
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 700;
  color: var(--ice);
  background: rgba(0, 18, 51, 0.45);
  border: 1px solid rgba(127, 224, 255, 0.14);
  transition: transform 0.2s ease, background 0.2s ease, color 0.2s ease;
}

.prp-toc-link:hover {
  color: #ffffff;
  transform: translateX(-4px);
  background: linear-gradient(180deg, #2f8dff, #0052b4);
  border-color: rgba(127, 224, 255, 0.55);
}

.prp-toc-num {
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  font-family: var(--font-display), sans-serif;
  font-size: 0.8rem;
  color: #ffffff;
  background: rgba(56, 198, 255, 0.24);
}

.prp-clauses-stack {
  display: grid;
  gap: 1.35rem;
}

.prp-clause-card {
  scroll-margin-top: 108px;
  border-radius: 28px;
  padding: clamp(1.35rem, 3vw, 2.1rem);
  background: linear-gradient(160deg, rgba(16, 66, 150, 0.82) 0%, rgba(7, 40, 99, 0.92) 55%, rgba(4, 27, 71, 0.96) 100%);
  border: 1px solid rgba(127, 224, 255, 0.34);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.42),
    0 2px 0 #003f8c,
    0 4px 0 #002b6b,
    0 24px 38px rgba(0, 0, 0, 0.44);
}

.prp-clause-head {
  display: flex;
  align-items: center;
  gap: 0.95rem;
  margin-bottom: 1rem;
}

.prp-clause-num {
  font-size: 0.8rem;
  font-weight: 700;
  color: #7fe0ff;
}

.prp-clause-head h3 {
  margin: 0.12rem 0 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.25rem, 2.2vw, 1.6rem);
  line-height: 1.3;
  color: #ffffff;
}

.prp-clause-summary {
  margin: 0 0 1rem;
  padding: 0.78rem 1rem;
  border-radius: 15px;
  background: rgba(0, 168, 243, 0.16);
  border: 1px solid rgba(127, 224, 255, 0.32);
  font-size: 0.95rem;
  font-weight: 700;
  color: #eff8ff;
  line-height: 1.75;
}

.prp-clause-p {
  margin: 0 0 0.9rem;
  color: #e6f4ff;
  font-size: 0.99rem;
  line-height: 1.95;
  text-wrap: pretty;
}

.prp-clause-list {
  list-style: none;
  margin: 1rem 0 0;
  padding: 0;
  display: grid;
  gap: 0.65rem;
}

.prp-clause-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.62rem;
  padding: 0.72rem 0.9rem;
  border-radius: 14px;
  background: rgba(0, 18, 51, 0.56);
  border: 1px solid rgba(56, 198, 255, 0.22);
  color: #eff8ff;
  font-size: 0.93rem;
  line-height: 1.75;
}

.prp-clause-list svg {
  flex: none;
  margin-top: 0.18rem;
  color: var(--sky-light);
}

.prp-empty-box {
  padding: 2.5rem 1.5rem;
  text-align: center;
  border-radius: 26px;
  background: rgba(0, 18, 51, 0.65);
  border: 1px solid rgba(127, 224, 255, 0.28);
  color: var(--ice);
}

.prp-table-shell {
  border-radius: 28px;
  padding: 10px;
  background: linear-gradient(155deg, #1652b5 0%, #082b6e 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.36);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.42), 0 5px 0 #002b6b, 0 26px 42px rgba(0, 0, 0, 0.48);
}

.prp-table-scroll {
  overflow-x: auto;
  border-radius: 18px;
  background: #00163a;
  border: 1px solid rgba(127, 224, 255, 0.22);
}

.prp-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 720px;
  text-align: right;
}

.prp-table th,
.prp-table td {
  padding: 1rem 1.1rem;
  border-bottom: 1px solid rgba(56, 198, 255, 0.16);
  vertical-align: top;
  font-size: 0.94rem;
  line-height: 1.7;
}

.prp-table thead th {
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1rem;
  color: #ffffff;
  background: linear-gradient(180deg, #0b337d 0%, #062254 100%);
}

.prp-table tbody tr:last-child td {
  border-bottom: 0;
}

.prp-table td:first-child {
  font-weight: 700;
  color: #ffffff;
}

.prp-table td:nth-child(2) {
  color: var(--ice);
}

.prp-table td:nth-child(3) {
  color: #eff8ff;
  background: rgba(0, 168, 243, 0.08);
}

.prp-table td:nth-child(4) {
  color: #7fe0ff;
  font-weight: 700;
}

.prp-rights-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1.25rem;
}

.prp-right-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 1.1rem;
  padding: 1.5rem 1.35rem;
  border-radius: 26px;
  background: linear-gradient(155deg, #134ca6 0%, #072863 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.34);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.42), 0 4px 0 #002b6b, 0 22px 34px rgba(0, 0, 0, 0.44);
}

.prp-right-top {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.prp-right-sub {
  display: block;
  font-size: 0.82rem;
  font-weight: 700;
  color: #7fe0ff;
}

.prp-right-card h3 {
  margin: 0.1rem 0 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.2rem;
}

.prp-right-card p {
  margin: 0;
  color: var(--ice);
  font-size: 0.95rem;
  line-height: 1.85;
}

.prp-right-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  width: fit-content;
  padding: 0.68rem 1.2rem;
  border-radius: 14px;
  text-decoration: none;
  color: #ffffff;
  font: 800 0.92rem/1.2 var(--font-display), var(--font-body), sans-serif;
  background: linear-gradient(180deg, #38c6ff, #0052b4);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.52), 0 3px 0 #002b6b;
  transition: transform 0.2s ease, filter 0.2s ease;
}

.prp-right-link:hover {
  transform: translateY(-2px);
  filter: brightness(1.08);
}

.prp-faq-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  align-items: start;
}

.prp-faq-item {
  border-radius: 22px;
  overflow: hidden;
  background: linear-gradient(155deg, rgba(16, 66, 150, 0.78), rgba(4, 27, 71, 0.95));
  border: 1px solid rgba(127, 224, 255, 0.28);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 4px 0 #002052;
  transition: border-color 0.25s ease;
}

.prp-faq-item[data-open="true"] {
  border-color: rgba(56, 198, 255, 0.82);
}

.prp-faq-btn {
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

.prp-faq-chev {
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

.prp-faq-item[data-open="true"] .prp-faq-chev {
  transform: rotate(180deg);
  background: linear-gradient(180deg, #38c6ff, #0052b4);
}

.prp-faq-body {
  padding: 0 1.2rem 1.2rem;
  color: var(--ice);
  font-size: 0.95rem;
  line-height: 1.9;
}

.prp-final-cta {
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

.prp-final-cta h2 {
  margin: 0.85rem auto 0.75rem;
  max-width: 680px;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.85rem, 3.8vw, 2.85rem);
  line-height: 1.25;
  text-wrap: balance;
}

.prp-final-cta p {
  margin: 0 auto 1.75rem;
  max-width: 640px;
  color: var(--ice);
  font-size: 1.04rem;
  line-height: 1.9;
}

.prp-final-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.95rem;
}

@media (max-width: 1120px) {
  .prp-summary-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .prp-clauses-layout {
    grid-template-columns: 1fr;
  }

  .prp-toc-box {
    position: static;
  }

  .prp-toc-list {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 1024px) {
  .prp-hero-grid,
  .prp-rights-grid,
  .prp-faq-grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 680px) {
  .prp-hero {
    padding-top: 6.75rem;
    padding-bottom: 3rem;
  }

  .prp-summary-grid,
  .prp-metrics-grid,
  .prp-toc-list {
    grid-template-columns: 1fr;
  }

  .prp-shield-plate {
    flex-direction: column;
    text-align: center;
  }

  .prp-shield-brand {
    flex-direction: column;
  }

  .prp-hero-actions,
  .prp-final-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .prp-btn,
  .prp-right-link {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .prp * {
    animation: none !important;
    transition: none !important;
  }

  .prp-hero-card {
    transform: none !important;
  }
}
`;

export default function PrivacyPolicyClient() {
  const [query, setQuery] = useState("");
  const [openFaqId, setOpenFaqId] = useState<string>(PRIVACY_FAQS[0].id);
  const heroCardRef = useRef<HTMLDivElement>(null);
  const tiltRafRef = useRef(0);

  const filteredClauses = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRIVACY_CLAUSES;
    return PRIVACY_CLAUSES.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
        c.bullets.some((b) => b.toLowerCase().includes(q))
    );
  }, [query]);

  useEffect(() => () => cancelAnimationFrame(tiltRafRef.current), []);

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
      className={`prp ${display.variable} ${body.variable}`}
      dir="rtl"
      lang="ar"
    >
      <style dangerouslySetInnerHTML={{ __html: PRIVACY_PAGE_CSS }} />

      <section className="prp-hero" aria-labelledby="privacy-hero-h1">
        <div className="prp-hero-floor" aria-hidden="true" />

        <div className="prp-container">
          <nav className="prp-breadcrumb" aria-label="مسار التنقل">
            <Link href="/" title="العودة إلى الصفحة الرئيسية - لغة البيت">
              الرئيسية
            </Link>
            <CaretLeft size={14} weight="bold" aria-hidden="true" />
            <span aria-current="page">سياسة الخصوصية</span>
          </nav>

          <div className="prp-hero-grid">
            <div>
              <span className="prp-pill">
                <i aria-hidden="true" />
                <span>آخر تحديث: {PRIVACY_CONTACT.lastUpdatedDisplay} · متوافق مع PDPL</span>
              </span>

              <h1 id="privacy-hero-h1" className="prp-h1">
                سياسة الخصوصية وحماية بيانات عملاء لغة البيت
              </h1>

              <p className="prp-hero-sub">
                خصوصية منزلك وبياناتك الشخصية أولوية قصوى لدينا. توضح هذه الوثيقة
                بكل شفافية البيانات التي نتعامل معها عند طلب خدماتنا المنزلية
                وكيف نحميها وحقوقك النظامية الكاملة في الاطلاع أو التعديل أو
                الحذف الفوري.
              </p>

              <ul className="prp-meta-strip">
                <li>
                  <ShieldCheck size={18} weight="duotone" aria-hidden="true" />
                  <span>سرية كاملة لمواقع المنازل والصور</span>
                </li>
                <li>
                  <LockKey size={18} weight="duotone" aria-hidden="true" />
                  <span>بدون تسجيل حساب أو بيانات بنكية</span>
                </li>
                <li>
                  <Scales size={18} weight="duotone" aria-hidden="true" />
                  <span>النطاق: {PRIVACY_CONTACT.jurisdiction}</span>
                </li>
              </ul>

              <div className="prp-hero-actions">
                <a
                  href={buildPrivacyWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="التواصل مع مسؤول الخصوصية عبر واتساب - لغة البيت"
                  className="prp-btn"
                >
                  <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
                  <span>تواصل مع مسؤول الخصوصية</span>
                </a>
                <a
                  href="#user-rights"
                  title="الانتقال إلى مركز حقوق بياناتك"
                  className="prp-btn prp-btn-blue"
                >
                  <Key size={20} weight="duotone" aria-hidden="true" />
                  <span>إدارة حقوق بياناتك</span>
                </a>
              </div>
            </div>

            <div className="prp-hero-stage">
              <div
                ref={heroCardRef}
                className="prp-hero-card"
                onPointerMove={onHeroCardMove}
                onPointerLeave={onHeroCardLeave}
              >
                <div className="prp-shield-plate">
                  <div className="prp-shield-brand">
                    <Image
                      src={PRIVACY_CONTACT.logoPath}
                      alt="شعار شركة لغة البيت للخدمات المنزلية"
                      title="شعار شركة لغة البيت للخدمات المنزلية"
                      width={160}
                      height={100}
                      priority
                      className="prp-shield-logo"
                    />
                    <div>
                      <strong>ميثاق حماية الخصوصية</strong>
                      <small>{PRIVACY_CONTACT.legalName}</small>
                    </div>
                  </div>
                  <span className="prp-shield-emblem" aria-hidden="true">
                    <Fingerprint size={34} weight="duotone" />
                  </span>
                </div>

                <div className="prp-metrics-grid">
                  {PRIVACY_HERO_METRICS.map((metric) => (
                    <div key={metric.label} className="prp-metric-box">
                      <span className="prp-metric-val">{metric.value}</span>
                      <span className="prp-metric-label">{metric.label}</span>
                      <span className="prp-metric-note">{metric.note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <nav className="prp-jump-wrap" aria-label="أقسام سياسة الخصوصية">
            <ul className="prp-jump-list">
              {PRIVACY_JUMP_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    title={`الانتقال إلى قسم ${item.label}`}
                    className="prp-jump-link"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section
        id="quick-summary"
        className="prp-section"
        aria-labelledby="privacy-summary-h2"
      >
        <div className="prp-container">
          <header className="prp-section-head">
            <span className="prp-pill">
              <ShieldCheck size={17} weight="duotone" aria-hidden="true" />
              <span>الخلاصة السريعة</span>
            </span>
            <h2 id="privacy-summary-h2" className="prp-h2">
              التزاماتنا الأربعة تجاه خصوصيتك
            </h2>
            <div className="prp-bar" aria-hidden="true" />
            <p className="prp-lead">
              صممنا سياسة الخصوصية بلغة عربية واضحة ومباشرة بدون شروط غامضة
              لتعرف بدقة كيف نحمي بياناتك من اللحظة الأولى.
            </p>
          </header>

          <div className="prp-summary-grid">
            {PRIVACY_SUMMARY_CARDS.map((card) => (
              <article key={card.id} className="prp-summary-card">
                <div className="prp-summary-top">
                  <span className="prp-icon-badge">
                    {renderPrivacyIcon(card.icon, 24)}
                  </span>
                  <span className="prp-summary-tag">{card.badge}</span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="clauses"
        className="prp-section"
        aria-labelledby="privacy-clauses-h2"
      >
        <div className="prp-container">
          <header className="prp-section-head">
            <span className="prp-pill">
              <FileText size={17} weight="duotone" aria-hidden="true" />
              <span>الوثيقة الكاملة</span>
            </span>
            <h2 id="privacy-clauses-h2" className="prp-h2">
              بنود سياسة الخصوصية بالتفصيل
            </h2>
            <div className="prp-bar" aria-hidden="true" />
            <p className="prp-lead">
              يمكنك تصفح البنود التسعة بالكامل أو البحث مباشرة عن أي مصطلح مثل
              واتساب أو الحذف أو الضمان.
            </p>
          </header>

          <div className="prp-search-shell">
            <MagnifyingGlass size={22} weight="bold" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث داخل بنود سياسة الخصوصية (مثلاً: واتساب، الصور، الحذف، الضمان)..."
              aria-label="البحث داخل بنود سياسة الخصوصية"
              className="prp-search-input"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                title="مسح البحث"
                aria-label="مسح البحث"
                className="prp-search-clear"
              >
                <X size={16} weight="bold" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="prp-clauses-layout">
            <aside className="prp-toc-box" aria-label="فهرس بنود السياسة">
              <h3 className="prp-toc-title">فهرس البنود ({PRIVACY_CLAUSES.length})</h3>
              <ul className="prp-toc-list">
                {PRIVACY_CLAUSES.map((clause) => (
                  <li key={clause.id}>
                    <a
                      href={`#${clause.id}`}
                      title={`البند ${clause.number}: ${clause.title}`}
                      className="prp-toc-link"
                    >
                      <span className="prp-toc-num">{clause.number}</span>
                      <span>{clause.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="prp-clauses-stack">
              {filteredClauses.length === 0 ? (
                <div className="prp-empty-box">
                  لا توجد بنود مطابقة لعبارة البحث الحالية. جرّب كلمة أخرى أو
                  امسح البحث لعرض جميع البنود.
                </div>
              ) : (
                filteredClauses.map((clause) => (
                  <article
                    key={clause.id}
                    id={clause.id}
                    className="prp-clause-card"
                  >
                    <div className="prp-clause-head">
                      <span className="prp-icon-badge">
                        {renderPrivacyIcon(clause.icon, 24)}
                      </span>
                      <div>
                        <span className="prp-clause-num">البند {clause.number}</span>
                        <h3>{clause.title}</h3>
                      </div>
                    </div>

                    <p className="prp-clause-summary">{clause.summary}</p>

                    {clause.paragraphs.map((p) => (
                      <p key={p} className="prp-clause-p">
                        {p}
                      </p>
                    ))}

                    <ul className="prp-clause-list">
                      {clause.bullets.map((bullet) => (
                        <li key={bullet}>
                          <CheckCircle
                            size={19}
                            weight="duotone"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        id="data-matrix"
        className="prp-section"
        aria-labelledby="privacy-matrix-h2"
      >
        <div className="prp-container">
          <header className="prp-section-head">
            <span className="prp-pill">
              <Database size={17} weight="duotone" aria-hidden="true" />
              <span>مصفوفة الشفافية</span>
            </span>
            <h2 id="privacy-matrix-h2" className="prp-h2">
              كيف نتعامل مع كل نوع من البيانات؟
            </h2>
            <div className="prp-bar" aria-hidden="true" />
          </header>

          <div className="prp-table-shell">
            <div className="prp-table-scroll">
              <table className="prp-table">
                <thead>
                  <tr>
                    <th scope="col">نوع البيانات</th>
                    <th scope="col">سبب الاستخدام</th>
                    <th scope="col">أسلوب الحماية</th>
                    <th scope="col">المشاركة مع الغير</th>
                  </tr>
                </thead>
                <tbody>
                  {DATA_TRANSPARENCY_MATRIX.map((row) => (
                    <tr key={row.dataType}>
                      <td>{row.dataType}</td>
                      <td>{row.purpose}</td>
                      <td>{row.protection}</td>
                      <td>{row.sharing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section
        id="user-rights"
        className="prp-section"
        aria-labelledby="privacy-rights-h2"
      >
        <div className="prp-container">
          <header className="prp-section-head">
            <span className="prp-pill">
              <UserCheck size={17} weight="duotone" aria-hidden="true" />
              <span>مركز حقوق بياناتك</span>
            </span>
            <h2 id="privacy-rights-h2" className="prp-h2">
              مارس حقوقك النظامية بضغطة واحدة
            </h2>
            <div className="prp-bar" aria-hidden="true" />
            <p className="prp-lead">
              اختر الإجراء الذي ترغب به ليتم توجيهك برسالة جاهزة ومباشرة إلى
              مسؤول الخصوصية وخدمة العملاء.
            </p>
          </header>

          <div className="prp-rights-grid">
            {USER_RIGHTS.map((right, index) => (
              <article key={right.id} className="prp-right-card">
                <div>
                  <div className="prp-right-top">
                    <span className="prp-icon-badge" aria-hidden="true">
                      {index === 0 && <Eye size={24} weight="duotone" />}
                      {index === 1 && <UserCheck size={24} weight="duotone" />}
                      {index === 2 && <Trash size={24} weight="duotone" />}
                      {index === 3 && <LockKey size={24} weight="duotone" />}
                    </span>
                    <div>
                      <span className="prp-right-sub">{right.subtitle}</span>
                      <h3>{right.title}</h3>
                    </div>
                  </div>
                  <p style={{ marginTop: "0.9rem" }}>{right.description}</p>
                </div>

                <a
                  href={buildPrivacyWhatsAppUrl(right.whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`${right.title} عبر واتساب - لغة البيت`}
                  className="prp-right-link"
                >
                  <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
                  <span>إرسال الطلب عبر واتساب</span>
                  <ArrowLeft size={16} weight="bold" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="privacy-faq"
        className="prp-section"
        aria-labelledby="privacy-faq-h2"
      >
        <div className="prp-container">
          <header className="prp-section-head">
            <span className="prp-pill">
              <SealCheck size={17} weight="duotone" aria-hidden="true" />
              <span>إجابات صريحة</span>
            </span>
            <h2 id="privacy-faq-h2" className="prp-h2">
              الأسئلة الشائعة حول الخصوصية والأمان
            </h2>
            <div className="prp-bar" aria-hidden="true" />
          </header>

          <div className="prp-faq-grid">
            {PRIVACY_FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <article
                  key={faq.id}
                  data-open={isOpen}
                  className="prp-faq-item"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`pfaq-panel-${faq.id}`}
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="prp-faq-btn"
                  >
                    <span>{faq.question}</span>
                    <span className="prp-faq-chev" aria-hidden="true">
                      <CaretDown size={18} weight="bold" />
                    </span>
                  </button>
                  {isOpen && (
                    <div id={`pfaq-panel-${faq.id}`} className="prp-faq-body">
                      {faq.answer}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section
        id="privacy-contact"
        className="prp-section"
        aria-labelledby="privacy-cta-h2"
      >
        <div className="prp-container">
          <div className="prp-final-cta">
            <span className="prp-pill">
              <i aria-hidden="true" />
              <span>قنوات التواصل الرسمية لطلبات الخصوصية</span>
            </span>
            <h2 id="privacy-cta-h2">
              هل لديك أي استفسار بخصوص حماية بياناتك الشخصية؟
            </h2>
            <p>
              فريق خدمة العملاء ومسؤول الخصوصية في شركة لغة البيت جاهز للرد على
              استفساراتك ومعالجة طلبات الاطلاع أو التعديل أو الحذف بسرعة وشفافية
              كاملة.
            </p>
            <div className="prp-final-actions">
              <a
                href={buildPrivacyWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                title="تواصل مع مسؤول الخصوصية عبر واتساب - لغة البيت"
                className="prp-btn"
              >
                <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
                <span>مراسلة واتساب فورية</span>
              </a>
              <a
                href={`tel:${PRIVACY_CONTACT.phoneE164}`}
                title={`اتصال مباشر على ${PRIVACY_CONTACT.phoneDisplay}`}
                className="prp-btn prp-btn-blue"
              >
                <PhoneCall size={22} weight="duotone" aria-hidden="true" />
                <span className="prp-num">{PRIVACY_CONTACT.phoneDisplay}</span>
              </a>
              <Link
                href="/about-us"
                title="تعرف على شركة لغة البيت - من نحن"
                className="prp-btn prp-btn-blue"
              >
                <span>من نحن</span>
                <ArrowLeft size={18} weight="bold" aria-hidden="true" />
              </Link>
              <Link
                href="/contact-us"
                title="صفحة اتصل بنا - لغة البيت"
                className="prp-btn prp-btn-blue"
              >
                <span>اتصل بنا</span>
                <ArrowLeft size={18} weight="bold" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}