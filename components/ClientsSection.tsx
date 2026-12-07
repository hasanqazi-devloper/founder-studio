"use client";

import React, { useEffect, useRef, useState } from "react";

interface ClientLogoItem {
  id: string;
  name: string;
  image: string;
}

const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: "bb-associates",
    name: "B&B Associates",
    image: "/b&b.png",
  },
  {
    id: "ideas-marketing",
    name: "Ideas Marketing",
    image: "/ideas.png",
  },
  {
    id: "linkedin-school",
    name: "LinkedIn School",
    image: "/linekdin-school.png",
  },
  {
    id: "dot-properties",
    name: "dot.properties",
    image: "/dot-property.png",
  },
];

export default function ClientsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [headerVisible, setHeaderVisible] = useState(false);
  const repeatedLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];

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
      className="relative w-full bg-[#091315] text-[#F3E7D9] py-6 sm:py-8 lg:py-9 overflow-hidden"
    >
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
            "radial-gradient(circle at 50% 25%, rgba(29,185,165,0.14) 0%, transparent 52%), radial-gradient(circle at 15% 85%, rgba(245,158,11,0.08) 0%, transparent 45%), linear-gradient(180deg, rgba(9,19,21,0.52) 0%, rgba(9,19,21,0.68) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center ${
            headerVisible ? "animate-client-header" : "opacity-0"
          }`}
        >
          {/* <div className="inline-flex items-center justify-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#F3E7D9]/85 mb-1.5">
            <span className="h-[2px] w-4 bg-[#1DB9A5]" />
            <span>COLLABORATED WITH • WE MAKE THE SHOW</span>
            <span className="h-[2px] w-4 bg-[#1DB9A5]" />
          </div> */}

          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-[#F3E7D9]">
            Collaborated with{" "}
            {/* <span className="text-[#1DB9A5]">We make the Show.</span> */}
          </h2>
        </div>

        <div className="client-marquee-wrapper relative mt-5 sm:mt-6 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-6 sm:w-12 bg-gradient-to-r from-[#091315]/55 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-6 sm:w-12 bg-gradient-to-l from-[#091315]/55 to-transparent"
          />

          <div className="client-marquee-track items-center py-0.5">
            {repeatedLogos.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex items-center shrink-0"
              >
                <div className="group relative flex h-16 sm:h-20 w-36 sm:w-44 items-center justify-center px-4 py-2.5 rounded-2xl border border-white/15 bg-white/95 overflow-hidden hover:scale-[1.05] hover:border-[#28E8D0] hover:shadow-[0_10px_28px_rgba(40,232,208,0.2)] transition-all duration-300">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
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
