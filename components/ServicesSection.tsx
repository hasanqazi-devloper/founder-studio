"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Video,
  Camera,
  Layers,
} from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  image: string;
  desktopPos: string;
  mobilePos: string;
  accent: "amber" | "teal";
}

const SERVICES: ServiceItem[] = [
  {
    id: "video-production",
    title: "Video Production",
    subtitle: "Brand Films, Ads, Reels & Documentaries",
    icon: Video,
    image: "/iphone-shooting.png",
    desktopPos: "38% center",
    mobilePos: "35% center",
    accent: "amber",
  },
  {
    id: "photography",
    title: "Photography",
    subtitle: "Product Shots, Founder Portraits & Studio Stills",
    icon: Camera,
    image: "/photoshot.png",
    desktopPos: "38% center",
    mobilePos: "35% center",
    accent: "teal",
  },
  {
    id: "content-strategy",
    title: "Content Strategy",
    subtitle: "Hooks, Scripts, Shot Lists & Growth Systems",
    icon: Layers,
    image: "/contant-writing.png",
    desktopPos: "40% center",
    mobilePos: "36% center",
    accent: "amber",
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? SERVICES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === SERVICES.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 40) handleNext();
    if (diff < -40) handlePrev();
    setTouchStartX(null);
  };

  const activeService = SERVICES[activeIndex];
  const ActiveIcon = activeService.icon;

  const borderGradient =
    activeService.accent === "amber"
      ? "linear-gradient(125deg, rgba(29,185,165,0.22) 0%, rgba(245,158,11,0.12) 48%, rgba(251,191,36,0.9) 84%, rgba(245,158,11,0.4) 100%)"
      : "linear-gradient(125deg, rgba(40,232,208,0.85) 0%, rgba(29,185,165,0.2) 52%, rgba(251,191,36,0.45) 100%)";

  const cardGlowShadow =
    activeService.accent === "amber"
      ? "0 0 26px rgba(245, 158, 11, 0.18)"
      : "0 0 26px rgba(29, 185, 165, 0.18)";

  return (
    <section
      id="services"
      className="relative w-full bg-[#091315] text-[#F3E7D9] py-8 sm:py-12 lg:py-14 overflow-hidden"
    >
      {/* Full-Bleed Dark Studio Background Image (Mobile Zoomed, Desktop Full Fit) */}
      <img
        src="/dark-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-125 sm:scale-100 origin-center select-none"
      />

      {/* Dark Atmospheric Overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 78% 20%, rgba(29,185,165,0.12) 0%, transparent 48%), radial-gradient(circle at 18% 82%, rgba(245,158,11,0.08) 0%, transparent 45%), linear-gradient(180deg, rgba(7,17,19,0.52) 0%, rgba(9,19,21,0.72) 100%)",
        }}
      />

      {/* Subtle Top Accent Line */}
      <div className="pointer-events-none hidden sm:block absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500/50 via-[#1DB9A5]/70 to-amber-400/50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#F3E7D9]/85 mb-2">
            <span className="h-[2px] w-4 bg-[#1DB9A5]" />
            <span>OUR SERVICES</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.08] text-[#F3E7D9]">
            End-to-End Creative{" "}
            <span className="text-[#1DB9A5]">Solutions.</span>
          </h2>
        </div>

        {/* ==================== MOBILE VIEW (Below md) ==================== */}
        <div
          className="mt-5 flex md:hidden items-center gap-2"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous service"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F3E7D9]/30 bg-[#091315]/85 text-[#F3E7D9] active:scale-95 transition"
          >
            <ChevronLeft className="h-4 w-4 stroke-[2]" />
          </button>

          <div className="flex-1 min-w-0">
            <div
              className="relative w-full p-[1.5px] rounded-2xl transition-all duration-300"
              style={{
                background: borderGradient,
                boxShadow: cardGlowShadow,
              }}
            >
              <div className="relative w-full h-[132px] bg-[#071113] rounded-[14.5px] overflow-hidden flex items-stretch">
                <div className="relative w-[44%] shrink-0 overflow-hidden bg-[#060E10]">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    className="h-full w-full object-cover transition-all duration-500"
                    style={{ objectPosition: activeService.mobilePos }}
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(7,17,19,0.08) 0%, rgba(7,17,19,0.25) 55%, rgba(7,17,19,0.85) 88%, #071113 100%)",
                    }}
                  />
                </div>

                <div className="relative z-10 w-[56%] bg-[#071113] pr-3.5 pl-2 py-3 flex flex-col justify-center text-left">
                  <div className="mb-1.5 flex items-center gap-1.5">
                    <ActiveIcon
                      className={`h-4 w-4 shrink-0 stroke-[2] ${
                        activeService.accent === "amber"
                          ? "text-amber-400"
                          : "text-[#1DB9A5]"
                      }`}
                    />
                    <span className="text-[10px] font-bold tracking-[0.14em] text-[#F3E7D9]/45">
                      0{activeIndex + 1} / 0{SERVICES.length}
                    </span>
                  </div>

                  <h3 className="text-[15px] font-extrabold text-white leading-[1.2] tracking-tight">
                    {activeService.title}
                  </h3>

                  <p className="mt-1 text-[11px] leading-[1.35] text-[#F3E7D9]/75 line-clamp-2">
                    {activeService.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next service"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#F3E7D9]/30 bg-[#091315]/85 text-[#F3E7D9] active:scale-95 transition"
          >
            <ChevronRight className="h-4 w-4 stroke-[2]" />
          </button>
        </div>

        {/* ==================== DESKTOP / LAPTOP VIEW (md and up) ==================== */}
        <div className="hidden md:flex items-center justify-between gap-5 lg:gap-8 mt-8 lg:mt-10">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous service"
            className="flex h-11 w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-full border border-[#F3E7D9]/35 bg-[#091315]/85 text-[#F3E7D9]/85 hover:border-[#1DB9A5] hover:text-[#1DB9A5] transition cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5 stroke-[1.8]" />
          </button>

          {/* Main Slanted Card */}
          <div className="relative w-full max-w-5xl mx-auto">
            <div
              className="relative w-full h-[265px] lg:h-[290px] p-[1.5px] rounded-[26px] transition-all duration-300"
              style={{
                transform: "skewX(-6deg)",
                background: borderGradient,
                boxShadow: cardGlowShadow,
              }}
            >
              <div className="relative w-full h-full bg-[#071113] rounded-[24.5px] overflow-hidden flex items-center justify-end">
                <div className="pointer-events-none absolute inset-y-0 left-0 w-[58%] overflow-hidden bg-[#060E10]">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    className="h-full w-full object-cover transition-all duration-500"
                    style={{
                      objectPosition: activeService.desktopPos,
                      transform: "skewX(6deg) scale(1.14)",
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(7,17,19,0.10) 0%, rgba(7,17,19,0.22) 48%, rgba(7,17,19,0.82) 80%, #071113 100%)",
                    }}
                  />
                  <div
                    className="absolute inset-x-0 bottom-0 h-16"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 0%, rgba(245,158,11,0.18) 100%)",
                    }}
                  />
                </div>

                <div
                  className="relative z-10 w-[42%] pr-12 lg:pr-16 pl-6 flex flex-col justify-center"
                  style={{ transform: "skewX(6deg)" }}
                >
                  <div className="mb-3.5 inline-flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${
                        activeService.accent === "amber"
                          ? "border-amber-400/30 bg-amber-400/10 text-amber-400"
                          : "border-[#1DB9A5]/30 bg-[#1DB9A5]/10 text-[#1DB9A5]"
                      }`}
                    >
                      <ActiveIcon className="h-5 w-5 stroke-[1.8]" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#F3E7D9]/45">
                      0{activeIndex + 1} / 0{SERVICES.length}
                    </span>
                  </div>

                  <h3 className="text-2xl lg:text-[31px] font-extrabold text-[#F3E7D9] leading-[1.12] tracking-tight">
                    {activeService.title}
                  </h3>

                  <p className="mt-2.5 text-xs lg:text-[14px] leading-[1.6] text-[#F3E7D9]/75 max-w-[260px]">
                    {activeService.subtitle}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next service"
            className="flex h-11 w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-full border border-[#F3E7D9]/35 bg-[#091315]/85 text-[#F3E7D9]/85 hover:border-[#1DB9A5] hover:text-[#1DB9A5] transition cursor-pointer"
          >
            <ChevronRight className="h-5 w-5 stroke-[1.8]" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-5 sm:mt-6 flex items-center justify-center gap-2">
          {SERVICES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select ${item.title}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  isActive
                    ? "w-5 bg-[#28E8D0]"
                    : "w-2 bg-[#F3E7D9]/35 hover:bg-[#F3E7D9]/60"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}