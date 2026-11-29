"use client";

import { useEffect, useRef } from "react";

export default function AmbientBackground() {
  const parallaxLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

    if (prefersReducedMotion || !hasFinePointer) {
      return;
    }

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;

    const handlePointerMove = (event: PointerEvent) => {
      const normalizedX = event.clientX / window.innerWidth - 0.5;
      const normalizedY = event.clientY / window.innerHeight - 0.5;
      targetX = normalizedX * -24;
      targetY = normalizedY * -18;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;

      if (parallaxLayerRef.current) {
        parallaxLayerRef.current.style.transform = `translate3d(${currentX.toFixed(
          2
        )}px, ${currentY.toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FFFFFF]"
    >
      {/* Layer 1: Flat Architectural Blueprint Grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-55"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="albayt-blueprint-grid"
            width="64"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 64 0 L 0 0 0 64"
              fill="none"
              stroke="#D6ECFF"
              strokeWidth="1"
            />
            <path
              d="M 60 0 L 64 0 L 64 4 M 0 60 L 0 64 L 4 64"
              fill="none"
              stroke="#00A8F3"
              strokeWidth="1"
              strokeOpacity="0.35"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#albayt-blueprint-grid)" />
      </svg>

      {/* Layer 2: Precision Electronic Scan Line */}
      <div className="ambient-scan-beam absolute inset-x-0 top-0 h-20">
        <div className="h-[1.5px] w-full bg-[#00A8F3]/40" />
        <div className="h-12 w-full bg-[#EFF8FF]/45" />
      </div>

      {/* Layer 3: Interactive Parallax Field */}
      <div
        ref={parallaxLayerRef}
        className="absolute inset-0 will-change-transform"
      >
        {/* Sonar Node 1 (Top Right) */}
        <div className="absolute top-[12%] right-[8%] h-72 w-72 sm:h-96 sm:w-96">
          <span className="ambient-sonar-ring absolute inset-0 rounded-full border border-[#00A8F3]/45" />
          <span className="ambient-sonar-ring ambient-delay-2 absolute inset-0 rounded-full border border-[#0052B4]/30" />
          <span className="ambient-sonar-ring ambient-delay-4 absolute inset-0 rounded-full border border-[#38C6FF]/40" />
          <span className="ambient-node-pulse absolute top-1/2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00A8F3]" />
        </div>

        {/* Sonar Node 2 (Bottom Left) */}
        <div className="absolute bottom-[10%] left-[6%] h-64 w-64 sm:h-80 sm:w-80">
          <span className="ambient-sonar-ring ambient-delay-1 absolute inset-0 rounded-full border border-[#0052B4]/35" />
          <span className="ambient-sonar-ring ambient-delay-3 absolute inset-0 rounded-full border border-[#00A8F3]/35" />
          <span className="ambient-node-pulse ambient-delay-2 absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0052B4]" />
        </div>

        {/* Floating Architectural Roof & 4-Pane Window Wireframe */}
        <svg
          viewBox="0 0 220 180"
          fill="none"
          className="ambient-float-primary absolute top-[18%] left-[7%] w-40 text-[#002B6B]/14 sm:w-56"
        >
          <path
            d="M24 96L110 28L196 96"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M44 96L110 44L176 96"
            stroke="#00A8F3"
            strokeOpacity="0.45"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="92"
            y="84"
            width="14"
            height="14"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="114"
            y="84"
            width="14"
            height="14"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="92"
            y="106"
            width="14"
            height="14"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect
            x="114"
            y="106"
            width="14"
            height="14"
            rx="2"
            stroke="currentColor"
            strokeWidth="2"
          />
          <path
            d="M48 148C82 134 138 134 172 148"
            stroke="#0052B4"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>

        {/* Floating Water Droplet & Pipe Flow Schematic */}
        <svg
          viewBox="0 0 180 200"
          fill="none"
          className="ambient-float-secondary absolute right-[6%] bottom-[16%] w-32 text-[#0052B4]/16 sm:w-44"
        >
          <path
            d="M90 18C90 18 34 84 34 124C34 155 59 180 90 180C121 180 146 155 146 124C146 84 90 18 90 18Z"
            stroke="#00A8F3"
            strokeOpacity="0.45"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M90 48C90 48 54 94 54 122C54 142 70 158 90 158"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="90"
            cy="124"
            r="8"
            stroke="#002B6B"
            strokeOpacity="0.3"
            strokeWidth="2"
          />
          <path
            d="M16 124H34M146 124H164"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
        </svg>

        {/* Floating Technical Calibration Crosshairs */}
        <svg
          viewBox="0 0 120 120"
          fill="none"
          className="ambient-float-secondary ambient-delay-2 absolute top-[54%] left-[18%] hidden w-24 text-[#00A8F3]/35 lg:block"
        >
          <circle
            cx="60"
            cy="60"
            r="42"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          <circle
            cx="60"
            cy="60"
            r="18"
            stroke="#002B6B"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
          <path
            d="M60 6V26M60 94V114M6 60H26M94 60H114"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>

        <svg
          viewBox="0 0 120 120"
          fill="none"
          className="ambient-float-primary ambient-delay-3 absolute top-[44%] right-[16%] hidden w-20 text-[#002B6B]/18 lg:block"
        >
          <rect
            x="18"
            y="18"
            width="84"
            height="84"
            rx="16"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="34"
            y="34"
            width="52"
            height="52"
            rx="8"
            stroke="#00A8F3"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <circle cx="60" cy="60" r="4" fill="#00A8F3" fillOpacity="0.55" />
        </svg>
      </div>
    </div>
  );
}