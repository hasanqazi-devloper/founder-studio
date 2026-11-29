"use client";

import React from "react";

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
      <div className="flex items-center gap-2.5 text-[#F3E7D9]">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-white"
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
          <div className="text-xs sm:text-sm font-extrabold tracking-tight text-white">
            Cheema
          </div>
          <div className="text-[10px] sm:text-xs font-medium text-[#F3E7D9]/75">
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
      <div className="flex items-center gap-2.5 text-[#F3E7D9]">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-7 w-7 sm:h-8 sm:w-8 shrink-0 text-white"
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
          <div className="text-xs sm:text-sm font-extrabold tracking-tight text-white">
            Harmain
          </div>
          <div className="text-[10px] sm:text-xs font-medium text-[#F3E7D9]/75">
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
      <div className="inline-flex items-start text-white">
        <span className="text-sm sm:text-base font-bold tracking-tight">
          Hairganic
        </span>
        <span className="ml-0.5 text-[9px] font-bold text-[#F3E7D9]/75">
          ®
        </span>
      </div>
    ),
  },
  {
    id: "roxispice",
    name: "ROXISPICE",
    renderMark: () => (
      <div className="inline-flex items-start text-white">
        <span className="text-xs sm:text-sm font-extrabold tracking-[0.14em] uppercase">
          ROXISPICE
        </span>
        <span className="ml-0.5 text-[9px] font-bold text-[#F3E7D9]/75">
          ®
        </span>
      </div>
    ),
  },
  {
    id: "gobis",
    name: "GOBI'S",
    renderMark: () => (
      <div className="inline-flex items-start text-white">
        <span className="text-sm sm:text-base font-black tracking-[0.06em] uppercase">
          GOBI&apos;S
        </span>
        <span className="ml-0.5 text-[9px] font-bold text-[#F3E7D9]/75">
          ®
        </span>
      </div>
    ),
  },
];

export default function ClientsSection() {
  return (
    <section
      id="clients"
      className="relative w-full bg-[#091315] text-[#F3E7D9] py-8 sm:py-10 lg:py-11 overflow-hidden"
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
            "radial-gradient(circle at 80% 25%, rgba(29,185,165,0.12) 0%, transparent 50%), radial-gradient(circle at 15% 85%, rgba(245,158,11,0.08) 0%, transparent 45%), linear-gradient(180deg, rgba(7,17,19,0.58) 0%, rgba(9,19,21,0.78) 100%)",
        }}
      />

      {/* Subtle Top & Bottom Accent Lines */}
      <div className="pointer-events-none hidden sm:block absolute top-0 left-[8%] right-[6%] h-[1.5px] bg-gradient-to-r from-transparent via-[#28E8D0]/65 to-transparent" />
      <div className="pointer-events-none hidden sm:block absolute bottom-0 left-[12%] right-[12%] h-[1.5px] bg-gradient-to-r from-amber-500/35 via-[#1DB9A5]/25 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow + Main Heading */}
        <div>
          <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#F3E7D9]/85 mb-1.5">
            <span className="h-[2px] w-4 bg-[#1DB9A5]" />
            <span>OUR CLIENTS</span>
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[38px] font-extrabold tracking-tight leading-[1.12] text-[#F3E7D9]">
            Trusted by{" "}
            <span className="text-[#1DB9A5]">Leading Brands.</span>
          </h2>
        </div>

        {/* Brands Strip (Mobile Wrap + Desktop Single Row with Dividers) */}
        <div className="mt-5 sm:mt-6 flex flex-wrap lg:flex-nowrap items-center justify-between gap-y-4 gap-x-4">
          {CLIENT_BRANDS.map((brand, idx) => (
            <React.Fragment key={brand.id}>
              <div className="flex items-center justify-center px-1 sm:px-2 py-0.5 opacity-90 hover:opacity-100 transition-opacity">
                {brand.renderMark()}
              </div>

              {idx < CLIENT_BRANDS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:block h-8 w-[1px] bg-[#F3E7D9]/15 shrink-0"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}