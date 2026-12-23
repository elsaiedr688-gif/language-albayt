"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowDown, ArrowLeft, Play, WhatsappLogo, X } from "@phosphor-icons/react";

const WHATSAPP_ACCOUNTS = [
  {
    id: "hero-wa-1",
    title: "خدمة العملاء — الخط الأول",
    subtitle: "رد فوري واستفسارات الحجز",
    href:
      "https://wa.me/966504461815?text=" +
      encodeURIComponent("السلام عليكم، أريد الاستفسار عن خدمات لغة البيت"),
  },
  {
    id: "hero-wa-2",
    title: "خدمة العملاء — الخط الثاني",
    subtitle: "الدعم الفني ومتابعة الطلبات",
    href:
      "https://wa.me/966536764310?text=" +
      encodeURIComponent("السلام عليكم، أريد الاستفسار عن خدمات لغة البيت"),
  },
];

const HERO_STYLES = `
.albayt-hero-wrap {
  --navy-900: #001d4a;
  --navy-700: #002b6b;
  --royal: #0052b4;
  --sky: #00a8f3;
  --sky-light: #38c6ff;
  --ice: #d6ecff;
  --wa: #25d366;
  --wa-dark: #128c4a;
  --wa-deep: #0b5d33;

  font-family: var(--font-arabic), system-ui, sans-serif;
  background: var(--navy-900);
  color: #ffffff;
  overflow-x: clip;
  position: relative;
}

.albayt-hero-wrap *,
.albayt-hero-wrap *::before,
.albayt-hero-wrap *::after {
  box-sizing: border-box;
}

.albayt-hero-section {
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  isolation: isolate;
  display: flex;
  align-items: center;
  padding: 7.5rem clamp(1.25rem, 5vw, 4rem) 5rem;
  background:
    radial-gradient(55% 48% at 24% 48%, rgba(0, 168, 243, 0.28), transparent 70%),
    radial-gradient(45% 45% at 88% 85%, rgba(0, 82, 180, 0.45), transparent 70%),
    linear-gradient(160deg, #002b6b 0%, #001d4a 60%, #001233 100%);
}

.albayt-hero-floor {
  position: absolute;
  inset: auto -20% -14% -20%;
  height: 52%;
  z-index: -1;
  pointer-events: none;
  background:
    linear-gradient(rgba(0, 168, 243, 0.28) 1px, transparent 1px) 0 0 / 64px 64px,
    linear-gradient(90deg, rgba(0, 168, 243, 0.28) 1px, transparent 1px) 0 0 / 64px 64px;
  transform: perspective(900px) rotateX(68deg);
  transform-origin: 50% 100%;
  mask-image: linear-gradient(to top, #000 12%, transparent 88%);
  -webkit-mask-image: linear-gradient(to top, #000 12%, transparent 88%);
}

.albayt-hero-inner {
  position: relative;
  width: 100%;
  max-width: 1320px;
  margin-inline: auto;
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  align-items: center;
  gap: clamp(2rem, 4.5vw, 4.5rem);
}

.albayt-hero-copy-perspective {
  position: relative;
  z-index: 30;
  perspective: 1200px;
}

.albayt-hero-copy {
  transform-style: preserve-3d;
  transform: rotateY(calc(var(--mx, 0) * -3deg)) rotateX(calc(var(--my, 0) * 2.5deg));
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.albayt-hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.45rem 1rem;
  border-radius: 999px;
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--ice);
  border: 1px solid rgba(56, 198, 255, 0.3);
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.14), rgba(255, 255, 255, 0.04));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 8px 18px rgba(0, 0, 0, 0.3);
  transform: translateZ(20px);
}

.albayt-hero-tag i {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: var(--wa);
  box-shadow: 0 0 0 4px rgba(37, 211, 102, 0.25);
}

.albayt-hero-title {
  margin: 1.1rem 0 0.4rem;
  font-family: var(--font-arabic), sans-serif;
  font-weight: 800;
  font-size: clamp(3rem, 5.6vw, 5.2rem);
  line-height: 1.08;
  color: #eff8ff;
  transform: translateZ(50px);
  text-shadow:
    0 2px 0 #00a8f3,
    0 5px 0 #003f8c,
    0 14px 24px rgba(0, 0, 0, 0.55);
}

.albayt-hero-title-services {
  display: block;
  margin-top: 0.9rem;
  font-size: clamp(1.35rem, 2.3vw, 2rem);
  line-height: 1.4;
  text-shadow: 0 3px 0 rgba(0, 29, 74, 0.8), 0 8px 16px rgba(0, 0, 0, 0.35);
}

.albayt-hero-lead {
  margin: 0 0 0.75rem;
  font-size: clamp(1.2rem, 2vw, 1.65rem);
  font-weight: 700;
  color: #ffffff;
  transform: translateZ(35px);
  text-shadow: 0 3px 0 rgba(0, 29, 74, 0.8), 0 8px 16px rgba(0, 0, 0, 0.35);
}

.albayt-hero-sub {
  max-width: 34rem;
  margin: 0 0 2rem;
  color: var(--ice);
  font-size: 1.05rem;
  line-height: 1.85;
  transform: translateZ(20px);
}

.albayt-hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  align-items: center;
  transform: translateZ(40px);
}

.albayt-hero-wa-wrap {
  position: relative;
  display: inline-block;
}

.albayt-hero-wa-menu {
  position: absolute;
  top: calc(100% + 0.85rem);
  right: 0;
  width: 285px;
  padding: 0.85rem;
  border-radius: 22px;
  z-index: 60;
  text-align: right;
  background: linear-gradient(165deg, #002b6b 0%, #001d4a 60%, #001233 100%);
  border: 1px solid rgba(56, 198, 255, 0.45);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.25),
    0 6px 0 #001233,
    0 22px 40px rgba(0, 0, 0, 0.68),
    0 0 32px rgba(0, 168, 243, 0.25);
  transform-origin: top right;
  transition:
    opacity 0.24s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
    visibility 0.24s;
}

.albayt-hero-wa-menu[data-open="false"] {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: perspective(700px) rotateX(14deg) translateY(-8px) scale(0.95);
}

.albayt-hero-wa-menu[data-open="true"] {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: perspective(700px) rotateX(0deg) translateY(0) scale(1);
}

.albayt-hero-wa-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.1rem 0.25rem 0.6rem;
  margin-bottom: 0.6rem;
  border-bottom: 1px solid rgba(56, 198, 255, 0.22);
}

.albayt-hero-wa-head span {
  font-size: 0.85rem;
  font-weight: 800;
  color: #7fe0ff;
}

.albayt-hero-wa-close {
  width: 28px;
  height: 28px;
  border-radius: 999px;
  border: 1px solid rgba(56, 198, 255, 0.3);
  background: rgba(0, 18, 51, 0.7);
  color: #d6ecff;
  display: grid;
  place-items: center;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.albayt-hero-wa-close:hover {
  background: #0052b4;
  color: #ffffff;
}

.albayt-hero-wa-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.albayt-hero-wa-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.65rem;
  padding: 0.72rem 0.85rem;
  border-radius: 16px;
  text-decoration: none;
  color: #ffffff;
  border: 1px solid rgba(114, 245, 165, 0.45);
  background: linear-gradient(180deg, #163d66 0%, #0b2749 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    0 4px 0 #05162d,
    0 10px 18px rgba(0, 0, 0, 0.38);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s, filter 0.2s;
}

.albayt-hero-wa-item:hover {
  transform: translateY(-2px);
  border-color: #4cf08c;
  filter: brightness(1.08);
}

.albayt-hero-wa-item:active {
  transform: translateY(2px);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.15),
    0 2px 0 #05162d;
}

.albayt-hero-wa-left {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.albayt-hero-wa-badge {
  width: 36px;
  height: 36px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  flex: none;
  color: #ffffff;
  background: linear-gradient(180deg, #4cf08c 0%, #1fb457 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    0 3px 0 #0b5d33;
}

.albayt-hero-wa-txt {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.albayt-hero-wa-txt strong {
  font-size: 0.86rem;
  font-weight: 800;
  color: #ffffff;
}

.albayt-hero-wa-txt small {
  font-size: 0.72rem;
  font-weight: 600;
  color: #bfe6ff;
}

.albayt-hero-btn {
  --face-top: #4cf08c;
  --face-bot: #1fb457;
  --edge: var(--wa-dark);
  --edge-deep: var(--wa-deep);
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  padding: 0.95rem 1.75rem;
  border: none;
  border-radius: 18px;
  text-decoration: none;
  cursor: pointer;
  font: 800 1.12rem/1.2 var(--font-arabic), sans-serif;
  color: #ffffff;
  background: linear-gradient(180deg, var(--face-top), var(--face-bot));
  text-shadow: 0 2px 0 rgba(0, 0, 0, 0.25);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.6),
    inset 0 -3px 6px rgba(0, 0, 0, 0.18),
    0 1px 0 var(--edge),
    0 2px 0 var(--edge),
    0 3px 0 var(--edge),
    0 4px 0 var(--edge),
    0 5px 0 var(--edge-deep),
    0 6px 0 var(--edge-deep),
    0 16px 22px rgba(0, 0, 0, 0.4),
    0 0 28px rgba(37, 211, 102, 0.3);
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.2s ease, filter 0.2s;
}

.albayt-hero-btn::after {
  content: "";
  position: absolute;
  inset: 2px 2px 52% 2px;
  border-radius: 16px 16px 40% 40%;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.38), rgba(255, 255, 255, 0));
  pointer-events: none;
}

.albayt-hero-btn:hover {
  transform: translateY(-3px);
  filter: brightness(1.06);
}

.albayt-hero-btn:active {
  transform: translateY(5px);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.4),
    inset 0 -2px 4px rgba(0, 0, 0, 0.2),
    0 1px 0 var(--edge),
    0 2px 0 var(--edge-deep),
    0 6px 10px rgba(0, 0, 0, 0.45);
}

.albayt-hero-btn:focus-visible {
  outline: 3px solid var(--sky-light);
  outline-offset: 4px;
}

.albayt-hero-pulse::before {
  content: "";
  position: absolute;
  inset: -6px;
  border-radius: 24px;
  border: 2px solid rgba(37, 211, 102, 0.65);
  animation: albaytHeroPulse 2.4s cubic-bezier(0.22, 1, 0.36, 1) infinite;
  pointer-events: none;
}

@keyframes albaytHeroPulse {
  0% {
    transform: scale(0.96);
    opacity: 0.85;
  }
  100% {
    transform: scale(1.16);
    opacity: 0;
  }
}

.albayt-hero-alt {
  --face-top: #38c6ff;
  --face-bot: #0052b4;
  --edge: #003f8c;
  --edge-deep: #002b6b;
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.45),
    inset 0 -3px 6px rgba(0, 0, 0, 0.2),
    0 1px 0 var(--edge),
    0 2px 0 var(--edge),
    0 3px 0 var(--edge),
    0 4px 0 var(--edge),
    0 5px 0 var(--edge-deep),
    0 6px 0 var(--edge-deep),
    0 16px 22px rgba(0, 0, 0, 0.4),
    0 0 26px rgba(0, 168, 243, 0.3);
}

.albayt-hero-video-wrap {
  position: relative;
  z-index: 10;
  width: 100%;
  perspective: 1500px;
}

.albayt-hero-video-glow {
  position: absolute;
  inset: -12% -6%;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(0, 168, 243, 0.34), transparent 68%);
  pointer-events: none;
  z-index: -1;
}

.albayt-hero-frame {
  position: relative;
  width: 100%;
  padding: 10px;
  border-radius: 28px;
  cursor: pointer;
  background: linear-gradient(150deg, #38c6ff, #0052b4 48%, #002b6b);
  transform: rotateY(calc(5deg + var(--mx, 0) * 4deg))
    rotateX(calc(3deg + var(--my, 0) * -3deg));
  transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s ease;
  box-shadow:
    0 1px 0 #003f8c,
    0 2px 0 #003f8c,
    0 3px 0 #003f8c,
    0 4px 0 #002b6b,
    0 5px 0 #002b6b,
    0 6px 0 #001d4a,
    0 30px 46px rgba(0, 0, 0, 0.58),
    0 0 54px rgba(0, 168, 243, 0.32);
}

.albayt-hero-frame:hover {
  transform: rotateY(0deg) rotateX(0deg) translateY(-6px);
  box-shadow:
    0 1px 0 #003f8c,
    0 2px 0 #003f8c,
    0 3px 0 #002b6b,
    0 4px 0 #002b6b,
    0 5px 0 #001d4a,
    0 36px 56px rgba(0, 0, 0, 0.65),
    0 0 68px rgba(0, 168, 243, 0.45);
}

.albayt-hero-video {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: 20px;
  background:
    radial-gradient(65% 65% at 50% 45%, rgba(0, 119, 230, 0.55), rgba(0, 18, 51, 0.96)),
    #001233;
  pointer-events: none;
}

.albayt-hero-play-badge {
  position: absolute;
  inset: 10px;
  border-radius: 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.65rem;
  color: #ffffff;
  font-weight: 800;
  font-size: 0.95rem;
  background: radial-gradient(circle, rgba(0, 29, 74, 0.25), rgba(0, 18, 51, 0.62));
  transition: opacity 0.25s ease;
}

.albayt-hero-play-circle {
  width: 64px;
  height: 64px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: linear-gradient(180deg, #38c6ff, #0052b4);
  border: 2px solid rgba(255, 255, 255, 0.65);
  box-shadow: 0 6px 0 #002b6b, 0 16px 28px rgba(0, 0, 0, 0.55);
}

.albayt-hero-frame::after {
  content: "";
  position: absolute;
  inset: 10px;
  border-radius: 20px;
  pointer-events: none;
  background: linear-gradient(160deg, rgba(255, 255, 255, 0.16), transparent 28%);
}

@media (max-width: 1024px) {
  .albayt-hero-section {
    min-height: auto;
    padding-top: 7rem;
    padding-bottom: 4rem;
  }

  .albayt-hero-inner {
    grid-template-columns: 1fr;
    text-align: center;
    gap: 2.75rem;
  }

  .albayt-hero-sub {
    margin-inline: auto;
  }

  .albayt-hero-actions {
    justify-content: center;
  }

  .albayt-hero-wa-menu {
    right: 50%;
    transform-origin: top center;
  }

  .albayt-hero-wa-menu[data-open="false"] {
    transform: translateX(50%) perspective(700px) rotateX(14deg) translateY(-8px) scale(0.95);
  }

  .albayt-hero-wa-menu[data-open="true"] {
    transform: translateX(50%) perspective(700px) rotateX(0deg) translateY(0) scale(1);
  }

  .albayt-hero-frame {
    max-width: 760px;
    margin-inline: auto;
    transform: rotateX(5deg);
  }
}

@media (max-width: 640px) {
  .albayt-hero-section {
    padding-top: 6.5rem;
    padding-bottom: 3rem;
  }

  .albayt-hero-frame {
    border-radius: 20px;
    padding: 7px;
  }

  .albayt-hero-video,
  .albayt-hero-play-badge,
  .albayt-hero-frame::after {
    border-radius: 14px;
  }

  .albayt-hero-play-badge,
  .albayt-hero-frame::after {
    inset: 7px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .albayt-hero-pulse::before {
    animation: none;
  }

  .albayt-hero-copy,
  .albayt-hero-frame {
    transition: none;
    transform: none;
  }
}
`;

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const waMenuRef = useRef<HTMLDivElement>(null);
  const [waOpen, setWaOpen] = useState(false);
  const [loadVideo, setLoadVideo] = useState(false);

  useEffect(() => {
    const startVideo = () => setLoadVideo(true);

    window.addEventListener("pointerdown", startVideo, { once: true, passive: true });
    window.addEventListener("touchstart", startVideo, { once: true, passive: true });
    window.addEventListener("mousemove", startVideo, { once: true, passive: true });
    window.addEventListener("scroll", startVideo, { once: true, passive: true });
    window.addEventListener("keydown", startVideo, { once: true, passive: true });

    return () => {
      window.removeEventListener("pointerdown", startVideo);
      window.removeEventListener("touchstart", startVideo);
      window.removeEventListener("mousemove", startVideo);
      window.removeEventListener("scroll", startVideo);
      window.removeEventListener("keydown", startVideo);
    };
  }, []);

  useEffect(() => {
    if (!loadVideo) return;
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

    return () => {
      vid.removeEventListener("canplay", tryPlay);
    };
  }, [loadVideo]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (waMenuRef.current && !waMenuRef.current.contains(e.target as Node)) {
        setWaOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setWaOpen(false);
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = heroRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const mx = ((e.clientX - r.left) / r.width - 0.5) * 2;
    const my = ((e.clientY - r.top) / r.height - 0.5) * 2;
    el.style.setProperty("--mx", mx.toFixed(3));
    el.style.setProperty("--my", my.toFixed(3));
  };

  const onLeave = () => {
    heroRef.current?.style.setProperty("--mx", "0");
    heroRef.current?.style.setProperty("--my", "0");
  };

  return (
    <div id="hero" className="albayt-hero-wrap" dir="rtl" lang="ar">
      <style dangerouslySetInnerHTML={{ __html: HERO_STYLES }} />

      <section
        ref={heroRef}
        aria-labelledby="albayt-hero-title"
        className="albayt-hero-section"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <div className="albayt-hero-floor" aria-hidden="true" />

        <div className="albayt-hero-inner">
          <div className="albayt-hero-copy-perspective">
            <div className="albayt-hero-copy">
              <span className="albayt-hero-tag">
                <i aria-hidden="true" /> متاحون الآن في الرياض · خدمة فورية 24 ساعة
              </span>

              <h1 id="albayt-hero-title" className="albayt-hero-title">
                لغة البيت{" "}
                <span className="albayt-hero-title-services">
                  كشف تسربات المياه والعزل والصيانة المنزلية بالرياض
                </span>
              </h1>
              <p className="albayt-hero-lead">كل ما يحتاجه بيتك في مكان واحد</p>
              <p className="albayt-hero-sub">
                كشف تسربات المياه والمسابح بدون تكسير، عوازل مائية، تمديد غاز
                مركزي، مكافحة حشرات، تسليك مجاري، نقل أثاث وتنسيق حدائق مع ضمان
                معتمد على الإصلاح وأحدث الأجهزة الإلكترونية.
              </p>

              <div className="albayt-hero-actions">
                <div ref={waMenuRef} className="albayt-hero-wa-wrap">
                  <button
                    type="button"
                    onClick={() => setWaOpen((prev) => !prev)}
                    aria-expanded={waOpen}
                    aria-controls="hero-whatsapp-menu"
                    title="تواصل واتساب الآن - لغة البيت"
                    className="albayt-hero-btn albayt-hero-pulse"
                  >
                    <WhatsappLogo size={24} weight="fill" aria-hidden="true" />
                    <span>تواصل واتساب الآن</span>
                  </button>

                  <div
                    id="hero-whatsapp-menu"
                    role="dialog"
                    aria-label="اختر خط الواتساب للتواصل"
                    data-open={waOpen ? "true" : "false"}
                    className="albayt-hero-wa-menu"
                  >
                    <div className="albayt-hero-wa-head">
                      <span>اختر خط التواصل عبر واتساب</span>
                      <button
                        type="button"
                        onClick={() => setWaOpen(false)}
                        aria-label="إغلاق القائمة"
                        className="albayt-hero-wa-close"
                      >
                        <X size={15} weight="bold" />
                      </button>
                    </div>

                    <div className="albayt-hero-wa-list">
                      {WHATSAPP_ACCOUNTS.map((item) => (
                        <a
                          key={item.id}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setWaOpen(false)}
                          className="albayt-hero-wa-item"
                        >
                          <span className="albayt-hero-wa-left">
                            <span
                              className="albayt-hero-wa-badge"
                              aria-hidden="true"
                            >
                              <WhatsappLogo size={20} weight="fill" />
                            </span>
                            <span className="albayt-hero-wa-txt">
                              <strong>{item.title}</strong>
                              <small>{item.subtitle}</small>
                            </span>
                          </span>
                          <ArrowLeft
                            size={16}
                            weight="bold"
                            color="#4cf08c"
                            aria-hidden="true"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                <a
                  className="albayt-hero-btn albayt-hero-alt"
                  href="#services"
                  title="شاهد خدماتنا - لغة البيت"
                >
                  <span>شاهد خدماتنا</span>
                  <ArrowDown size={20} weight="bold" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div
            className="albayt-hero-video-wrap"
            role="region"
            aria-label="عرض ميداني لخدمات لغة البيت"
          >
            <div className="albayt-hero-video-glow" aria-hidden="true" />
            <div
              className="albayt-hero-frame"
              onClick={() => setLoadVideo(true)}
            >
              <video
                ref={videoRef}
                className="albayt-hero-video"
                src={loadVideo ? "/hero.mp4" : undefined}
                aria-label="فيديو توضيحي لخدمات شركة لغة البيت"
                autoPlay={loadVideo}
                muted
                loop
                playsInline
                preload="none"
              >
                <track kind="captions" label="العربية" />
              </video>

              {!loadVideo && (
                <div className="albayt-hero-play-badge" aria-hidden="true">
                  <span className="albayt-hero-play-circle">
                    <Play size={28} weight="fill" />
                  </span>
                  <span>عرض ميداني لخدمات لغة البيت</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}