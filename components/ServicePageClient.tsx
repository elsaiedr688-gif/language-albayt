"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { Baloo_Bhaijaan_2, Tajawal } from "next/font/google";
import {
  ArrowLeft,
  CaretDown,
  CaretLeft,
  CheckCircle,
  Cpu,
  Gauge,
  PhoneCall,
  SealCheck,
  ShieldCheck,
  Sparkle,
  WhatsappLogo,
  Wrench,
} from "@phosphor-icons/react";
import type { ServiceData } from "@/data/services/types";
import { JAZAN_LINE } from "@/data/contactLines";
import { postsForService } from "@/data/blogOverrides";
import {
  SERVICE_PHONE_DISPLAY,
  SERVICE_PHONE_E164,
  buildServiceWhatsAppUrl,
} from "@/data/services";

const display = Baloo_Bhaijaan_2({
  subsets: ["arabic"],
  weight: ["600", "800"],
  variable: "--font-display",
  display: "swap",
});

const body = Tajawal({
  subsets: ["arabic"],
  weight: ["500", "700"],
  variable: "--font-body",
  display: "swap",
});

const SERVICE_PAGE_CSS = `
.svp {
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
  background: linear-gradient(180deg, #002b6b 0%, #001d4a 38%, #001233 74%, #001d4a 100%);
}

.svp *,
.svp *::before,
.svp *::after {
  box-sizing: border-box;
}

.svp a:focus-visible,
.svp button:focus-visible {
  outline: 3px solid var(--sky-light);
  outline-offset: 4px;
}

.svp-container {
  position: relative;
  width: 100%;
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: clamp(1rem, 4.5vw, 3rem);
}

.svp-section {
  position: relative;
  padding-block: clamp(3.5rem, 6.5vw, 5.25rem);
  border-top: 1px solid rgba(56, 198, 255, 0.14);
}

.svp-section-head {
  text-align: center;
  max-width: 720px;
  margin: 0 auto clamp(2rem, 4vw, 3rem);
}

.svp-pill {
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

.svp-pill i {
  width: 0.52rem;
  height: 0.52rem;
  border-radius: 50%;
  background: var(--wa);
  box-shadow: 0 0 0 4px rgba(37, 211, 102, 0.25);
}

.svp-h2 {
  margin: 0.85rem 0 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(2rem, 4.4vw, 3.25rem);
  line-height: 1.18;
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

.svp-bar {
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

.svp-lead {
  margin: 0;
  color: var(--ice);
  font-size: clamp(1rem, 1.4vw, 1.12rem);
  line-height: 1.9;
  text-wrap: pretty;
}

.svp-btn {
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

.svp-btn::after {
  content: "";
  position: absolute;
  inset: 2px 2px 52% 2px;
  border-radius: 16px 16px 40% 40%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.38), rgba(255, 255, 255, 0));
  pointer-events: none;
}

.svp-btn:hover {
  transform: translateY(-3px);
  filter: brightness(1.06);
}

.svp-btn:active {
  transform: translateY(4px);
}

.svp-btn-blue {
  --face-top: #38c6ff;
  --face-bot: #0052b4;
  --edge: #003f8c;
  --edge-deep: #002b6b;
}

.svp-num {
  direction: ltr;
  unicode-bidi: isolate;
}

.svp-hero {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: 7.75rem 0 4rem;
  background:
    radial-gradient(52% 45% at 24% 40%, rgba(0, 168, 243, 0.3), transparent 70%),
    radial-gradient(45% 45% at 88% 85%, rgba(0, 82, 180, 0.45), transparent 70%),
    linear-gradient(160deg, #002b6b 0%, #001d4a 58%, #001233 100%);
}

.svp-hero-floor {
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

.svp-breadcrumb {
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

.svp-breadcrumb a {
  color: #ffffff;
  text-decoration: none;
  transition: color 0.2s ease;
}

.svp-breadcrumb a:hover {
  color: var(--sky-light);
}

.svp-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(0, 0.92fr);
  gap: clamp(2rem, 4.5vw, 4rem);
  align-items: center;
}

.svp-h1 {
  margin: 1rem 0 0.75rem;
  max-width: 720px;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(2.35rem, 4.8vw, 3.85rem);
  line-height: 1.16;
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

.svp-hero-sub {
  max-width: 680px;
  margin: 0 0 1.5rem;
  color: var(--ice);
  font-size: clamp(1.02rem, 1.45vw, 1.14rem);
  line-height: 1.95;
  text-wrap: pretty;
}

.svp-highlights {
  list-style: none;
  margin: 0 0 1.85rem;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.7rem;
}

.svp-highlights li {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.65rem 0.85rem;
  border-radius: 14px;
  font-size: 0.92rem;
  font-weight: 700;
  color: #eff8ff;
  background: rgba(0, 18, 51, 0.58);
  border: 1px solid rgba(56, 198, 255, 0.24);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14);
}

.svp-highlights svg {
  flex: none;
  color: var(--sky-light);
}

.svp-hero-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.95rem;
}

.svp-hero-stage {
  perspective: 1500px;
}

.svp-hero-card {
  position: relative;
  border-radius: 32px;
  padding: 12px;
  transform-style: preserve-3d;
  will-change: transform;
  transform: rotateY(calc(var(--tx, 0) * 12deg)) rotateX(calc(var(--ty, 0) * -9deg));
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
  background: linear-gradient(155deg, #38c6ff 0%, #0052b4 48%, #002b6b 100%);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.55),
    0 1px 0 #0052b4,
    0 2px 0 #003f8c,
    0 3px 0 #003f8c,
    0 4px 0 #002b6b,
    0 5px 0 #002b6b,
    0 6px 0 #001d4a,
    0 34px 54px rgba(0, 0, 0, 0.55),
    0 0 56px rgba(0, 168, 243, 0.32);
}

.svp-hero-media {
  position: relative;
  border-radius: 22px;
  overflow: hidden;
  background: #001233;
  border: 1px solid rgba(127, 224, 255, 0.35);
}

.svp-hero-img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 11;
  object-fit: cover;
}

.svp-hero-video {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 11;
  object-fit: cover;
  pointer-events: none;
}

.svp-hero-caption {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.75rem;
  padding: 1rem 1.15rem;
  background: linear-gradient(180deg, #0a2a6b 0%, #041b47 100%);
  border-top: 1px solid rgba(127, 224, 255, 0.24);
}

.svp-hero-caption strong {
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.08rem;
  color: #ffffff;
}

.svp-hero-caption span {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.85rem;
  font-weight: 700;
  color: #7fe0ff;
}

.svp-jump-wrap {
  margin-top: 2.75rem;
  padding: 0.75rem;
  border-radius: 22px;
  background: rgba(0, 18, 51, 0.65);
  border: 1px solid rgba(56, 198, 255, 0.25);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.14), 0 14px 28px rgba(0, 0, 0, 0.35);
}

.svp-jump-list {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.svp-jump-link {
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

.svp-jump-link:hover {
  color: #ffffff;
  transform: translateY(-2px);
  background: linear-gradient(180deg, #2f8dff, #0052b4);
  border-color: rgba(127, 224, 255, 0.6);
}

.svp-gallery {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}

.svp-gallery-item {
  margin: 0;
  flex: 0 1 calc(33.333% - 0.7rem);
  overflow: hidden;
  border-radius: 22px;
  background: #001d4a;
  border: 1px solid rgba(127, 224, 255, 0.34);
}

.svp-gallery-item img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 4 / 5;
  object-fit: cover;
}

.svp-gallery-item figcaption {
  padding: 0.8rem 1rem;
  font-size: 0.95rem;
  font-weight: 700;
  line-height: 1.6;
  color: #d6ecff;
}

@media (max-width: 640px) {
  .svp-gallery {
    gap: 0.7rem;
  }

  .svp-gallery-item {
    flex-basis: calc(50% - 0.35rem);
  }
}

.svp-article-grid {
  display: grid;
  gap: 1.5rem;
}

.svp-article-card {
  border-radius: 28px;
  padding: clamp(1.5rem, 3.2vw, 2.35rem);
  background: linear-gradient(160deg, rgba(16, 66, 150, 0.84) 0%, rgba(7, 40, 99, 0.92) 55%, rgba(4, 27, 71, 0.96) 100%);
  border: 1px solid rgba(127, 224, 255, 0.34);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.42),
    0 2px 0 #003f8c,
    0 4px 0 #002b6b,
    0 26px 42px rgba(0, 0, 0, 0.45);
}

.svp-article-card h2 {
  margin: 0 0 1rem;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.45rem, 2.5vw, 1.95rem);
  line-height: 1.3;
  color: #7fe0ff;
}

.svp-article-card p {
  margin: 0 0 0.95rem;
  color: #e6f4ff;
  font-size: 1.02rem;
  line-height: 2;
  text-wrap: pretty;
}

.svp-article-card p:last-of-type {
  margin-bottom: 0;
}

.svp-article-bullets {
  list-style: none;
  margin: 1.2rem 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.svp-article-bullets li {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  padding: 0.78rem 0.95rem;
  border-radius: 15px;
  background: rgba(0, 18, 51, 0.56);
  border: 1px solid rgba(56, 198, 255, 0.22);
  color: #eff8ff;
  font-size: 0.94rem;
  line-height: 1.75;
}

.svp-article-bullets svg {
  flex: none;
  margin-top: 0.18rem;
  color: var(--sky-light);
}

.svp-steps-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.25rem;
}

.svp-step-card {
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  padding: 1.45rem 1.25rem;
  border-radius: 26px;
  background: linear-gradient(155deg, #134ca6 0%, #072863 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.32);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.42),
    0 2px 0 #003f8c,
    0 4px 0 #002b6b,
    0 20px 32px rgba(0, 0, 0, 0.44);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.25s ease;
}

.svp-step-card:hover {
  transform: translateY(-6px);
  border-color: rgba(56, 198, 255, 0.88);
}

.svp-step-badge {
  width: 50px;
  height: 50px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.25rem;
  color: #ffffff;
  background: linear-gradient(180deg, #38c6ff, #0052b4);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.6), 0 3px 0 #002b6b;
}

.svp-step-card h3 {
  margin: 0;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.15rem;
  line-height: 1.35;
}

.svp-step-card p {
  margin: 0;
  color: var(--ice);
  font-size: 0.94rem;
  line-height: 1.85;
}

.svp-table-shell {
  border-radius: 28px;
  padding: 10px;
  background: linear-gradient(155deg, #1652b5 0%, #082b6e 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.36);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.42), 0 5px 0 #002b6b, 0 26px 42px rgba(0, 0, 0, 0.48);
}

.svp-table-scroll {
  overflow-x: auto;
  border-radius: 18px;
  background: #00163a;
  border: 1px solid rgba(127, 224, 255, 0.22);
}

.svp-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 640px;
  text-align: right;
}

.svp-table th,
.svp-table td {
  padding: 1rem 1.15rem;
  border-bottom: 1px solid rgba(56, 198, 255, 0.16);
  vertical-align: top;
  font-size: 0.94rem;
  line-height: 1.7;
}

.svp-table thead th {
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.02rem;
  color: #ffffff;
  background: linear-gradient(180deg, #0b337d 0%, #062254 100%);
}

.svp-table tbody tr:last-child td {
  border-bottom: 0;
}

.svp-table td:first-child {
  font-weight: 700;
  color: #ffffff;
  width: 24%;
}

.svp-table td:nth-child(2) {
  color: #eff8ff;
  background: rgba(0, 168, 243, 0.08);
  font-weight: 700;
}

.svp-table td:nth-child(3) {
  color: rgba(214, 236, 255, 0.72);
}

.svp-faq-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
  align-items: start;
}

.svp-faq-item {
  border-radius: 22px;
  overflow: hidden;
  background: linear-gradient(155deg, rgba(16, 66, 150, 0.78), rgba(4, 27, 71, 0.95));
  border: 1px solid rgba(127, 224, 255, 0.28);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 4px 0 #002052;
  transition: border-color 0.25s ease;
}

.svp-faq-item[data-open="true"] {
  border-color: rgba(56, 198, 255, 0.82);
}

.svp-faq-btn {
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

.svp-faq-chev {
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

.svp-faq-item[data-open="true"] .svp-faq-chev {
  transform: rotate(180deg);
  background: linear-gradient(180deg, #38c6ff, #0052b4);
}

.svp-faq-body {
  padding: 0 1.2rem 1.2rem;
  color: var(--ice);
  font-size: 0.95rem;
  line-height: 1.9;
}

.svp-related-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
}

.svp-related-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.9rem;
  padding: 1.25rem;
  border-radius: 24px;
  text-decoration: none;
  color: #ffffff;
  background: linear-gradient(155deg, #104296 0%, #072863 55%, #041b47 100%);
  border: 1px solid rgba(127, 224, 255, 0.32);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4), 0 4px 0 #002b6b, 0 20px 30px rgba(0, 0, 0, 0.42);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.28s ease;
}

.svp-related-card:hover {
  transform: translateY(-6px);
  border-color: rgba(56, 198, 255, 0.9);
}

.svp-related-img-box {
  border-radius: 16px;
  overflow: hidden;
  background: #001233;
  border: 1px solid rgba(127, 224, 255, 0.25);
}

.svp-related-img {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.svp-related-card h3 {
  margin: 0.2rem 0 0.35rem;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: 1.15rem;
}

.svp-related-card p {
  margin: 0;
  color: var(--ice);
  font-size: 0.9rem;
  line-height: 1.75;
}

.svp-related-more {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding-top: 0.7rem;
  border-top: 1px solid rgba(127, 224, 255, 0.18);
  font-size: 0.9rem;
  font-weight: 700;
  color: #7fe0ff;
}

.svp-final-cta {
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

.svp-final-cta h2 {
  margin: 0.85rem auto 0.75rem;
  max-width: 680px;
  font-family: var(--font-display), sans-serif;
  font-weight: 800;
  font-size: clamp(1.85rem, 3.8vw, 2.75rem);
  line-height: 1.25;
  text-wrap: balance;
}

.svp-final-cta p {
  margin: 0 auto 1.75rem;
  max-width: 640px;
  color: var(--ice);
  font-size: 1.04rem;
  line-height: 1.9;
}

.svp-final-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.95rem;
}

@media (max-width: 1100px) {
  .svp-steps-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 1024px) {
  .svp-hero-grid,
  .svp-faq-grid {
    grid-template-columns: 1fr;
  }

  .svp-related-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .svp-hero {
    padding-top: 6.75rem;
    padding-bottom: 3rem;
  }

  .svp-highlights,
  .svp-article-bullets,
  .svp-steps-grid,
  .svp-related-grid {
    grid-template-columns: 1fr;
  }

  .svp-hero-actions,
  .svp-final-actions {
    flex-direction: column;
    align-items: stretch;
  }

  .svp-btn {
    width: 100%;
  }
}

@media (prefers-reduced-motion: reduce) {
  .svp * {
    animation: none !important;
    transition: none !important;
  }

  .svp-hero-card {
    transform: none !important;
  }
}
`;

export default function ServicePageClient({
  service,
  relatedServices,
}: {
  service: ServiceData;
  relatedServices: ServiceData[];
}) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const rafRef = useRef(0);

  const whatsappUrl = buildServiceWhatsAppUrl(service.whatsappMessage);
  const posts = postsForService(`/our-services/${service.slug}`);
  const areaLabel = service.cities?.join(" و") ?? "الرياض والمنطقة الشرقية";
  const jazanLink = service.cities?.includes(JAZAN_LINE.area) && (
    <a
      href={`tel:${JAZAN_LINE.e164}`}
      title={`اتصال مباشر بفرع جازان على ${JAZAN_LINE.display}`}
      className="svp-btn svp-btn-blue"
    >
      <PhoneCall size={22} weight="duotone" aria-hidden="true" />
      <span>جازان</span>
      <span className="svp-num">{JAZAN_LINE.display}</span>
    </a>
  );

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    vid.muted = true;
    vid.defaultMuted = true;

    const tryPlay = () => {
      if (vid.paused) {
        vid.play().catch(() => {});
      }
    };

    tryPlay();
    vid.addEventListener("canplay", tryPlay);
    window.addEventListener("pointerdown", tryPlay, { once: true, passive: true });
    window.addEventListener("scroll", tryPlay, { once: true, passive: true });

    return () => {
      vid.removeEventListener("canplay", tryPlay);
      window.removeEventListener("pointerdown", tryPlay);
      window.removeEventListener("scroll", tryPlay);
    };
  }, [service.heroVideo]);

  const onCardMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || rafRef.current) return;
    const { clientX, clientY } = e;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const el = cardRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--tx", String((clientX - r.left) / r.width - 0.5));
      el.style.setProperty("--ty", String((clientY - r.top) / r.height - 0.5));
    });
  };

  const onCardLeave = () => {
    cardRef.current?.style.setProperty("--tx", "0");
    cardRef.current?.style.setProperty("--ty", "0");
  };

  return (
    <main
      id="main-content"
      className={`svp ${display.variable} ${body.variable}`}
      dir="rtl"
      lang="ar"
    >
      <style dangerouslySetInnerHTML={{ __html: SERVICE_PAGE_CSS }} />

      <section className="svp-hero" aria-labelledby="service-hero-h1">
        <div className="svp-hero-floor" aria-hidden="true" />

        <div className="svp-container">
          <nav className="svp-breadcrumb" aria-label="مسار التنقل">
            <Link href="/" title="العودة إلى الصفحة الرئيسية - لغة البيت">
              الرئيسية
            </Link>
            <CaretLeft size={14} weight="bold" aria-hidden="true" />
            <Link href="/#services" title="جميع خدمات شركة لغة البيت">
              خدماتنا
            </Link>
            <CaretLeft size={14} weight="bold" aria-hidden="true" />
            <span aria-current="page">{service.shortTitle}</span>
          </nav>

          <div className="svp-hero-grid">
            <div>
              <span className="svp-pill">
                <i aria-hidden="true" />
                <span>{service.badge}</span>
              </span>

              <h1 id="service-hero-h1" className="svp-h1">
                {service.title}
              </h1>

              <p className="svp-hero-sub">{service.heroLead}</p>

              <ul className="svp-highlights">
                {service.highlights.map((item) => (
                  <li key={item}>
                    <CheckCircle size={19} weight="duotone" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="svp-hero-actions">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`طلب خدمة ${service.shortTitle} عبر واتساب - لغة البيت`}
                  className="svp-btn"
                >
                  <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
                  <span>اطلب الخدمة عبر واتساب</span>
                </a>
                <a
                  href={`tel:${SERVICE_PHONE_E164}`}
                  title={`اتصال مباشر على ${SERVICE_PHONE_DISPLAY}`}
                  className="svp-btn svp-btn-blue"
                >
                  <PhoneCall size={22} weight="duotone" aria-hidden="true" />
                  <span className="svp-num">{SERVICE_PHONE_DISPLAY}</span>
                </a>
                {jazanLink}
              </div>
            </div>

            <div className="svp-hero-stage">
              <div
                ref={cardRef}
                className="svp-hero-card"
                onPointerMove={onCardMove}
                onPointerLeave={onCardLeave}
              >
                <div className="svp-hero-media">
                  {service.heroVideo ? (
                    <video
                      ref={videoRef}
                      src={encodeURI(service.heroVideo)}
                      poster={encodeURI(service.image)}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      aria-label={service.imageAlt}
                      className="svp-hero-video"
                    />
                  ) : (
                    <Image
                      src={encodeURI(service.image)}
                      alt={service.imageAlt}
                      title={`${service.title} | لغة البيت`}
                      width={840}
                      height={580}
                      priority
                      className="svp-hero-img"
                    />
                  )}
                  <div className="svp-hero-caption">
                    <strong>{service.shortTitle}</strong>
                    <span>
                      <ShieldCheck size={18} weight="duotone" aria-hidden="true" />
                      {service.noWarranty ? "لغة البيت" : "مع الضمان · لغة البيت"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <nav className="svp-jump-wrap" aria-label="أقسام صفحة الخدمة">
            <ul className="svp-jump-list">
              <li>
                <a
                  href="#service-details"
                  title={`تفاصيل ${service.shortTitle}`}
                  className="svp-jump-link"
                >
                  تفاصيل الخدمة
                </a>
              </li>
              <li>
                <a
                  href="#service-steps"
                  title={`خطوات تنفيذ ${service.shortTitle}`}
                  className="svp-jump-link"
                >
                  خطوات التنفيذ
                </a>
              </li>
              {service.comparison.length > 0 && (
              <li>
                <a
                  href="#service-comparison"
                  title={`لماذا تختار لغة البيت لخدمة ${service.shortTitle}`}
                  className="svp-jump-link"
                >
                  المقارنة والجودة
                </a>
              </li>
              )}
              <li>
                <a
                  href="#service-faq"
                  title={`الأسئلة الشائعة حول ${service.shortTitle}`}
                  className="svp-jump-link"
                >
                  الأسئلة الشائعة
                </a>
              </li>
              {relatedServices.length > 0 && (
                <li>
                  <a
                    href="#related-services"
                    title="خدمات أخرى من لغة البيت"
                    className="svp-jump-link"
                  >
                    خدمات ذات صلة
                  </a>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </section>

      <section
        id="service-details"
        className="svp-section"
        aria-label={`تفاصيل ${service.shortTitle}`}
      >
        <div className="svp-container">
          <div className="svp-article-grid">
            {service.sections.map((section) => (
              <article key={section.heading} className="svp-article-card">
                <h2>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="svp-article-bullets">
                    {section.bullets.map((bullet) => (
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
                )}
                {section.links?.map((link) => (
                  <p key={link.href}>
                    <Link
                      href={link.href}
                      className="font-bold text-[#7fe0ff] underline"
                    >
                      {link.label}
                    </Link>
                  </p>
                ))}
              </article>
            ))}
            {posts.length > 0 && (
              <article className="svp-article-card">
                <h2>مقالات تفيدك قبل الحجز</h2>
                {posts.map((post) => (
                  <p key={post.href}>
                    <Link
                      href={post.href}
                      className="font-bold text-[#7fe0ff] underline"
                    >
                      {post.title}
                    </Link>
                  </p>
                ))}
              </article>
            )}
          </div>
        </div>
      </section>

      {service.gallery && service.gallery.length > 0 && (
        <section className="svp-section" aria-labelledby="service-gallery-h2">
          <div className="svp-container">
            <header className="svp-section-head">
              <h2 id="service-gallery-h2" className="svp-h2">
                صور من أعمالنا
              </h2>
              <div className="svp-bar" aria-hidden="true" />
            </header>
            <div className="svp-gallery">
              {service.gallery.map((photo) => (
                <figure key={photo.src} className="svp-gallery-item">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 640px) 50vw, 360px"
                  />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        id="service-steps"
        className="svp-section"
        aria-labelledby="service-steps-h2"
      >
        <div className="svp-container">
          <header className="svp-section-head">
            <span className="svp-pill">
              <Gauge size={17} weight="duotone" aria-hidden="true" />
              <span>آلية التنفيذ الميداني</span>
            </span>
            <h2 id="service-steps-h2" className="svp-h2">
              خطوات تنفيذ {service.shortTitle} في لغة البيت
            </h2>
            <div className="svp-bar" aria-hidden="true" />
          </header>

          <div className="svp-steps-grid">
            {service.steps.map((step) => (
              <article key={step.number} className="svp-step-card">
                <span className="svp-step-badge">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {service.comparison.length > 0 && (
      <section
        id="service-comparison"
        className="svp-section"
        aria-labelledby="service-compare-h2"
      >
        <div className="svp-container">
          <header className="svp-section-head">
            <span className="svp-pill">
              <Cpu size={17} weight="duotone" aria-hidden="true" />
              <span>الفرق في الجودة والنتيجة</span>
            </span>
            <h2 id="service-compare-h2" className="svp-h2">
              لماذا تختار لغة البيت لخدمة {service.shortTitle}؟
            </h2>
            <div className="svp-bar" aria-hidden="true" />
          </header>

          <div className="svp-table-shell">
            <div className="svp-table-scroll">
              <table className="svp-table">
                <thead>
                  <tr>
                    <th scope="col">معيار المقارنة</th>
                    <th scope="col">شركة لغة البيت</th>
                    <th scope="col">الطرق التقليدية</th>
                  </tr>
                </thead>
                <tbody>
                  {service.comparison.map((row) => (
                    <tr key={row.criterion}>
                      <td>{row.criterion}</td>
                      <td>{row.albayt}</td>
                      <td>{row.traditional}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
      )}

      <section
        id="service-faq"
        className="svp-section"
        aria-labelledby="service-faq-h2"
      >
        <div className="svp-container">
          <header className="svp-section-head">
            <span className="svp-pill">
              <SealCheck size={17} weight="duotone" aria-hidden="true" />
              <span>إجابات واضحة ومباشرة</span>
            </span>
            <h2 id="service-faq-h2" className="svp-h2">
              الأسئلة الشائعة حول {service.shortTitle}
            </h2>
            <div className="svp-bar" aria-hidden="true" />
          </header>

          <div className="svp-faq-grid">
            {service.faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <article
                  key={faq.question}
                  data-open={isOpen}
                  className="svp-faq-item"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`sfaq-panel-${index}`}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                    className="svp-faq-btn"
                  >
                    <span>{faq.question}</span>
                    <span className="svp-faq-chev" aria-hidden="true">
                      <CaretDown size={18} weight="bold" />
                    </span>
                  </button>
                  {isOpen && (
                    <div id={`sfaq-panel-${index}`} className="svp-faq-body">
                      {faq.answer}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section
          id="related-services"
          className="svp-section"
          aria-labelledby="related-services-h2"
        >
          <div className="svp-container">
            <header className="svp-section-head">
              <span className="svp-pill">
                <Wrench size={17} weight="duotone" aria-hidden="true" />
                <span>خدمات مكملة لمنزلك</span>
              </span>
              <h2 id="related-services-h2" className="svp-h2">
                خدمات أخرى من شركة لغة البيت
              </h2>
              <div className="svp-bar" aria-hidden="true" />
            </header>

            <div className="svp-related-grid">
              {relatedServices.map((item) => (
                <Link
                  key={item.slug}
                  href={`/our-services/${encodeURI(item.slug)}`}
                  title={`${item.title} - لغة البيت`}
                  className="svp-related-card"
                >
                  <div>
                    <div className="svp-related-img-box">
                      <Image
                        src={encodeURI(item.image)}
                        alt={item.imageAlt}
                        title={`${item.title} | لغة البيت`}
                        width={520}
                        height={325}
                        className="svp-related-img"
                      />
                    </div>
                    <h3>{item.shortTitle}</h3>
                    <p>{item.heroLead}</p>
                  </div>
                  <span className="svp-related-more">
                    <span>استعرض تفاصيل الخدمة</span>
                    <ArrowLeft size={16} weight="bold" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="svp-section" aria-labelledby="service-cta-h2">
        <div className="svp-container">
          <div className="svp-final-cta">
            <span className="svp-pill">
              <Sparkle size={17} weight="duotone" aria-hidden="true" />
              <span>جاهزون لخدمتك في {areaLabel}</span>
            </span>
            <h2 id="service-cta-h2">
              احجز خدمة {service.shortTitle} الآن
              {service.noWarranty ? "" : " بأفضل سعر وضمان"}
            </h2>
            <p>
              تواصل مباشرة مع فريق شركة لغة البيت لحجز موعد فوري أو الحصول على
              استشارة فنية مجانية قبل البدء بدون أي رسوم إضافية.
            </p>
            <div className="svp-final-actions">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`احجز ${service.shortTitle} عبر واتساب - لغة البيت`}
                className="svp-btn"
              >
                <WhatsappLogo size={22} weight="fill" aria-hidden="true" />
                <span>احجز عبر واتساب الآن</span>
              </a>
              <a
                href={`tel:${SERVICE_PHONE_E164}`}
                title={`اتصال مباشر على ${SERVICE_PHONE_DISPLAY}`}
                className="svp-btn svp-btn-blue"
              >
                <PhoneCall size={22} weight="duotone" aria-hidden="true" />
                <span className="svp-num">{SERVICE_PHONE_DISPLAY}</span>
              </a>
              {jazanLink}
              <Link
                href="/contact-us"
                title="صفحة اتصل بنا - لغة البيت"
                className="svp-btn svp-btn-blue"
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