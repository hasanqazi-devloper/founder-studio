"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Compass,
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
  spanClass: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "content-strategy-ideation",
    num: "00",
    title: "Content Strategy & Ideation",
    subtitle:
      "Before we hit record, we understand your business, audience, goals, and brand personality. We define content pillars, discover relevant topics, and choose the right formats to build a consistent content direction. — PEHLE SOCHTE HAIN. PHIR STORY LIKHTE HAIN.",
    tag: "CONTENT STRATEGY & IDEATION",
    deliverable: "Content Pillars • Topic Ideation • Audience Research",
    icon: Compass,
    image: "/contant-writing.png",
    desktopPos: "40% center",
    mobilePos: "55% center",
    accent: "teal",
    spanClass: "col-span-7 sm:col-span-7",
  },
  {
    id: "script-writing-storytelling",
    num: "01",
    title: "Scripting & Storytelling",
    subtitle:
      "We write your scripts with attention-grabbing hooks and clear storylines that communicate your message and connect with your audience. — IDEA AAPKA STORY HUM SET KARTE HAIN.",
    tag: "SCRIPTING & STORYTELLING",
    deliverable: "Scripts • Hooks • Storytelling • Shot Planning",
    icon: PenTool,
    image: "/contant-writing.png",
    desktopPos: "42% center",
    mobilePos: "50% center",
    accent: "teal",
    spanClass: "col-span-5 sm:col-span-5",
  },
  {
    id: "shooting",
    num: "02",
    title: "Shooting",
    subtitle:
      "Camera-shy or camera-ready, we've got you. Our team guides you through professional mobile-based filming, lighting, framing, and on-set direction to capture your story with confidence. — CAMERA SE DARR KIS BAAT KA?",
    tag: "SHOOTING",
    deliverable: "iPhone Filming • Lighting • Multi-Angle Shots • On-Set Direction",
    icon: Camera,
    image: "/iphone-shooting.png",
    desktopPos: "38% center",
    mobilePos: "50% center",
    accent: "teal",
    spanClass: "col-span-5 sm:col-span-5",
  },
  {
    id: "video-editing",
    num: "03",
    title: "Editing",
    subtitle:
      "We transform raw footage into polished, engaging videos with sharp cuts, clean audio, captions, and thoughtful pacing, ready for your audience to watch. — RAW FOOTAGE SE READY-TO-POST TAK.",
    tag: "EDITING",
    deliverable: "Video Editing • Captions • Sound Design • Reels & Brand Videos",
    icon: Scissors,
    image: "/photoshot.png",
    desktopPos: "38% center",
    mobilePos: "50% center",
    accent: "amber",
    spanClass: "col-span-7 sm:col-span-7",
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
              <span>WHAT WE DO</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#F3E7D9]">
              From Content Ideas to{" "}
              <span className="text-[#1DB9A5]">Stories That Get Seen.</span>
            </h2>
          </div>
        </div>

        {/* ==================== ASYMMETRIC 12-COL GRID (Mobile + Laptop/Desktop) ==================== */}
        <div className="mt-3.5 sm:mt-5 grid grid-cols-12 gap-3 sm:gap-4">
          {SERVICES.map((item, idx) => {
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
                className={`${item.spanClass} group relative text-left p-[1.5px] rounded-2xl sm:rounded-[22px] transition-all duration-300 hover:scale-[1.015] active:scale-[0.98] cursor-pointer ${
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
                <div className="relative h-[156px] sm:h-[205px] lg:h-[225px] w-full rounded-[14.5px] sm:rounded-[20.5px] bg-[#071113] overflow-hidden flex flex-col justify-between p-3 sm:p-5 lg:p-6">
                  {/* Hover Light Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />

                  {/* Studio Graphic */}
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

                  {/* Number Watermark */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1 right-2.5 sm:top-2.5 sm:right-5 z-10 text-3xl sm:text-5xl font-black tracking-tight text-white/20 transition-transform duration-300 group-hover:scale-110 select-none"
                  >
                    {item.num}
                  </span>

                  {/* Top Icon + Deliverable */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <Icon
                      className={`animate-icon-float h-4 w-4 sm:h-5 sm:w-5 stroke-[2] transition-transform duration-300 group-hover:scale-110 ${
                        item.accent === "amber"
                          ? "text-amber-400"
                          : "text-[#28E8D0]"
                      }`}
                    />
                    <span className="hidden sm:inline-block text-[11px] font-semibold text-[#F3E7D9]/65">
                      {item.deliverable}
                    </span>
                  </div>

                  {/* Bottom Title + Arrow + Subtitle */}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-1.5">
                      <h3 className="text-[13.5px] sm:text-xl lg:text-[22px] font-extrabold text-white leading-tight tracking-tight group-hover:text-[#28E8D0] transition-colors">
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
    </section>
  );
}