"use client";

import React, { useEffect, useRef, useState } from "react";
import {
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

  const primaryService = SERVICES[0];
  const PrimaryIcon = primaryService.icon;
  const secondaryServices = SERVICES.slice(1);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full bg-[#091315] text-[#F3E7D9] py-5 sm:py-6 lg:py-7 overflow-hidden"
    >
      <style jsx>{`
        @keyframes servicesSectionReveal {
          0% {
            opacity: 0;
            transform: translateY(16px);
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
        .animate-services-reveal {
          animation: servicesSectionReveal 550ms cubic-bezier(0.22, 1, 0.36, 1) both;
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
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-110 sm:scale-100 origin-center select-none"
      />

      {/* Seamless Dark Studio Atmospheric Overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 78% 20%, rgba(29,185,165,0.14) 0%, transparent 48%), radial-gradient(circle at 18% 82%, rgba(245,158,11,0.08) 0%, transparent 45%), linear-gradient(180deg, rgba(9,19,21,0.52) 0%, rgba(9,19,21,0.68) 100%)",
        }}
      />

      <div
        className={`relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? "animate-services-reveal" : "opacity-0"
        }`}
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#F3E7D9]/85 mb-1">
              <span className="h-[2px] w-4 bg-[#1DB9A5]" />
              <span>OUR SERVICES</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#F3E7D9]">
              Three Focused Pillars.{" "}
              <span className="text-[#1DB9A5]">Zero Friction.</span>
            </h2>
          </div>
        </div>

        {/* ==================== RESPONSIVE GRID (Mobile + Laptop/Desktop Same Grid Structure) ==================== */}
        <div className="mt-3.5 sm:mt-5 space-y-3 sm:space-y-4">
          {/* 01: Full-Width Featured Top Card */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => setActiveIndex(0)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setActiveIndex(0);
            }}
            className={`group relative w-full text-left p-[1.5px] rounded-2xl sm:rounded-[22px] transition-all duration-300 hover:scale-[1.015] active:scale-[0.99] cursor-pointer ${
              activeIndex === 0
                ? "shadow-[0_0_24px_rgba(40,232,208,0.22)]"
                : "opacity-95"
            }`}
            style={{
              background:
                "linear-gradient(135deg, rgba(40,232,208,0.85) 0%, rgba(29,185,165,0.22) 55%, rgba(251,191,36,0.5) 100%)",
            }}
          >
            <div className="relative h-[176px] sm:h-[215px] lg:h-[235px] w-full rounded-[14.5px] sm:rounded-[20.5px] bg-[#071113] overflow-hidden flex flex-col justify-between p-3.5 sm:p-6 lg:p-7">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />

              <img
                src={primaryService.image}
                alt={primaryService.title}
                className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55 sm:opacity-60 transition-transform duration-500 group-hover:scale-108"
                style={{ objectPosition: primaryService.desktopPos }}
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(7,17,19,0.25) 0%, rgba(7,17,19,0.58) 52%, rgba(5,13,15,0.94) 100%)",
                }}
              />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1.5 right-3 sm:top-3 sm:right-6 z-10 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white/20 transition-transform duration-300 group-hover:scale-110 select-none"
              >
                {primaryService.num}
              </span>

              <div className="relative z-10 flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#28E8D0]/30 bg-[#071113]/80 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#28E8D0]">
                  <PrimaryIcon className="animate-icon-float h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0 stroke-[2]" />
                  <span>{primaryService.tag}</span>
                </span>

                <span className="hidden sm:inline-block text-xs font-semibold text-[#F3E7D9]/65">
                  {primaryService.deliverable}
                </span>
              </div>

              <div className="relative z-10 max-w-xl">
                <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-3">
                  <h3 className="text-[17px] sm:text-2xl lg:text-[26px] font-extrabold text-white leading-tight tracking-tight group-hover:text-[#28E8D0] transition-colors">
                    {primaryService.title}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 text-[#28E8D0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-sm leading-[1.35] sm:leading-[1.5] text-[#F3E7D9]/80 line-clamp-2 max-w-[290px] sm:max-w-lg">
                  {primaryService.subtitle}
                </p>
              </div>
            </div>
          </div>

          {/* 02 & 03: Two Cards in 1 Grid Row (Mobile + Desktop) */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {secondaryServices.map((item, sIdx) => {
              const idx = sIdx + 1;
              const Icon = item.icon;
              const isSelected = idx === activeIndex;
              const cardGrad =
                item.accent === "amber"
                  ? "linear-gradient(135deg, rgba(245,158,11,0.25) 0%, rgba(251,191,36,0.9) 100%)"
                  : "linear-gradient(135deg, rgba(40,232,208,0.9) 0%, rgba(29,185,165,0.24) 100%)";

              return (
                <div
                  key={item.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveIndex(idx);
                  }}
                  className={`group relative text-left p-[1.5px] rounded-2xl sm:rounded-[22px] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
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
                  <div className="relative h-[142px] sm:h-[195px] lg:h-[215px] w-full rounded-[14.5px] sm:rounded-[20.5px] bg-[#071113] overflow-hidden flex flex-col justify-between p-3 sm:p-5 lg:p-6">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />

                    <img
                      src={item.image}
                      alt={item.title}
                      className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-50 sm:opacity-55 transition-transform duration-500 group-hover:scale-108"
                      style={{ objectPosition: item.desktopPos }}
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(7,17,19,0.22) 0%, rgba(7,17,19,0.58) 50%, rgba(5,13,15,0.95) 100%)",
                      }}
                    />

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1 right-2.5 sm:top-2.5 sm:right-5 z-10 text-3xl sm:text-5xl font-black tracking-tight text-white/20 transition-transform duration-300 group-hover:scale-110 select-none"
                    >
                      {item.num}
                    </span>

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <Icon
                        className={`h-4 w-4 sm:h-5 sm:w-5 stroke-[2] transition-transform duration-300 group-hover:scale-110 ${
                          item.accent === "amber"
                            ? "text-amber-400"
                            : "text-[#28E8D0]"
                        }`}
                      />
                      <span className="hidden sm:inline-block text-[11px] font-semibold text-[#F3E7D9]/65">
                        {item.deliverable}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <div className="flex items-center justify-between gap-1.5">
                        <h3 className="text-[13.5px] sm:text-xl lg:text-[22px] font-extrabold text-white leading-tight tracking-tight">
                          {item.title}
                        </h3>
                        <ArrowUpRight
                          className={`h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                            item.accent === "amber"
                              ? "text-amber-400"
                              : "text-[#28E8D0]"
                          }`}
                        />
                      </div>
                      <p className="mt-1 sm:mt-1.5 text-[10px] sm:text-xs lg:text-sm leading-[1.32] sm:leading-[1.45] text-[#F3E7D9]/75 line-clamp-2 max-w-md">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}