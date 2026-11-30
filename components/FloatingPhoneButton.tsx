"use client";

import { PhoneCall } from "@phosphor-icons/react";
import { SERVICE_PHONE_DISPLAY, SERVICE_PHONE_E164 } from "@/data/services";

const FLOATING_PHONE_CSS = `
.fpb-wrap {
  position: fixed;
  bottom: 1.35rem;
  left: 1.35rem;
  z-index: 999;
  direction: rtl;
}

.fpb-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.72rem 1.15rem 0.72rem 1.25rem;
  border-radius: 999px;
  text-decoration: none;
  color: #ffffff;
  border: 1px solid rgba(168, 232, 255, 0.75);
  background: linear-gradient(180deg, #38c6ff 0%, #0077d4 52%, #0047a3 100%);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.65),
    inset 0 -3px 6px rgba(0, 18, 51, 0.35),
    0 4px 0 #002b6b,
    0 14px 28px rgba(0, 18, 51, 0.58);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), filter 0.22s ease;
}

.fpb-btn:hover {
  transform: translateY(-4px) scale(1.02);
  filter: brightness(1.08);
}

.fpb-btn:active {
  transform: translateY(1px);
}

.fpb-btn:focus-visible {
  outline: 3px solid #7fe0ff;
  outline-offset: 4px;
}

.fpb-icon-ring {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex: none;
  background: linear-gradient(180deg, #ffffff 0%, #d6ecff 100%);
  color: #0047a3;
  box-shadow:
    inset 0 1px 0 #ffffff,
    0 2px 6px rgba(0, 18, 51, 0.35);
}

.fpb-icon-ring::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 999px;
  border: 2px solid rgba(127, 224, 255, 0.65);
  animation: fpb-pulse 2.2s ease-out infinite;
  pointer-events: none;
}

.fpb-text {
  display: flex;
  flex-direction: column;
  line-height: 1.2;
}

.fpb-label {
  font-size: 0.72rem;
  font-weight: 700;
  color: #dff4ff;
}

.fpb-number {
  direction: ltr;
  unicode-bidi: isolate;
  font-size: 0.98rem;
  font-weight: 800;
  letter-spacing: 0.02em;
  color: #ffffff;
  text-shadow: 0 1px 2px rgba(0, 18, 51, 0.45);
}

@keyframes fpb-pulse {
  0% {
    transform: scale(0.95);
    opacity: 0.85;
  }
  70% {
    transform: scale(1.32);
    opacity: 0;
  }
  100% {
    transform: scale(1.32);
    opacity: 0;
  }
}

@media (max-width: 640px) {
  .fpb-wrap {
    bottom: 1rem;
    left: 1rem;
  }

  .fpb-btn {
    padding: 0.62rem 0.95rem 0.62rem 1.05rem;
    gap: 0.5rem;
  }

  .fpb-icon-ring {
    width: 34px;
    height: 34px;
  }

  .fpb-label {
    font-size: 0.68rem;
  }

  .fpb-number {
    font-size: 0.88rem;
  }
}
`;

export default function FloatingPhoneButton() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: FLOATING_PHONE_CSS }} />
      <div className="fpb-wrap">
        <a
          href={`tel:${SERVICE_PHONE_E164}`}
          aria-label={`اتصال مباشر على ${SERVICE_PHONE_DISPLAY}`}
          title={`اتصل الآن على ${SERVICE_PHONE_DISPLAY} - شركة لغة البيت`}
          className="fpb-btn"
        >
          <span className="fpb-icon-ring" aria-hidden="true">
            <PhoneCall size={20} weight="fill" />
          </span>
          <span className="fpb-text">
            <span className="fpb-label">اتصال مباشر</span>
            <span className="fpb-number">{SERVICE_PHONE_DISPLAY}</span>
          </span>
        </a>
      </div>
    </>
  );
}