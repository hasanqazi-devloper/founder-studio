"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
  Smartphone,
} from "lucide-react";

interface PortfolioStory {
  id: string;
  title: string;
  client: string;
  category: string;
  image: string;
  summary: string;
}

const PORTFOLIO_STORIES: PortfolioStory[] = [
  {
    id: "modern-estate",
    title: "Architectural Villa Launch",
    client: "Apex Realty Group",
    category: "Real Estate Film • Shot on iPhone",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Golden-hour gimbal walkthrough and vertical social cutdowns filmed on iPhone Pro rig.",
  },
  {
    id: "artisan-burger",
    title: "Signature Smash Campaign",
    client: "Buns & Ember Kitchen",
    category: "Commercial Ad • Shot on iPhone",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    summary:
      "High-contrast macro food sequences and fast-paced hooks built for paid social ads.",
  },
  {
    id: "founder-podcast",
    title: "Founder Authority Series",
    client: "Tariq Mahmood",
    category: "Podcast & Reels • Shot on iPhone",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Multi-angle studio talking-head episodes turned into high-retention weekly clips.",
  },
  {
    id: "studio-lookbook",
    title: "Behind The Lens Reel",
    client: "Kora Living",
    category: "Brand Story • Shot on iPhone",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    summary:
      "Warm interior storytelling capturing texture, movement, and natural studio light.",
  },
];

export default function Portfolio() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [selectedStory, setSelectedStory] = useState<PortfolioStory | null>(
    null
  );
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const total = PORTFOLIO_STORIES.length;

  const handlePrev = () => {
    setSlideDir("prev");
    setActiveIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setSlideDir("next");
    setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  // Subtle Auto-Slide (pauses on hover or when preview modal is open)
  useEffect(() => {
    if (isPaused || selectedStory) return;
    const timer = setInterval(() => {
      setSlideDir("next");
      setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, selectedStory, total]);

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

  const visibleCards = [
    { story: PORTFOLIO_STORIES[leftIndex], position: "left" as const },
    { story: PORTFOLIO_STORIES[centerIndex], position: "center" as const },
    { story: PORTFOLIO_STORIES[rightIndex], position: "right" as const },
  ];

  return (
    <section
      id="portfolio"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full bg-[#F2EDE4] text-[#091315] py-9 sm:py-12 lg:py-14 overflow-hidden"
    >
      {/* Custom Slide + Sheen + Play Pulse Animations */}
      <style jsx>{`
        @keyframes slideInFromRight {
          0% {
            opacity: 0.45;
            transform: translateX(26px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes slideInFromLeft {
          0% {
            opacity: 0.45;
            transform: translateX(-26px) scale(0.95);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes playRingPulse {
          0%,
          100% {
            box-shadow: 0 0 0 0 rgba(40, 232, 208, 0.45);
          }
          50% {
            box-shadow: 0 0 0 10px rgba(40, 232, 208, 0);
          }
        }
        .animate-center-next {
          animation: slideInFromRight 460ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-center-prev {
          animation: slideInFromLeft 460ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-play-pulse {
          animation: playRingPulse 2.4s ease-in-out infinite;
        }
      `}</style>

      {/* Full-Bleed Light Background Image (Mobile Zoomed, Desktop Full Fit) */}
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

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#091315]/85 mb-1.5">
              <span className="h-[2px] w-4 bg-[#139A8B]" />
              <span>OUR PORTFOLIO</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.06] text-[#091315]">
              Stories We&apos;ve
              <br />
              Brought <span className="text-[#139A8B]">to Life.</span>
            </h2>
          </div>

          {/* Desktop CTA Pill Button */}
          <div className="hidden md:flex items-center">
            <a
              href="#consultation"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#091315]/35 bg-[#F6F1E7]/75 px-5 py-2.5 text-xs lg:text-sm font-bold text-[#091315] hover:border-[#139A8B] hover:bg-[#091315] hover:text-[#F3E7D9] transition cursor-pointer"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" />
            </a>
          </div>
        </div>

        {/* ==================== CENTER-STAGE CLEAR + COMPACT BLURRED SIDE CARDS ==================== */}
        <div
          className="mt-5 md:mt-8 flex items-center gap-1.5 md:gap-4"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="flex h-8 w-8 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-full border border-[#091315]/40 bg-[#F6F1E7]/85 text-[#091315] hover:border-[#139A8B] hover:bg-[#091315] hover:text-white active:scale-95 transition cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4 md:h-5 md:w-5 stroke-[2.2]" />
          </button>

          {/* Center Large + Smaller Blurred Sides on Both Mobile & Desktop */}
          <div className="flex flex-1 items-center justify-center gap-1.5 md:gap-5 overflow-hidden py-2">
            {visibleCards.map(({ story, position }) => {
              const isCenter = position === "center";
              const centerAnimClass =
                slideDir === "next"
                  ? "animate-center-next"
                  : "animate-center-prev";

              return (
                <button
                  key={`${position}-${story.id}-${activeIndex}`}
                  type="button"
                  onClick={() => {
                    if (position === "left") {
                      handlePrev();
                    } else if (position === "right") {
                      handleNext();
                    } else {
                      setSelectedStory(story);
                    }
                  }}
                  aria-label={
                    isCenter ? `Play ${story.title}` : `Focus ${story.title}`
                  }
                  className={`group relative rounded-[18px] md:rounded-[22px] overflow-hidden bg-[#091315] text-left cursor-pointer transition-all duration-500 ${
                    isCenter
                      ? `${centerAnimClass} w-[78%] md:w-[54%] h-[162px] md:h-[255px] lg:h-[280px] shrink-0 z-20 scale-100 blur-0 opacity-100 ring-2 ring-[#139A8B]/70 shadow-[0_18px_38px_rgba(9,19,21,0.26)]`
                      : "w-[10%] md:w-[21%] h-[112px] md:h-[180px] lg:h-[200px] shrink-0 z-10 scale-[0.9] md:scale-[0.88] blur-[3px] md:blur-[3.5px] opacity-50 md:opacity-55 hover:opacity-75 hover:blur-[2px] shadow-[0_8px_18px_rgba(9,19,21,0.12)]"
                  }`}
                >
                  <img
                    src={story.image}
                    alt={story.title}
                    className={`h-full w-full object-cover object-center transition-transform duration-700 ${
                      isCenter ? "group-hover:scale-105" : ""
                    }`}
                  />

                  {/* Cinematic Hover Sheen on Center Card */}
                  {isCenter && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                  )}

                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: isCenter
                        ? "linear-gradient(180deg, rgba(9,19,21,0.06) 0%, rgba(9,19,21,0.22) 50%, rgba(9,19,21,0.86) 100%)"
                        : "linear-gradient(180deg, rgba(9,19,21,0.3) 0%, rgba(9,19,21,0.5) 55%, rgba(9,19,21,0.88) 100%)",
                    }}
                  />

                  {/* Center Play Button with Pulse Ring */}
                  <div
                    className={`absolute inset-0 items-center justify-center ${
                      isCenter ? "flex" : "hidden md:flex"
                    }`}
                  >
                    <span
                      className={`flex items-center justify-center rounded-full border-[1.5px] border-white/90 bg-[#091315]/50 text-white backdrop-blur-[2px] transition-all duration-300 ${
                        isCenter
                          ? "animate-play-pulse h-10 w-10 md:h-13 md:w-13 lg:h-14 lg:w-14 group-hover:scale-110 group-hover:border-[#28E8D0] group-hover:bg-[#091315]/80"
                          : "h-8 w-8 opacity-65"
                      }`}
                    >
                      <Play className="h-4 w-4 md:h-5 md:w-5 fill-white translate-x-[1px]" />
                    </span>
                  </div>

                  {/* Bottom Info Strip (Visible on Center Card) */}
                  <div
                    className={`relative z-10 flex h-full flex-col justify-end p-2.5 md:p-4 lg:p-5 ${
                      isCenter ? "opacity-100" : "opacity-0"
                    }`}
                  >
                    <span className="text-[9px] md:text-[11px] font-bold uppercase tracking-[0.14em] text-[#28E8D0] truncate">
                      {story.category}
                    </span>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <h3 className="text-[11px] md:text-base lg:text-lg font-extrabold text-white truncate">
                        {story.title}
                      </h3>
                      <span className="hidden md:inline text-[11px] font-semibold text-white/75 shrink-0">
                        {story.client}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="flex h-8 w-8 md:h-11 md:w-11 shrink-0 items-center justify-center rounded-full border border-[#091315]/40 bg-[#F6F1E7]/85 text-[#091315] hover:border-[#139A8B] hover:bg-[#091315] hover:text-white active:scale-95 transition cursor-pointer"
          >
            <ChevronRight className="h-4 w-4 md:h-5 md:w-5 stroke-[2.2]" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-4 sm:mt-6 flex items-center justify-center gap-2">
          {PORTFOLIO_STORIES.map((story, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={story.id}
                type="button"
                onClick={() => {
                  setSlideDir(idx >= activeIndex ? "next" : "prev");
                  setActiveIndex(idx);
                }}
                aria-label={`Go to ${story.title}`}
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

      {/* Interactive Story Preview Modal */}
      {selectedStory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091315]/85 backdrop-blur-sm p-4"
          onClick={() => setSelectedStory(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-2xl border border-[#1DB9A5]/30 bg-[#091315] text-[#F3E7D9] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-60 sm:h-72 w-full bg-black">
              <img
                src={selectedStory.image}
                alt={selectedStory.title}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedStory(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#091315]/80 text-white hover:text-[#28E8D0] transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#28E8D0]">
                <Smartphone className="h-3.5 w-3.5" />
                <span>{selectedStory.category}</span>
                <span className="text-[#F3E7D9]/40">•</span>
                <span className="text-[#F3E7D9]/70">{selectedStory.client}</span>
              </div>

              <h3 className="mt-2 text-xl sm:text-2xl font-extrabold text-white">
                {selectedStory.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#F3E7D9]/80">
                {selectedStory.summary}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}