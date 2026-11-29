"use client";

import React, { useEffect, useRef, useState } from "react";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full bg-[#091315] py-3 sm:py-5 overflow-hidden"
    >
      <style jsx>{`
        @keyframes aboutCardEnter {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-about-card-1 {
          animation: aboutCardEnter 600ms cubic-bezier(0.22, 1, 0.36, 1) 80ms both;
        }
        .animate-about-card-2 {
          animation: aboutCardEnter 600ms cubic-bezier(0.22, 1, 0.36, 1) 200ms both;
        }
      `}</style>

      {/* Full-Width Wrapper */}
      <div className="relative w-full">
        {/* Top-Right Glowing Amber Bar Peeking Behind Top Cutout */}
        <div
          className="pointer-events-none hidden sm:block absolute -top-[6px] right-[12%] z-0 h-4 w-44 bg-gradient-to-r from-amber-500 via-orange-400 to-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.7)]"
          style={{ clipPath: "polygon(8% 0, 100% 0, 92% 100%, 0% 100%)" }}
        />

        {/* Bottom-Left Glowing Amber Triangle Peeking Under Bottom-Left Edge */}
        <div
          className="pointer-events-none hidden sm:block absolute -bottom-[8px] left-0 z-0 h-12 w-28 bg-gradient-to-tr from-amber-600 via-amber-400 to-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.6)]"
          style={{ clipPath: "polygon(0 18%, 100% 100%, 0 100%)" }}
        />

        {/* Full-Width Angled Light Plaster Board */}
        <div
          className="relative z-10 w-full bg-[#DAD7D0] text-[#11191B] py-7 sm:py-9 lg:py-11 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
          style={{
            clipPath:
              "polygon(54px 0%, calc(100% - 28px) 0%, 100% 28px, 100% calc(100% - 46px), calc(100% - 56px) 100%, 0% 100%, 0% 46px)",
          }}
        >
          {/* Full-Bleed Light Background Image */}
          <img
            src="/light-bg.png"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-125 sm:scale-100 origin-center select-none"
          />

          {/* Base Concrete/Paper Lighting & Edge Vignette */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 34% 38%, rgba(236, 233, 226, 0.24) 0%, rgba(220, 217, 209, 0.34) 50%, rgba(174, 170, 160, 0.5) 100%)",
            }}
          />

          {/* Top-Left Diagonal Bevel Fold Shadow */}
          <div
            className="pointer-events-none hidden sm:block absolute top-0 left-0 h-32 w-32 bg-gradient-to-br from-black/25 via-black/5 to-transparent"
            style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
          />

          {/* Top-Right Folded Corner Flap & Shadow */}
          <div
            className="pointer-events-none hidden sm:block absolute top-0 right-0 h-40 w-52 bg-gradient-to-bl from-black/22 via-white/30 to-transparent"
            style={{ clipPath: "polygon(32% 0, 100% 0, 100% 100%, 58% 68%)" }}
          />

          {/* Top Edge Cyan/Teal Rim Highlight */}
          <div className="pointer-events-none absolute top-0 left-[14%] right-[48%] h-[3px] bg-gradient-to-r from-transparent via-[#5DF7E4] to-transparent opacity-90" />

          {/* Inner Centered Content Container */}
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-10 lg:px-14">
            {/* Distressed Grunge Clapperboard Graphic on Right */}
            <div className="pointer-events-none hidden sm:block absolute right-4 lg:right-8 -top-3 w-56 lg:w-72 opacity-[0.26] mix-blend-multiply select-none -rotate-[13deg]">
              <svg viewBox="0 0 260 230" fill="none" className="w-full h-auto">
                <g transform="rotate(-17 28 76)">
                  <rect x="24" y="46" width="206" height="29" rx="2" fill="#52504A" />
                  <path
                    d="M48 46L66 75H88L70 46H48ZM98 46L116 75H138L120 46H98ZM148 46L166 75H188L170 46H148ZM198 46L216 75H230V46H198Z"
                    fill="#DCD9D1"
                  />
                </g>
                <rect x="24" y="84" width="206" height="27" rx="2" fill="#4A4842" />
                <path
                  d="M46 84L64 111H86L68 84H46ZM96 84L114 111H136L118 84H96ZM146 84L164 111H186L168 84H146ZM196 84L214 111H230V84H196Z"
                  fill="#DCD9D1"
                />
                <circle cx="34" cy="97" r="4" fill="#DCD9D1" />
                <circle cx="34" cy="81" r="3.5" fill="#DCD9D1" />
                <rect x="24" y="113" width="206" height="106" rx="3" fill="#57554F" />
                <line x1="36" y1="141" x2="218" y2="141" stroke="#DCD9D1" strokeWidth="2.5" opacity="0.75" />
                <line x1="36" y1="167" x2="218" y2="167" stroke="#DCD9D1" strokeWidth="2" opacity="0.65" />
                <line x1="126" y1="141" x2="126" y2="207" stroke="#DCD9D1" strokeWidth="2" opacity="0.65" />
              </svg>
            </div>

            {/* Eyebrow + Heading + Subtext */}
            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-[11px] sm:text-xs font-extrabold tracking-[0.2em] uppercase text-[#11191B] mb-2">
                <span className="h-[2.5px] w-5 bg-[#1DB9A5]" />
                <span>ABOUT US</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-black tracking-tight leading-[1.06] text-[#11191B]">
                The Creative Partner
                <span className="block mt-0.5">
                  for <span className="text-[#129E8E]">Growing Brands.</span>
                </span>
              </h2>

              <p className="mt-3 max-w-[600px] text-sm sm:text-[15.5px] lg:text-[16.5px] leading-[1.55] text-[#1D2426] font-medium">
                Studio Founders is an iPhone-first creative production studio
                helping camera-shy founders and growing brands turn everyday
                stories into high-impact content and real results.
              </p>
            </div>

            {/* Bottom 2 Cards: 1 Line on Laptop/Desktop, Compact Stacked Cards on Mobile */}
            <div className="relative z-20 isolate mt-5 sm:mt-6 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5 max-w-[345px] mx-auto md:mx-0 md:max-w-4xl">
              {/* Our Mission Card */}
              <div
                className={`group relative overflow-hidden px-4 py-3.5 sm:px-6 sm:py-5 text-white transition-all duration-300 md:hover:scale-[1.03] hover:shadow-[0_20px_40px_rgba(29,185,165,0.22)] ${
                  isVisible ? "animate-about-card-1" : "opacity-0"
                }`}
                style={{
                  borderRadius: "18px",
                  backgroundColor: "#041619",
                  backgroundImage:
                    "radial-gradient(150px circle at 12% 95%, rgba(29, 185, 165, 0.38) 0%, rgba(29, 185, 165, 0.08) 55%, transparent 100%), linear-gradient(135deg, #062226 0%, #041316 55%, #030E10 100%)",
                  border: "1px solid rgba(45, 226, 204, 0.34)",
                  boxShadow: "0 14px 30px rgba(0, 0, 0, 0.42)",
                }}
              >
                {/* Hover Light Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#52FFEE]/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />

                <div
                  className="pointer-events-none absolute top-0 left-[18%] right-[18%] h-[2px]"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, #52FFEE 50%, transparent 100%)",
                    boxShadow: "0 0 14px 2px rgba(45, 226, 204, 0.85)",
                  }}
                />

                {/* Mobile Watermark Letter M */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none md:hidden absolute -top-2 right-3 text-6xl font-black text-[#26F0D6]/20 select-none leading-none transition-transform duration-300 group-hover:scale-110"
                >
                  M
                </span>

                <div className="relative z-10 flex flex-col gap-2 sm:gap-2.5">
                  <div className="flex items-center gap-3">
                    <div
                      className="shrink-0 text-[#26F0D6] transition-transform duration-300 group-hover:scale-110"
                      style={{
                        filter: "drop-shadow(0 0 8px rgba(38, 240, 214, 0.75))",
                      }}
                    >
                      <svg
                        viewBox="0 0 48 48"
                        fill="none"
                        className="h-9 w-9 sm:h-10 sm:w-10"
                      >
                        <circle
                          cx="22"
                          cy="26"
                          r="15"
                          stroke="currentColor"
                          strokeWidth="2.8"
                        />
                        <circle
                          cx="22"
                          cy="26"
                          r="9"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        />
                        <circle cx="22" cy="26" r="3" fill="currentColor" />
                        <path
                          d="M22 26L39 9M39 9H31M39 9V17"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                    <span
                      aria-hidden="true"
                      className="h-6 w-[1.5px] bg-[#26F0D6]/45 shrink-0"
                    />

                    <h3 className="text-base sm:text-xl font-extrabold text-white tracking-tight leading-snug">
                      Our Mission
                    </h3>
                  </div>

                  <p className="text-[11.5px] sm:text-[13.5px] leading-[1.48] text-[#D7E2E1]">
                    To create impactful, high-quality iPhone content and creative
                    solutions that help brands grow.
                  </p>
                </div>
              </div>

              {/* Our Vision Card */}
              <div
                className={`group relative overflow-hidden px-4 py-3.5 sm:px-6 sm:py-5 text-white transition-all duration-300 md:hover:scale-[1.03] hover:shadow-[0_20px_40px_rgba(245,158,11,0.2)] ${
                  isVisible ? "animate-about-card-2" : "opacity-0"
                }`}
                style={{
                  borderRadius: "18px",
                  backgroundColor: "#0A0B0C",
                  backgroundImage:
                    "radial-gradient(150px circle at 12% 95%, rgba(245, 158, 11, 0.34) 0%, rgba(245, 158, 11, 0.07) 55%, transparent 100%), linear-gradient(135deg, #1B130B 0%, #0D0E0F 55%, #08090A 100%)",
                  border: "1px solid rgba(251, 191, 36, 0.32)",
                  boxShadow: "0 14px 30px rgba(0, 0, 0, 0.42)",
                }}
              >
                {/* Hover Light Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#FBBF24]/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />

                <div
                  className="pointer-events-none absolute top-0 left-[18%] right-[18%] h-[2px]"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, #FBBF24 50%, transparent 100%)",
                    boxShadow: "0 0 14px 2px rgba(245, 158, 11, 0.8)",
                  }}
                />

                {/* Mobile Watermark Letter V */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none md:hidden absolute -top-2 right-3 text-6xl font-black text-[#FBBF24]/20 select-none leading-none transition-transform duration-300 group-hover:scale-110"
                >
                  V
                </span>

                <div className="relative z-10 flex flex-col gap-2 sm:gap-2.5">
                  <div className="flex items-center gap-3">
                    <div
                      className="shrink-0 text-[#FBBF24] transition-transform duration-300 group-hover:scale-110"
                      style={{
                        filter: "drop-shadow(0 0 8px rgba(251, 191, 36, 0.75))",
                      }}
                    >
                      <svg
                        viewBox="0 0 48 48"
                        fill="none"
                        className="h-9 w-9 sm:h-10 sm:w-10"
                      >
                        <path
                          d="M5 24C9.5 15.5 16 12 24 12C32 12 38.5 15.5 43 24C38.5 32.5 32 36 24 36C16 36 9.5 32.5 5 24Z"
                          stroke="currentColor"
                          strokeWidth="2.8"
                          strokeLinejoin="round"
                        />
                        <circle
                          cx="24"
                          cy="24"
                          r="6.5"
                          stroke="currentColor"
                          strokeWidth="2.8"
                        />
                        <circle cx="24" cy="24" r="2.2" fill="currentColor" />
                      </svg>
                    </div>

                    <span
                      aria-hidden="true"
                      className="h-6 w-[1.5px] bg-[#FBBF24]/45 shrink-0"
                    />

                    <h3 className="text-base sm:text-xl font-extrabold text-white tracking-tight leading-snug">
                      Our Vision
                    </h3>
                  </div>

                  <p className="text-[11.5px] sm:text-[13.5px] leading-[1.48] text-[#E2DFDA]">
                    To be a leading mobile-first creative studio that empowers
                    stories, brands, and founders across the region.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}