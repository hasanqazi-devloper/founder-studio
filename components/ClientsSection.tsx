"use client";

import React, { useEffect, useRef, useState } from "react";

interface ClientBrand {
  id: string;
  name: string;
  renderMark: () => React.ReactNode;
}

const CLIENT_BRANDS: ClientBrand[] = [
  {
    id: "cheema-properties",
    name: "Cheema Properties",
    renderMark: () => (
      <div className="flex items-center gap-3.5 text-[#F3E7D9] transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 text-[#28E8D0] transition-transform duration-300 group-hover:scale-110"
        >
          <path
            d="M18 4L31 11.5V24.5L18 32L5 24.5V11.5L18 4Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M12 25V16.5L18 12.5L24 16.5V25"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <rect
            x="15.5"
            y="19"
            width="5"
            height="6"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
        <div className="text-left leading-[1.12]">
          <div className="text-base sm:text-xl font-extrabold tracking-tight text-white">
            Cheema
          </div>
          <div className="text-xs sm:text-sm font-medium text-[#F3E7D9]/75">
            Properties
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "harmain-foods",
    name: "Harmain Foods",
    renderMark: () => (
      <div className="flex items-center gap-3.5 text-[#F3E7D9] transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-10 w-10 sm:h-12 sm:w-12 shrink-0 text-[#28E8D0] transition-transform duration-300 group-hover:scale-110"
        >
          <path
            d="M18 28V9M18 14C14 14 11 11 10 8C13.5 8.5 16.5 10.5 18 14ZM18 14C22 14 25 11 26 8C22.5 8.5 19.5 10.5 18 14ZM18 20C13 20 9.5 17.5 8 15C12 15 15.5 16.8 18 20ZM18 20C23 20 26.5 17.5 28 15C24 15 20.5 16.8 18 20ZM18 25C14.5 25 12 23.2 10.5 21.5C13.5 21.5 16 22.8 18 25ZM18 25C21.5 25 24 23.2 25.5 21.5C22.5 21.5 20 22.8 18 25Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <div className="text-left leading-[1.12]">
          <div className="text-base sm:text-xl font-extrabold tracking-tight text-white">
            Harmain
          </div>
          <div className="text-xs sm:text-sm font-medium text-[#F3E7D9]/75">
            Foods
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "hairganic",
    name: "Hairganic",
    renderMark: () => (
      <div className="inline-flex items-start text-white transition-transform duration-300 group-hover:scale-105">
        <span className="text-xl sm:text-2xl font-bold tracking-tight">
          Hairganic
        </span>
        <span className="ml-0.5 text-xs font-bold text-[#28E8D0]">®</span>
      </div>
    ),
  },
  {
    id: "roxispice",
    name: "ROXISPICE",
    renderMark: () => (
      <div className="inline-flex items-start text-white transition-transform duration-300 group-hover:scale-105">
        <span className="text-lg sm:text-2xl font-extrabold tracking-[0.14em] uppercase">
          ROXISPICE
        </span>
        <span className="ml-0.5 text-xs font-bold text-[#28E8D0]">®</span>
      </div>
    ),
  },
  {
    id: "gobis",
    name: "GOBI'S",
    renderMark: () => (
      <div className="inline-flex items-start text-white transition-transform duration-300 group-hover:scale-105">
        <span className="text-xl sm:text-2xl font-black tracking-[0.06em] uppercase">
          GOBI&apos;S
        </span>
        <span className="ml-0.5 text-xs font-bold text-[#28E8D0]">®</span>
      </div>
    ),
  },
];

export default function ClientsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [headerVisible, setHeaderVisible] = useState(false);
  const repeatedBrands = [...CLIENT_BRANDS, ...CLIENT_BRANDS, ...CLIENT_BRANDS];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHeaderVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHeaderVisible(true);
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
      id="clients"
      className="relative w-full bg-[#091315] text-[#F3E7D9] py-10 sm:py-14 lg:py-16 overflow-hidden"
    >
      {/* Seamless Continuous Logo Slider & Reveal Keyframes */}
      <style jsx>{`
        @keyframes clientLogoMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.3333%);
          }
        }
        @keyframes clientHeaderReveal {
          0% {
            opacity: 0;
            transform: translateY(14px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .client-marquee-track {
          display: flex;
          width: max-content;
          animation: clientLogoMarquee 24s linear infinite;
        }
        .client-marquee-wrapper:hover .client-marquee-track {
          animation-play-state: paused;
        }
        .animate-client-header {
          animation: clientHeaderReveal 550ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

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
            "radial-gradient(circle at 50% 25%, rgba(29,185,165,0.14) 0%, transparent 52%), radial-gradient(circle at 15% 85%, rgba(245,158,11,0.08) 0%, transparent 45%), linear-gradient(180deg, rgba(7,17,19,0.58) 0%, rgba(9,19,21,0.78) 100%)",
        }}
      />

      {/* Subtle Top & Bottom Accent Lines */}
      <div className="pointer-events-none hidden sm:block absolute top-0 left-[8%] right-[6%] h-[1.5px] bg-gradient-to-r from-transparent via-[#28E8D0]/65 to-transparent" />
      <div className="pointer-events-none hidden sm:block absolute bottom-0 left-[12%] right-[12%] h-[1.5px] bg-gradient-to-r from-amber-500/35 via-[#1DB9A5]/25 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Eyebrow + Main Heading */}
        <div
          className={`text-center ${
            headerVisible ? "animate-client-header" : "opacity-0"
          }`}
        >
          <div className="inline-flex items-center justify-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#F3E7D9]/85 mb-2">
            <span className="h-[2px] w-4 bg-[#1DB9A5]" />
            <span>OUR CLIENTS</span>
            <span className="h-[2px] w-4 bg-[#1DB9A5]" />
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-[#F3E7D9]">
            Trusted by{" "}
            <span className="text-[#1DB9A5]">Leading Brands.</span>
          </h2>
        </div>

        {/* Continuous Smooth Moving Logo Slider */}
        <div className="client-marquee-wrapper relative mt-8 sm:mt-10 overflow-hidden">
          {/* Soft Left & Right Edge Fade Masks (No Heavy Black Shadow) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-12 bg-gradient-to-r from-[#091315]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-12 bg-gradient-to-l from-[#091315]/55 to-transparent"
          />

          <div className="client-marquee-track items-center py-1">
            {repeatedBrands.map((brand, idx) => (
              <div
                key={`${brand.id}-${idx}`}
                className="flex items-center shrink-0"
              >
                <div className="group relative flex items-center justify-center px-6 sm:px-9 lg:px-11 py-2.5 rounded-2xl border border-white/[0.07] bg-white/[0.03] overflow-hidden hover:scale-[1.06] hover:border-[#28E8D0]/55 hover:bg-white/[0.07] hover:shadow-[0_10px_28px_rgba(40,232,208,0.16)] transition-all duration-300">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#28E8D0]/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />
                  <div className="relative z-10">{brand.renderMark()}</div>
                </div>

                <span
                  aria-hidden="true"
                  className="mx-3 sm:mx-5 h-8 w-[1px] bg-[#F3E7D9]/15 shrink-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}