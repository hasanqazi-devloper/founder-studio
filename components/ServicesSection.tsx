"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  PenTool,
  Camera,
  Scissors,
  ArrowUpRight,
} from "lucide-react";

interface ServiceItem {
  id: string;
  num: string;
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
    num: "01",
    title: "Scripting & Storytelling",
    subtitle:
      "Strong concepts, sharp hooks, and clear narrative flow built to hold attention.",
    tag: "THE CREATIVE FOUNDATION",
    deliverable: "Scripts • Angles • Shot Plan",
    icon: PenTool,
    image: "/contant-writing.png",
    desktopPos: "40% center",
    mobilePos: "55% center",
    accent: "teal",
  },
  {
    id: "shooting",
    num: "02",
    title: "Shooting",
    subtitle: "Guided on-set iPhone filming with clean lighting and framing.",
    tag: "4K / ProRes iPhone Rig",
    deliverable: "Multi-Angle • Guided Direction",
    icon: Camera,
    image: "/iphone-shooting.png",
    desktopPos: "38% center",
    mobilePos: "50% center",
    accent: "teal",
  },
  {
    id: "editing",
    num: "03",
    title: "Editing",
    subtitle: "Tight pacing, clean sound, and polished cuts ready to publish.",
    tag: "Post & Retention Cut",
    deliverable: "Reels • Ads • Brand Cuts",
    icon: Scissors,
    image: "/photoshot.png",
    desktopPos: "38% center",
    mobilePos: "50% center",
    accent: "amber",
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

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

  const primaryService = SERVICES[0];
  const PrimaryIcon = primaryService.icon;
  const secondaryServices = SERVICES.slice(1);

  return (
    <section
      ref={sectionRef}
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
        @keyframes servicesSectionReveal {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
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
        .animate-services-reveal {
          animation: servicesSectionReveal 580ms cubic-bezier(0.22, 1, 0.36, 1) both;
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

      <div
        className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? "animate-services-reveal" : "opacity-0"
        }`}
      >
        {/* Header + Desktop Switcher Tabs */}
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

          {/* Desktop Filter / Service Tabs */}
          <div className="hidden md:flex flex-wrap items-center gap-2.5 sm:gap-3">
            {SERVICES.map((item, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`rounded-full px-4 py-1.5 sm:px-5 sm:py-2 text-xs font-bold tracking-wide transition-all duration-200 hover:scale-[1.04] cursor-pointer border ${
                    isSelected
                      ? "border-[#28E8D0] bg-[#1DB9A5]/20 text-[#28E8D0] shadow-[0_0_16px_rgba(40,232,208,0.22)]"
                      : "border-[#F3E7D9]/20 bg-[#071113]/80 text-[#F3E7D9]/75 hover:border-[#F3E7D9]/45 hover:text-white"
                  }`}
                >
                  <span className="mr-1.5 opacity-75">{item.num}</span>
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ==================== MOBILE VIEW (1 Top Hero Card + 2-Col Bottom Grid) ==================== */}
        <div className="mt-4 space-y-3 md:hidden">
          {/* 01: Full-Width Featured Card */}
          <button
            type="button"
            onClick={() => handleSelect(0)}
            className={`group relative w-full text-left p-[1.5px] rounded-2xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.99] cursor-pointer ${
              activeIndex === 0
                ? "shadow-[0_0_24px_rgba(40,232,208,0.22)]"
                : "opacity-95"
            }`}
            style={{
              background:
                "linear-gradient(135deg, rgba(40,232,208,0.85) 0%, rgba(29,185,165,0.2) 55%, rgba(251,191,36,0.45) 100%)",
            }}
          >
            <div className="relative h-[176px] w-full rounded-[14.5px] bg-[#071113] overflow-hidden flex flex-col justify-between p-3.5">
              {/* Hover Light Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />

              {/* Realistic Studio Graphic */}
              <img
                src={primaryService.image}
                alt={primaryService.title}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-108"
                style={{ objectPosition: primaryService.mobilePos }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(7,17,19,0.25) 0%, rgba(7,17,19,0.58) 52%, rgba(5,13,15,0.94) 100%)",
                }}
              />

              {/* Number Watermark */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 right-3 z-10 text-4xl font-black tracking-tight text-white/25 transition-transform duration-300 group-hover:scale-110 select-none"
              >
                {primaryService.num}
              </span>

              {/* Top Minimal Badge */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#28E8D0]/30 bg-[#071113]/80 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-[#28E8D0]">
                  <PrimaryIcon className="h-3 w-3 shrink-0 stroke-[2]" />
                  <span>{primaryService.tag}</span>
                </span>
              </div>

              {/* Bottom Title + Arrow + Short Description */}
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-[17px] font-extrabold text-white leading-tight tracking-tight">
                    {primaryService.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#28E8D0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-1 text-[11px] leading-[1.35] text-[#F3E7D9]/80 line-clamp-2 max-w-[290px]">
                  {primaryService.subtitle}
                </p>
              </div>
            </div>
          </button>

          {/* 02 & 03: Two Minimal Cards in 1 Grid Row */}
          <div className="grid grid-cols-2 gap-3">
            {secondaryServices.map((item, sIdx) => {
              const idx = sIdx + 1;
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              const cardGrad =
                item.accent === "amber"
                  ? "linear-gradient(135deg, rgba(245,158,11,0.22) 0%, rgba(251,191,36,0.85) 100%)"
                  : "linear-gradient(135deg, rgba(40,232,208,0.85) 0%, rgba(29,185,165,0.22) 100%)";

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  className={`group relative text-left p-[1.5px] rounded-2xl transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer ${
                    isSelected
                      ? "shadow-[0_0_20px_rgba(40,232,208,0.18)]"
                      : "opacity-95"
                  }`}
                  style={{
                    background: isSelected
                      ? cardGrad
                      : "rgba(243,231,217,0.18)",
                  }}
                >
                  <div className="relative h-[142px] w-full rounded-[14.5px] bg-[#071113] overflow-hidden flex flex-col justify-between p-3">
                    {/* Hover Light Sheen */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />

                    {/* Realistic Studio Graphic */}
                    <img
                      src={item.image}
                      alt={item.title}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-500 group-hover:scale-108"
                      style={{ objectPosition: item.mobilePos }}
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(7,17,19,0.22) 0%, rgba(7,17,19,0.58) 50%, rgba(5,13,15,0.95) 100%)",
                      }}
                    />

                    {/* Number Watermark */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1 right-2.5 z-10 text-3xl font-black tracking-tight text-white/25 transition-transform duration-300 group-hover:scale-110 select-none"
                    >
                      {item.num}
                    </span>

                    {/* Top Minimal Icon */}
                    <div className="relative z-10">
                      <Icon
                        className={`h-4 w-4 stroke-[2] transition-transform duration-300 group-hover:scale-110 ${
                          item.accent === "amber"
                            ? "text-amber-400"
                            : "text-[#28E8D0]"
                        }`}
                      />
                    </div>

                    {/* Bottom Minimal Title + Arrow + Short Subtitle */}
                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-1">
                        <h3 className="text-[13.5px] font-extrabold text-white leading-tight tracking-tight">
                          {item.title}
                        </h3>
                        <ArrowUpRight
                          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            item.accent === "amber"
                              ? "text-amber-400"
                              : "text-[#28E8D0]"
                          }`}
                        />
                      </div>
                      <p className="mt-1 text-[10px] leading-[1.32] text-[#F3E7D9]/75 line-clamp-2">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* ==================== DESKTOP / LAPTOP VIEW (md and up) ==================== */}
        <div className="hidden md:flex items-center justify-between gap-5 lg:gap-8 mt-5 lg:mt-6">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous service"
            className="flex h-10 w-10 lg:h-11 lg:w-11 shrink-0 items-center justify-center rounded-full border border-[#F3E7D9]/35 bg-[#091315]/85 text-[#F3E7D9]/85 hover:border-[#1DB9A5] hover:text-[#1DB9A5] hover:scale-105 transition-all duration-200 cursor-pointer"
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
              className="group relative w-full h-[240px] lg:h-[260px] p-[1.5px] rounded-[24px] transition-all duration-300 hover:scale-[1.015]"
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
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.22]"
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
                      className={`animate-icon-float flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-110 ${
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
            className="flex h-10 w-10 lg:h-11 lg:w-11 shrink-0 items-center justify-center rounded-full border border-[#F3E7D9]/35 bg-[#091315]/85 text-[#F3E7D9]/85 hover:border-[#1DB9A5] hover:text-[#1DB9A5] hover:scale-105 transition-all duration-200 cursor-pointer"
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