"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle,
  Cpu,
  Pause,
  Play,
  ShieldCheck,
  SpeakerHigh,
  SpeakerSlash,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { buildWhatsAppUrl, siteConfig, type ServiceItem } from "@/config/site";

const FEATURED_HERO_SERVICE_IDS = [
  "water-leaks",
  "pool-leaks",
  "fire-lines",
  "central-gas",
  "waterproofing",
  "pest-control",
];

export default function HeroSection() {
  const featuredServices = siteConfig.services.filter((service) =>
    FEATURED_HERO_SERVICE_IDS.includes(service.id)
  );

  const [selectedService, setSelectedService] = useState<ServiceItem>(
    featuredServices[0] ?? siteConfig.services[0]
  );
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {
        setVideoError(true);
      });
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  const whatsappHref = buildWhatsAppUrl(selectedService.whatsappMessage);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-labelledby="hero-heading"
      className="relative bg-transparent pt-24 pb-16 md:pt-24 md:pb-24"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 md:px-8">
        {/* Editorial Header Block (Max 680px per B5) */}
        <div
          className={`flex w-full max-w-[680px] flex-col items-center text-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {/* Live Status Pill */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#D6ECFF] bg-[#EFF8FF] px-3 py-1">
            <span
              className="h-2 w-2 rounded-full bg-[#00A8F3]"
              aria-hidden="true"
            />
            <span className="caption-3 text-[#002B6B]">
              {siteConfig.hero.badge}
            </span>
          </div>

          {/* B5 Hero Heading: Meaningful line breaks + Light theme text gradient */}
          <h1
            id="hero-heading"
            className="hero-display hero-heading-gradient mb-6 pb-2"
          >
            <span className="block">{siteConfig.hero.headlineLine1}</span>
            <span className="mt-2 block">{siteConfig.hero.headlineLine2}</span>
          </h1>

          {/* Subheadline capped at 680px */}
          <p className="body-3 mb-8 max-w-[680px] text-[#334155]">
            {siteConfig.hero.subheadline}
          </p>

          {/* Single Dominant Primary CTA Above the Fold (A4 + B2 exact 8px x 12px padding) */}
          <div className="flex flex-col items-center gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="button-md inline-flex items-center justify-center gap-2 rounded-lg bg-[#0052B4] px-3 py-2 text-[#FFFFFF] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#003F8C] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8F3] focus-visible:ring-offset-2"
            >
              <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
              <span>{siteConfig.hero.primaryCtaLabel}</span>
            </a>

            {/* Above-the-fold Proof Signal Strip (A2) */}
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              {siteConfig.hero.proofPoints.map((point, index) => (
                <li
                  key={point}
                  className="caption-1 inline-flex items-center gap-2 text-[#475569]"
                >
                  {index === 0 && (
                    <Cpu
                      size={16}
                      weight="duotone"
                      className="text-[#00A8F3]"
                      aria-hidden="true"
                    />
                  )}
                  {index === 1 && (
                    <ShieldCheck
                      size={16}
                      weight="duotone"
                      className="text-[#0052B4]"
                      aria-hidden="true"
                    />
                  )}
                  {index === 2 && (
                    <CheckCircle
                      size={16}
                      weight="duotone"
                      className="text-[#002B6B]"
                      aria-hidden="true"
                    />
                  )}
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Architectural Interactive Stage & Clean Video Frame (/hero.mp4) */}
        <div
          className={`mt-12 w-full transition-all duration-700 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          }`}
        >
          {/* Outer Frame: rounded-3xl (24px) with p-2 (8px) -> Inner Radius: rounded-2xl (16px) per B3 */}
          <div className="rounded-3xl border border-[#D6ECFF] bg-[#EFF8FF] p-2">
            {/* Interactive Service Focus Bar (Docked cleanly above the video) */}
            <div className="mb-2 flex flex-col justify-between gap-3 rounded-2xl border border-[#D6ECFF] bg-[#FFFFFF] p-3 lg:flex-row lg:items-center">
              <div
                role="tablist"
                aria-label="اختر الخدمة المطلوبة لتجهيز الحجز الفوري"
                className="flex flex-wrap items-center gap-2"
              >
                {featuredServices.map((service) => {
                  const isSelected = selectedService.id === service.id;
                  return (
                    <button
                      key={service.id}
                      id={`hero-tab-${service.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-controls="hero-service-panel"
                      onClick={() => setSelectedService(service)}
                      className={`button-xsm rounded-lg px-3 py-2 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8F3] ${
                        isSelected
                          ? "bg-[#002B6B] text-[#FFFFFF]"
                          : "bg-[#F5FAFF] text-[#334155] hover:bg-[#EFF8FF] hover:text-[#002B6B]"
                      }`}
                    >
                      {service.shortTitle}
                    </button>
                  );
                })}
              </div>

              {/* Clean Video Playback Controls (Docked outside video so footage stays 100% pure) */}
              <div className="flex items-center justify-between gap-2 lg:justify-end">
                <span className="caption-4 font-data text-[#475569]" dir="ltr">
                  {siteConfig.contact.phoneDisplay}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlayback}
                    disabled={videoError}
                    aria-label={isPlaying ? "إيقاف العرض مؤقتاً" : "تشغيل العرض"}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D6ECFF] bg-[#F5FAFF] text-[#002B6B] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFF8FF] active:scale-[0.98] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8F3]"
                  >
                    {isPlaying ? (
                      <Pause size={16} weight="bold" aria-hidden="true" />
                    ) : (
                      <Play size={16} weight="bold" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    disabled={videoError}
                    aria-label={isMuted ? "تشغيل الصوت" : "كتم الصوت"}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D6ECFF] bg-[#F5FAFF] text-[#002B6B] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFF8FF] active:scale-[0.98] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8F3]"
                  >
                    {isMuted ? (
                      <SpeakerSlash size={16} weight="bold" aria-hidden="true" />
                    ) : (
                      <SpeakerHigh size={16} weight="bold" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Pure Unobstructed Video Viewport (Zero text overlays) */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#D6ECFF] bg-[#001D4A] sm:aspect-[16/9] lg:aspect-[21/9]">
              {/* B9 Skeleton Loading State */}
              {!videoReady && !videoError && (
                <div
                  aria-hidden="true"
                  className="absolute inset-0 flex flex-col justify-between bg-[#001D4A] p-6"
                >
                  <div className="h-4 w-32 animate-pulse rounded-md bg-[#002B6B]" />
                  <div className="flex flex-col gap-3">
                    <div className="h-6 w-2/3 animate-pulse rounded-md bg-[#002B6B]" />
                    <div className="h-4 w-1/2 animate-pulse rounded-md bg-[#002B6B]" />
                  </div>
                </div>
              )}

              {/* B9 Error Fallback State (Calm, specific, zero red) */}
              {videoError ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[#001D4A] p-6 text-center">
                  <p className="title-3 text-[#FFFFFF]">
                    تعذّر تشغيل ملف العرض المرئي في الوقت الحالي
                  </p>
                  <p className="caption-2 max-w-md text-[#D6ECFF]">
                    تأكد من وجود الملف في المسار public/hero.mp4 أو تواصل مباشرة عبر واتساب لطلب المعاينة الفورية.
                  </p>
                </div>
              ) : (
                <video
                  ref={videoRef}
                  src={siteConfig.heroVideoPath}
                  aria-label="عرض ميداني لخدمات لغة البيت"
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  onCanPlay={() => setVideoReady(true)}
                  onError={() => setVideoError(true)}
                  className={`h-full w-full object-cover transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    videoReady ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <track kind="captions" label="العربية" />
                </video>
              )}
            </div>

            {/* Live Service Diagnostic Dock (Docked below the video frame) */}
            <div
              id="hero-service-panel"
              role="tabpanel"
              aria-labelledby={`hero-tab-${selectedService.id}`}
              className="mt-2 grid grid-cols-1 gap-2 md:grid-cols-3"
            >
              <div className="rounded-2xl border border-[#D6ECFF] bg-[#FFFFFF] p-4 md:col-span-2">
                <div className="mb-1 flex flex-wrap items-center gap-2">
                  <span className="title-3 text-[#002B6B]">
                    {selectedService.title}
                  </span>
                  <span className="caption-4 rounded-md bg-[#EFF8FF] px-2 py-1 text-[#0052B4]">
                    {selectedService.highlight}
                  </span>
                </div>
                <p className="body-6 text-[#475569]">
                  {selectedService.summary}
                </p>
              </div>

              <div className="flex flex-col justify-between gap-2 rounded-2xl border border-[#D6ECFF] bg-[#002B6B] p-4 text-[#FFFFFF]">
                <span className="caption-4 text-[#38C6FF]">
                  رسالة واتساب جاهزة لهذه الخدمة
                </span>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-sm inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0052B4] px-3 py-2 text-[#FFFFFF] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#00A8F3] hover:text-[#001D4A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38C6FF]"
                >
                  <WhatsappLogo size={18} weight="fill" aria-hidden="true" />
                  <span>اطلب {selectedService.shortTitle} الآن</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}