"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ChatCircle, Phone, X } from "@phosphor-icons/react";
import { CONTACT_LINES, whatsappAccounts } from "@/data/contactLines";

const MENUS = {
  whatsapp: {
    title: "اختر مدينتك للتواصل عبر واتساب",
    items: whatsappAccounts(
      "السلام عليكم، أرغب في الاستفسار عن خدمات شركة لغة البيت."
    ),
  },
  call: {
    title: "اختر مدينتك للاتصال",
    items: CONTACT_LINES.map((line) => ({
      id: line.id,
      title: `اتصال ${line.area}`,
      subtitle: line.compact,
      href: `tel:${line.e164}`,
    })),
  },
};

type Channel = keyof typeof MENUS;

function WhatsAppIcon({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const FLOATING_WA_CSS = `
.fwa-wrap {
  position: fixed;
  bottom: 1.35rem;
  left: 1.35rem;
  z-index: 999;
  font-family: var(--font-arabic), system-ui, sans-serif;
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

.fwa-bar {
  display: flex;
  align-items: center;
  height: 46px;
  border-radius: 999px;
  background: #d4af37;
  box-shadow:
    0 0 22px rgba(212, 175, 55, 0.5),
    0 12px 26px rgba(0, 10, 30, 0.55);
}

.fwa-bar button {
  border: 0;
  cursor: pointer;
  font: inherit;
}

.fwa-bar button:focus-visible {
  outline: 3px solid #7fe0ff;
  outline-offset: 3px;
}

.fwa-round {
  position: relative;
  flex: none;
  width: 54px;
  height: 54px;
  padding: 0;
  border-radius: 999px;
  display: grid;
  place-items: center;
  box-shadow: inset 0 0 0 2.5px #020b1c;
  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}

.fwa-round:hover {
  transform: scale(1.08);
}

.fwa-round::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 999px;
  background: inherit;
  z-index: -1;
  animation: fwa-pulse 2.4s ease-out infinite;
  pointer-events: none;
}

.fwa-round-wa {
  background: #25d366;
  color: #ffffff;
}

.fwa-round-call {
  background: #d4af37;
  color: #020b1c;
}

.fwa-bar .fwa-main {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  height: 100%;
  padding: 0 0.8rem;
  background: none;
  color: #020b1c;
  font-size: 0.98rem;
  font-weight: 800;
  white-space: nowrap;
}

@keyframes fwa-pulse {
  0% {
    transform: scale(1);
    opacity: 0.45;
  }
  75%,
  100% {
    transform: scale(1.5);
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
}

@media (prefers-reduced-motion: reduce) {
  .fwa-round::after {
    animation: none;
    opacity: 0;
  }
}
`;

export default function FloatingPhoneButton() {
  const [open, setOpen] = useState(false);
  const [channel, setChannel] = useState<Channel>("whatsapp");
  const menu = MENUS[channel];

  const toggle = (next: Channel) => {
    setOpen(!(open && channel === next));
    setChannel(next);
  };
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
          id="fwa-menu"
          role="dialog"
          aria-label={menu.title}
          data-open={open ? "true" : "false"}
          className="fwa-menu"
        >
          <div className="fwa-menu-header">
            <span className="fwa-menu-title">{menu.title}</span>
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
            {menu.items.map((item) => (
              <a
                key={item.id}
                href={item.href}
                {...(channel === "whatsapp" && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                onClick={() => setOpen(false)}
                className="fwa-item"
              >
                <span className="fwa-item-left">
                  <span className="fwa-item-badge" aria-hidden="true">
                    {channel === "whatsapp" ? (
                      <WhatsAppIcon size={20} />
                    ) : (
                      <Phone size={20} weight="fill" />
                    )}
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

        <div className="fwa-bar">
          <button
            type="button"
            onClick={() => toggle("whatsapp")}
            aria-expanded={open && channel === "whatsapp"}
            aria-controls="fwa-menu"
            aria-label="تواصل معنا عبر واتساب"
            className="fwa-round fwa-round-wa"
          >
            <WhatsAppIcon size={30} />
          </button>
          <button
            type="button"
            onClick={() => toggle("whatsapp")}
            aria-expanded={open && channel === "whatsapp"}
            aria-controls="fwa-menu"
            className="fwa-main"
          >
            <ChatCircle size={21} weight="bold" aria-hidden="true" />
            تواصل معنا الآن
          </button>
          <button
            type="button"
            onClick={() => toggle("call")}
            aria-expanded={open && channel === "call"}
            aria-controls="fwa-menu"
            aria-label="اتصل بنا هاتفياً"
            className="fwa-round fwa-round-call"
          >
            <Phone size={27} weight="fill" aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}