"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  PenTool,
  Camera,
  Scissors,
} from "lucide-react";

interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  deliverable: string;
  icon: React.ComponentType<{ className?: string }>;
  image: string;
  desktopPos: string;
  mobilePos: string;
  accent: "amber" | "teal";
}

const SERVICES: ServiceItem[] = [
  {
    id: "scripting-storytelling",
    title: "Scripting and Storytelling",
    subtitle: "Sharp hooks, founder narratives, structured scripts & shot flow",
    tag: "Hooks & Narrative",
    deliverable: "Scripts • Angles • Shot Plan",
    icon: PenTool,
    image: "/contant-writing.png",
    desktopPos: "40% center",
    mobilePos: "36% center",
    accent: "amber",
  },
  {
    id: "shooting",
    title: "Shooting",
    subtitle: "Agile iPhone production, lighting, framing & guided on-set direction",
    tag: "4K / ProRes iPhone Rig",
    deliverable: "Multi-Angle • Guided Direction",
    icon: Camera,
    image: "/iphone-shooting.png",
    desktopPos: "38% center",
    mobilePos: "35% center",
    accent: "teal",
  },
  {
    id: "editing",
    title: "Editing",
    subtitle: "Tight retention pacing, color polish, captions & sound design",
    tag: "Post & Retention Cut",
    deliverable: "Reels • Ads • Brand Cuts",
    icon: Scissors,
    image: "/photoshot.png",
    desktopPos: "38% center",
    mobilePos: "35% center",
    accent: "amber",
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const handlePrev = () => {
    setSlideDir("prev");
    setActiveIndex((prev) => (prev === 0 ? SERVICES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideDir("next");
    setActiveIndex((prev) => (prev === SERVICES.length - 1 ? 0 : prev + 1));
  };

  const handleSelect = (idx: number) => {
    if (idx === activeIndex) return;
    setSlideDir(idx > activeIndex ? "next" : "prev");
    setActiveIndex(idx);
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
      ? "linear-gradient(125deg, rgba(29,185,165,0.25) 0%, rgba(245,158,11,0.16) 48%, rgba(251,191,36,0.95) 84%, rgba(245,158,11,0.45) 100%)"
      : "linear-gradient(125deg, rgba(40,232,208,0.95) 0%, rgba(29,185,165,0.22) 52%, rgba(251,191,36,0.45) 100%)";

  const cardGlowShadow =
    activeService.accent === "amber"
      ? "0 0 28px rgba(245, 158, 11, 0.2)"
      : "0 0 28px rgba(29, 185, 165, 0.22)";

  return (
    <section
      id="services"
      className="relative w-full bg-[#091315] text-[#F3E7D9] pt-6 pb-6 sm:pt-8 sm:pb-8 lg:pt-9 lg:pb-9 overflow-hidden"
    >
      {/* Card Reveal & Ambient Glow Keyframes */}
      <style jsx>{`
        @keyframes serviceSlideNext {
          0% {
            opacity: 0.45;
            transform: translateX(22px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes serviceSlidePrev {
          0% {
            opacity: 0.45;
            transform: translateX(-22px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes subtleFloat {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-3px);
          }
        }
        .animate-service-next {
          animation: serviceSlideNext 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-service-prev {
          animation: serviceSlidePrev 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-icon-float {
          animation: subtleFloat 2.8s ease-in-out infinite;
        }
      `}</style>

      {/* Full-Bleed Dark Studio Background Image */}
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
            "radial-gradient(circle at 78% 20%, rgba(29,185,165,0.14) 0%, transparent 48%), radial-gradient(circle at 18% 82%, rgba(245,158,11,0.09) 0%, transparent 45%), linear-gradient(180deg, rgba(7,17,19,0.55) 0%, rgba(9,19,21,0.76) 100%)",
        }}
      />

      {/* Subtle Top Accent Line */}
      <div className="pointer-events-none hidden sm:block absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500/50 via-[#1DB9A5]/70 to-amber-400/50" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Spacious Service Switcher Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#F3E7D9]/85 mb-1.5">
              <span className="h-[2px] w-4 bg-[#1DB9A5]" />
              <span>OUR SERVICES</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#F3E7D9]">
              Three Focused Pillars.{" "}
              <span className="text-[#1DB9A5]">Zero Friction.</span>
            </h2>
          </div>

          {/* Spacious Filter / Service Tabs */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            {SERVICES.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`rounded-full px-4 py-1.5 sm:px-5 sm:py-2 text-xs font-bold tracking-wide transition cursor-pointer border ${
                    isSelected
                      ? "border-[#28E8D0] bg-[#1DB9A5]/20 text-[#28E8D0] shadow-[0_0_16px_rgba(40,232,208,0.22)]"
                      : "border-[#F3E7D9]/20 bg-[#071113]/80 text-[#F3E7D9]/75 hover:border-[#F3E7D9]/45 hover:text-white"
                  }`}
                >
                  <span className="mr-1.5 opacity-75">0{idx + 1}</span>
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ==================== MOBILE VIEW (Below md) ==================== */}
        <div
          className="mt-4 flex md:hidden items-center gap-2"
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

          <div
            key={`mob-${activeService.id}-${activeIndex}`}
            className={`flex-1 min-w-0 ${
              slideDir === "next"
                ? "animate-service-next"
                : "animate-service-prev"
            }`}
          >
            <div
              className="relative w-full p-[1.5px] rounded-2xl transition-all duration-300"
              style={{
                background: borderGradient,
                boxShadow: cardGlowShadow,
              }}
            >
              <div className="relative w-full h-[132px] bg-[#071113] rounded-[14.5px] overflow-hidden flex items-stretch">
                <div className="relative w-[42%] shrink-0 overflow-hidden bg-[#060E10]">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    className="h-full w-full object-cover transition-transform duration-500"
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

                <div className="relative z-10 w-[58%] bg-[#071113] pr-3 pl-2.5 py-2.5 flex flex-col justify-center text-left">
                  <div className="mb-1 flex items-center gap-1.5">
                    <span className="animate-icon-float">
                      <ActiveIcon
                        className={`h-4 w-4 shrink-0 stroke-[2] ${
                          activeService.accent === "amber"
                            ? "text-amber-400"
                            : "text-[#1DB9A5]"
                        }`}
                      />
                    </span>
                    <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#28E8D0] truncate">
                      {activeService.tag}
                    </span>
                  </div>

                  <h3 className="text-[14px] font-extrabold text-white leading-[1.18] tracking-tight">
                    {activeService.title}
                  </h3>

                  <p className="mt-1 text-[10.5px] leading-[1.35] text-[#F3E7D9]/75 line-clamp-2">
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
        <div className="hidden md:flex items-center justify-between gap-5 lg:gap-8 mt-5 lg:mt-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous service"
            className="flex h-10 w-10 lg:h-11 lg:w-11 shrink-0 items-center justify-center rounded-full border border-[#F3E7D9]/35 bg-[#091315]/85 text-[#F3E7D9]/85 hover:border-[#1DB9A5] hover:text-[#1DB9A5] hover:scale-105 transition cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5 stroke-[1.8]" />
          </button>

          {/* Main Slanted Card */}
          <div
            key={`desk-${activeService.id}-${activeIndex}`}
            className={`relative w-full max-w-5xl mx-auto ${
              slideDir === "next"
                ? "animate-service-next"
                : "animate-service-prev"
            }`}
          >
            <div
              className="group relative w-full h-[240px] lg:h-[260px] p-[1.5px] rounded-[24px] transition-all duration-300"
              style={{
                transform: "skewX(-6deg)",
                background: borderGradient,
                boxShadow: cardGlowShadow,
              }}
            >
              <div className="relative w-full h-full bg-[#071113] rounded-[22.5px] overflow-hidden flex items-center justify-end">
                {/* Diagonal Light Sheen on Hover */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />

                <div className="pointer-events-none absolute inset-y-0 left-0 w-[56%] overflow-hidden bg-[#060E10]">
                  <img
                    src={activeService.image}
                    alt={activeService.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.18]"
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
                    className="absolute inset-x-0 bottom-0 h-14"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 0%, rgba(245,158,11,0.18) 100%)",
                    }}
                  />
                </div>

                <div
                  className="relative z-10 w-[44%] pr-10 lg:pr-14 pl-6 flex flex-col justify-center"
                  style={{ transform: "skewX(6deg)" }}
                >
                  <div className="mb-2.5 inline-flex items-center gap-2.5 flex-wrap">
                    <div
                      className={`animate-icon-float flex h-10 w-10 items-center justify-center rounded-xl border ${
                        activeService.accent === "amber"
                          ? "border-amber-400/35 bg-amber-400/10 text-amber-400"
                          : "border-[#1DB9A5]/35 bg-[#1DB9A5]/10 text-[#1DB9A5]"
                      }`}
                    >
                      <ActiveIcon className="h-5 w-5 stroke-[1.8]" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#28E8D0]">
                      {activeService.tag}
                    </span>
                  </div>

                  <h3 className="text-2xl lg:text-[28px] font-extrabold text-[#F3E7D9] leading-[1.14] tracking-tight">
                    {activeService.title}
                  </h3>

                  <p className="mt-2 text-xs lg:text-[14px] leading-[1.55] text-[#F3E7D9]/75 max-w-[300px]">
                    {activeService.subtitle}
                  </p>

                  <div className="mt-3 text-[11px] font-semibold text-[#F3E7D9]/60">
                    {activeService.deliverable}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next service"
            className="flex h-10 w-10 lg:h-11 lg:w-11 shrink-0 items-center justify-center rounded-full border border-[#F3E7D9]/35 bg-[#091315]/85 text-[#F3E7D9]/85 hover:border-[#1DB9A5] hover:text-[#1DB9A5] hover:scale-105 transition cursor-pointer"
          >
            <ChevronRight className="h-5 w-5 stroke-[1.8]" />
          </button>
        </div>

        {/* Compact Pagination Dots */}
        <div className="mt-4 flex items-center justify-center gap-2.5">
          {SERVICES.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-label={`Select ${item.title}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  isActive
                    ? "w-6 bg-[#28E8D0]"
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
