"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, WhatsappLogo, X } from "@phosphor-icons/react";

const WHATSAPP_ACCOUNTS = [
  {
    id: "wa-1",
    title: "خدمة العملاء — الخط الأول",
    subtitle: "رد فوري واستفسارات الحجز",
    href:
      "https://wa.me/966504461815?text=" +
      encodeURIComponent("السلام عليكم، أرغب في الاستفسار عن خدمات شركة لغة البيت."),
  },
  {
    id: "wa-2",
    title: "خدمة العملاء — الخط الثاني",
    subtitle: "الدعم الفني ومتابعة الطلبات",
    href:
      "https://wa.me/966536764310?text=" +
      encodeURIComponent("السلام عليكم، أرغب في الاستفسار عن خدمات شركة لغة البيت."),
  },
];

const FLOATING_WA_CSS = `
.fwa-wrap {
  position: fixed;
  bottom: 1.35rem;
  left: 1.35rem;
  z-index: 999;
  direction: rtl;
}

.fwa-menu {
  position: absolute;
  bottom: calc(100% + 0.85rem);
  left: 0;
  width: 280px;
  padding: 0.85rem;
  border-radius: 22px;
  background: linear-gradient(165deg, #002b6b 0%, #001d4a 60%, #001233 100%);
  border: 1px solid rgba(56, 198, 255, 0.45);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.25),
    0 6px 0 #001233,
    0 22px 40px rgba(0, 0, 0, 0.65),
    0 0 32px rgba(0, 168, 243, 0.25);
  transform-origin: bottom left;
  transition:
    opacity 0.24s cubic-bezier(0.22, 1, 0.36, 1),
    transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
    visibility 0.24s;
}

.fwa-menu[data-open="false"] {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transform: perspective(700px) rotateX(-14deg) translateY(10px) scale(0.95);
}

.fwa-menu[data-open="true"] {
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
  transform: perspective(700px) rotateX(0deg) translateY(0) scale(1);
}

.fwa-menu-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.15rem 0.25rem 0.65rem;
  margin-bottom: 0.65rem;
  border-bottom: 1px solid rgba(56, 198, 255, 0.22);
}

.fwa-menu-title {
  font-size: 0.86rem;
  font-weight: 800;
  color: #7fe0ff;
}

.fwa-close {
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

.fwa-close:hover {
  background: #0052b4;
  color: #ffffff;
}

.fwa-list {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.fwa-item {
  position: relative;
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

.fwa-item:hover {
  transform: translateY(-2px);
  border-color: #4cf08c;
  filter: brightness(1.08);
}

.fwa-item:active {
  transform: translateY(2px);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.15),
    0 2px 0 #05162d;
}

.fwa-item-left {
  display: flex;
  align-items: center;
  gap: 0.65rem;
}

.fwa-item-badge {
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

.fwa-item-text {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.fwa-item-title {
  font-size: 0.86rem;
  font-weight: 800;
  color: #ffffff;
}

.fwa-item-sub {
  font-size: 0.72rem;
  font-weight: 600;
  color: #bfe6ff;
}

.fwa-item-arrow {
  color: #4cf08c;
  flex: none;
}

.fwa-btn {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  padding: 0.72rem 1.15rem 0.72rem 1.25rem;
  border-radius: 999px;
  cursor: pointer;
  color: #ffffff;
  border: 1px solid rgba(154, 252, 192, 0.75);
  background: linear-gradient(180deg, #4cf08c 0%, #1fb457 52%, #128c4a 100%);
  box-shadow:
    inset 0 2px 0 rgba(255, 255, 255, 0.65),
    inset 0 -3px 6px rgba(11, 93, 51, 0.4),
    0 4px 0 #0b5d33,
    0 14px 28px rgba(0, 18, 51, 0.58);
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), filter 0.22s ease;
}

.fwa-btn:hover {
  transform: translateY(-4px) scale(1.02);
  filter: brightness(1.06);
}

.fwa-btn:active {
  transform: translateY(2px);
}

.fwa-btn:focus-visible {
  outline: 3px solid #7fe0ff;
  outline-offset: 4px;
}

.fwa-icon-ring {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  flex: none;
  background: linear-gradient(180deg, #ffffff 0%, #e4ffef 100%);
  color: #128c4a;
  box-shadow:
    inset 0 1px 0 #ffffff,
    0 2px 6px rgba(11, 93, 51, 0.35);
}

.fwa-icon-ring::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 999px;
  border: 2px solid rgba(76, 240, 140, 0.7);
  animation: fwa-pulse 2.2s ease-out infinite;
  pointer-events: none;
}

.fwa-text {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.25;
}

.fwa-label {
  font-size: 0.72rem;
  font-weight: 700;
  color: #e6ffef;
}

.fwa-title {
  font-size: 0.96rem;
  font-weight: 800;
  color: #ffffff;
  text-shadow: 0 1px 2px rgba(11, 93, 51, 0.45);
}

@keyframes fwa-pulse {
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
  .fwa-wrap {
    bottom: 1rem;
    left: 1rem;
  }

  .fwa-menu {
    width: 265px;
  }

  .fwa-btn {
    padding: 0.62rem 0.95rem 0.62rem 1.05rem;
    gap: 0.5rem;
  }

  .fwa-icon-ring {
    width: 34px;
    height: 34px;
  }

  .fwa-label {
    font-size: 0.68rem;
  }

  .fwa-title {
    font-size: 0.88rem;
  }
}
`;

export default function FloatingPhoneButton() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: FLOATING_WA_CSS }} />
      <div ref={wrapRef} className="fwa-wrap">
        <div
          id="fwa-whatsapp-menu"
          role="dialog"
          aria-label="اختر خط الواتساب للتواصل"
          data-open={open ? "true" : "false"}
          className="fwa-menu"
        >
          <div className="fwa-menu-header">
            <span className="fwa-menu-title">اختر خط التواصل عبر واتساب</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="إغلاق القائمة"
              className="fwa-close"
            >
              <X size={15} weight="bold" />
            </button>
          </div>

          <div className="fwa-list">
            {WHATSAPP_ACCOUNTS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="fwa-item"
              >
                <span className="fwa-item-left">
                  <span className="fwa-item-badge" aria-hidden="true">
                    <WhatsappLogo size={20} weight="fill" />
                  </span>
                  <span className="fwa-item-text">
                    <span className="fwa-item-title">{item.title}</span>
                    <span className="fwa-item-sub">{item.subtitle}</span>
                  </span>
                </span>
                <ArrowLeft
                  size={16}
                  weight="bold"
                  className="fwa-item-arrow"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="fwa-whatsapp-menu"
          aria-label="تواصل معنا عبر واتساب"
          title="تواصل معنا عبر واتساب - شركة لغة البيت"
          className="fwa-btn"
        >
          <span className="fwa-icon-ring" aria-hidden="true">
            <WhatsappLogo size={21} weight="fill" />
          </span>
          <span className="fwa-text">
            <span className="fwa-label">تواصل فوري</span>
            <span className="fwa-title">واتساب لغة البيت</span>
          </span>
        </button>
      </div>
    </>
  );
}