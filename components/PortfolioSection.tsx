"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
  Smartphone,
  Film,
} from "lucide-react";

interface ReelItem {
  id: string;
  title: string;
  client: string;
  category: string;
  duration: string;
  spec: string;
  image: string;
  summary: string;
}

const REEL_ITEMS: ReelItem[] = [
  {
    id: "modern-estate",
    title: "Architectural Villa Walkthrough",
    client: "Apex Realty Group",
    category: "9:16 Reel • Shot on iPhone",
    duration: "0:42",
    spec: "4K 60fps • Log",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    summary:
      "Golden-hour vertical camera movement and pacing crafted for real estate reels and founder property tours.",
  },
  {
    id: "artisan-burger",
    title: "Signature Smash Hook Reel",
    client: "Buns & Ember Kitchen",
    category: "9:16 Reel • Paid & Organic",
    duration: "0:28",
    spec: "4K 60fps • Macro",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    summary:
      "Fast-cut vertical food hooks and crisp studio texture shot on iPhone Pro for high-retention social feeds.",
  },
  {
    id: "founder-podcast",
    title: "Founder Authority Clip",
    client: "Tariq Mahmood",
    category: "9:16 Reel • Founder Story",
    duration: "0:54",
    spec: "4K 30fps • Studio Mic",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80",
    summary:
      "Natural, camera-shy founder delivery turned into a clean vertical clip with clear hook and story flow.",
  },
  {
    id: "studio-lookbook",
    title: "Behind The Lens Reel",
    client: "Kora Living",
    category: "9:16 Reel • Brand Lookbook",
    duration: "0:35",
    spec: "4K 60fps • Gimbal",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    summary:
      "Vertical interior storytelling highlighting warm light, room flow, and brand identity.",
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [selectedReel, setSelectedReel] = useState<ReelItem | null>(null);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const total = REEL_ITEMS.length;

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
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideDir("next");
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (isPaused || selectedReel) return;
    const timer = setInterval(() => {
      setSlideDir("next");
      setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
    }, 4800);
    return () => clearInterval(timer);
  }, [isPaused, selectedReel, total]);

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

  const leftIndex = (activeIndex - 1 + total) % total;
  const centerIndex = activeIndex;
  const rightIndex = (activeIndex + 1) % total;

  const visibleReels = [
    { reel: REEL_ITEMS[leftIndex], position: "left" as const },
    { reel: REEL_ITEMS[centerIndex], position: "center" as const },
    { reel: REEL_ITEMS[rightIndex], position: "right" as const },
  ];

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full bg-[#F2EDE4] text-[#091315] py-9 sm:py-12 lg:py-14 overflow-hidden"
    >
      <style jsx>{`
        @keyframes reelSlideRight {
          0% {
            opacity: 0.45;
            transform: translateX(24px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes reelSlideLeft {
          0% {
            opacity: 0.45;
            transform: translateX(-24px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes reelPlayPulse {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(40, 232, 208, 0.45);
          }
          50% {
            box-shadow: 0 0 0 11px rgba(40, 232, 208, 0);
          }
        }
        @keyframes portfolioSectionReveal {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-reel-next {
          animation: reelSlideRight 450ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-reel-prev {
          animation: reelSlideLeft 450ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-reel-play {
          animation: reelPlayPulse 2.4s ease-in-out infinite;
        }
        .animate-portfolio-reveal {
          animation: portfolioSectionReveal 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Full-Bleed Light Background Image */}
      <img
        src="/light-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-125 sm:scale-100 origin-center select-none"
      />

      {/* Subtle Softening Overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 25%, rgba(242, 237, 228, 0.35) 0%, transparent 50%), linear-gradient(180deg, rgba(245, 241, 233, 0.35) 0%, rgba(235, 228, 216, 0.45) 100%)",
        }}
      />

      {/* Sharp Angled Geometric Top & Bottom Cuts */}
      <div
        className="pointer-events-none absolute top-0 left-0 right-0 h-4 bg-[#091315]"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 18%, 2.5% 100%, 0 100%)" }}
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-4 bg-[#091315]"
        style={{ clipPath: "polygon(0 82%, 97.5% 0, 100% 0, 100% 100%, 0 100%)" }}
      />

      <div
        className={`relative z-10 mx-auto max-w-7xl px-3 sm:px-6 lg:px-8 ${
          isVisible ? "animate-portfolio-reveal" : "opacity-0"
        }`}
      >
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 px-1 sm:px-0">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#091315]/85 mb-1.5">
              <span className="h-[2px] w-4 bg-[#139A8B]" />
              <span>OUR REELS &amp; PORTFOLIO</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.06] text-[#091315]">
              Vertical Stories
              <br />
              Built <span className="text-[#139A8B]">to Stop Scroll.</span>
            </h2>
          </div>

          {/* Desktop CTA Pill Button */}
          <div className="hidden md:flex items-center">
            <a
              href="#consultation"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#091315]/35 bg-[#F6F1E7]/75 px-5 py-2.5 text-xs lg:text-sm font-bold text-[#091315] hover:scale-[1.04] hover:border-[#139A8B] hover:bg-[#091315] hover:text-[#F3E7D9] transition-all duration-200 cursor-pointer"
            >
              <span>Book Your Shoot</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" />
            </a>
          </div>
        </div>

        {/* ==================== 9:16 VERTICAL REEL SHOWCASE (SIDES ON MOBILE & DESKTOP) ==================== */}
        <div
          className="mt-6 md:mt-8 flex items-center justify-center gap-1.5 sm:gap-4 md:gap-6"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous reel"
            className="flex h-8 w-8 sm:h-10 sm:w-10 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-full border border-[#091315]/40 bg-[#F6F1E7]/85 text-[#091315] hover:scale-105 hover:border-[#139A8B] hover:bg-[#091315] hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4 md:h-5 md:w-5 stroke-[2.2]" />
          </button>

          <div className="flex flex-1 max-w-4xl items-center justify-center gap-1.5 sm:gap-4 md:gap-6 py-2 overflow-hidden">
            {visibleReels.map(({ reel, position }) => {
              const isCenter = position === "center";
              const animClass =
                slideDir === "next" ? "animate-reel-next" : "animate-reel-prev";

              return (
                <button
                  key={`${position}-${reel.id}-${activeIndex}`}
                  type="button"
                  onClick={() => {
                    if (position === "left") handlePrev();
                    else if (position === "right") handleNext();
                    else setSelectedReel(reel);
                  }}
                  aria-label={
                    isCenter ? `Preview ${reel.title}` : `Focus ${reel.title}`
                  }
                  className={`group relative aspect-[9/16] rounded-[18px] sm:rounded-[26px] overflow-hidden bg-[#091315] text-left cursor-pointer transition-all duration-500 ${
                    isCenter
                      ? `${animClass} w-[185px] sm:w-[245px] md:w-[270px] lg:w-[285px] shrink-0 z-20 scale-100 opacity-100 ring-2 ring-[#139A8B]/80 shadow-[0_20px_42px_rgba(9,19,21,0.3)] hover:scale-[1.03] hover:shadow-[0_26px_52px_rgba(19,154,139,0.28)]`
                      : "block w-[58px] sm:w-[155px] md:w-[195px] lg:w-[210px] shrink-0 z-10 scale-[0.9] opacity-60 hover:scale-[0.95] hover:opacity-90 shadow-[0_10px_22px_rgba(9,19,21,0.16)]"
                  }`}
                >
                  {/* Hover Light Sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  />

                  {/* Reel Placeholder Visual */}
                  <img
                    src={reel.image}
                    alt={reel.title}
                    className={`h-full w-full object-cover object-center transition-transform duration-700 ${
                      isCenter ? "group-hover:scale-108" : "group-hover:scale-105"
                    }`}
                  />

                  {/* Reel Frame Overlay */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(9,19,21,0.45) 0%, rgba(9,19,21,0.12) 38%, rgba(9,19,21,0.25) 62%, rgba(9,19,21,0.92) 100%)",
                    }}
                  />

                  {/* Top Reel Format & Duration Badges (Hidden on Narrow Mobile Side Cards) */}
                  <div
                    className={`relative z-10 items-center justify-between gap-2 p-2.5 sm:p-3.5 ${
                      isCenter ? "flex" : "hidden sm:flex"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#091315]/75 backdrop-blur-xs px-2 sm:px-2.5 py-0.5 text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-[#28E8D0]">
                      <Film className="h-2.5 w-2.5" />
                      <span>9:16 REEL</span>
                    </span>

                    <span className="rounded-full bg-[#091315]/75 backdrop-blur-xs px-2 py-0.5 text-[9px] sm:text-[10px] font-semibold text-[#F3E7D9]/90">
                      {reel.duration}
                    </span>
                  </div>

                  {/* Center Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span
                      className={`flex items-center justify-center rounded-full border-[1.5px] border-white/90 bg-[#091315]/60 text-white backdrop-blur-[2px] transition-all duration-300 ${
                        isCenter
                          ? "animate-reel-play h-11 w-11 sm:h-14 sm:w-14 group-hover:scale-110 group-hover:border-[#28E8D0] group-hover:bg-[#091315]/85"
                          : "h-7 w-7 sm:h-10 sm:w-10 opacity-75 group-hover:scale-105"
                      }`}
                    >
                      <Play className="h-3.5 w-3.5 sm:h-5 sm:w-5 fill-white translate-x-[1px]" />
                    </span>
                  </div>

                  {/* Bottom Reel Placeholder Info (Shown on Center + sm+ Side Cards) */}
                  <div
                    className={`relative z-10 mt-auto flex flex-col justify-end p-3 sm:p-4 ${
                      isCenter ? "h-[calc(100%-44px)]" : "hidden sm:flex h-[calc(100%-44px)]"
                    }`}
                  >
                    <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#28E8D0] truncate">
                      {reel.client}
                    </span>
                    <h3 className="mt-0.5 text-xs sm:text-base font-extrabold text-white leading-snug line-clamp-2">
                      {reel.title}
                    </h3>
                    <div className="mt-1.5 flex items-center justify-between text-[10px] text-[#F3E7D9]/70">
                      <span>{reel.spec}</span>
                      {isCenter && (
                        <span className="font-semibold text-[#F3E7D9]">
                          Preview Reel
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next reel"
            className="flex h-8 w-8 sm:h-10 sm:w-10 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-full border border-[#091315]/40 bg-[#F6F1E7]/85 text-[#091315] hover:scale-105 hover:border-[#139A8B] hover:bg-[#091315] hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4 md:h-5 md:w-5 stroke-[2.2]" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-4 sm:mt-6 flex items-center justify-center gap-2">
          {REEL_ITEMS.map((reel, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => {
                  setSlideDir(idx >= activeIndex ? "next" : "prev");
                  setActiveIndex(idx);
                }}
                aria-label={`Go to ${reel.title}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  isActive
                    ? "w-6 bg-[#139A8B]"
                    : "w-2 bg-[#091315]/25 hover:bg-[#091315]/45"
                }`}
              />
            );
          })}
        </div>
      </div>

      {/* 9:16 Vertical Reel Preview Modal */}
      {selectedReel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091315]/85 backdrop-blur-sm p-4"
          onClick={() => setSelectedReel(null)}
        >
          <div
            className="relative w-full max-w-sm rounded-3xl border border-[#1DB9A5]/35 bg-[#091315] text-[#F3E7D9] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[9/14] w-full bg-black">
              <img
                src={selectedReel.image}
                alt={selectedReel.title}
                className="h-full w-full object-cover"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(9,19,21,0.35) 0%, rgba(9,19,21,0.15) 45%, rgba(9,19,21,0.95) 100%)",
                }}
              />

              <button
                type="button"
                onClick={() => setSelectedReel(null)}
                aria-label="Close reel preview"
                className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#091315]/80 text-white hover:text-[#28E8D0] transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative z-10 flex h-full flex-col justify-end p-5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#28E8D0]">
                  <Smartphone className="h-3.5 w-3.5" />
                  <span>{selectedReel.category}</span>
                </div>

                <h3 className="mt-1.5 text-xl font-extrabold text-white">
                  {selectedReel.title}
                </h3>

                <p className="mt-1 text-xs font-semibold text-[#F3E7D9]/75">
                  {selectedReel.client} • {selectedReel.duration} •{" "}
                  {selectedReel.spec}
                </p>

                <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#F3E7D9]/85">
                  {selectedReel.summary}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
