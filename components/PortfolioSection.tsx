"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
  Sparkles,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

interface BeforeAfterPair {
  id: string;
  clientLabel: string;
  duration: string;
  before: {
    tag: string;
    title: string;
    detail: string;
    image: string;
  };
  after: {
    tag: string;
    title: string;
    detail: string;
    image: string;
  };
}

const TRANSFORMATION_PAIRS: BeforeAfterPair[] = [
  {
    id: "pair-1",
    clientLabel: "Client 01 • Founder Story",
    duration: "0:42",
    before: {
      tag: "BEFORE",
      title: "Dull Light & Hesitant Take",
      detail: "Flat room lighting, no hook structure, raw unframed clip.",
      image:
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80",
    },
    after: {
      tag: "AFTER • KREATIV",
      title: "Studio-Lit Story That Hooks",
      detail: "Key & rim lighting, guided delivery, clean vertical cut.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80",
    },
  },
  {
    id: "pair-2",
    clientLabel: "Client 02 • Product & Brand",
    duration: "0:35",
    before: {
      tag: "BEFORE",
      title: "Shaky Angle & Flat Audio",
      detail: "Handheld rush without proper framing or clear story flow.",
      image:
        "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=900&q=80",
    },
    after: {
      tag: "AFTER • KREATIV",
      title: "Crisp Rig & Ready-to-Post Cut",
      detail: "Balanced studio setup, sharp framing, high-impact pacing.",
      image:
        "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=900&q=80",
    },
  },
  {
    id: "pair-3",
    clientLabel: "Client 03 • Weekly Content",
    duration: "0:48",
    before: {
      tag: "BEFORE",
      title: "Waiting on 'Perfect' Moments",
      detail: "Inconsistent posting and overthinking before hitting record.",
      image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=900&q=80",
    },
    after: {
      tag: "AFTER • KREATIV",
      title: "Confident On-Camera Presence",
      detail: "Structured script flow, clean studio look, consistent drops.",
      image:
        "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
    },
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [selectedPair, setSelectedPair] = useState<BeforeAfterPair | null>(
    null
  );
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const total = TRANSFORMATION_PAIRS.length;
  const currentPair = TRANSFORMATION_PAIRS[activeIndex];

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
    if (isPaused || selectedPair) return;
    const timer = setInterval(() => {
      setSlideDir("next");
      setActiveIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
    }, 5200);
    return () => clearInterval(timer);
  }, [isPaused, selectedPair, total]);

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

  const animClass =
    slideDir === "next" ? "animate-pair-next" : "animate-pair-prev";

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full bg-[#F2EDE4] text-[#091315] py-7 sm:py-9 lg:py-11 overflow-hidden"
    >
      <style jsx>{`
        @keyframes pairSlideRight {
          0% {
            opacity: 0.4;
            transform: translateX(26px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes pairSlideLeft {
          0% {
            opacity: 0.4;
            transform: translateX(-26px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes sectionFadeUp {
          0% {
            opacity: 0;
            transform: translateY(16px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-pair-next {
          animation: pairSlideRight 450ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-pair-prev {
          animation: pairSlideLeft 450ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-section-up {
          animation: sectionFadeUp 550ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Full-Bleed Light Background Image */}
      <img
        src="/light-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-110 sm:scale-100 origin-center select-none"
      />

      {/* Seamless Warm Cream Overlay */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 25%, rgba(242, 237, 228, 0.32) 0%, transparent 50%), linear-gradient(180deg, rgba(242, 237, 228, 0.32) 0%, rgba(242, 237, 228, 0.42) 100%)",
        }}
      />

      <div
        className={`relative z-10 mx-auto max-w-6xl px-3.5 sm:px-6 lg:px-8 ${
          isVisible ? "animate-section-up" : "opacity-0"
        }`}
      >
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-3 px-0.5 sm:px-0">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#091315]/85 mb-1">
              <span className="h-[2px] w-4 bg-[#139A8B]" />
              <span>BEFORE &amp; AFTER • FOUNDER STORIES</span>
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight leading-[1.08] text-[#091315]">
              How Their Shoot{" "}
              <span className="text-[#139A8B]">Transformed.</span>
            </h2>
          </div>

          {/* Desktop CTA Pill Button */}
          <div className="hidden md:flex items-center">
            <a
              href="#consultation"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#091315]/35 bg-[#F6F1E7]/85 px-5 py-2.5 text-xs lg:text-sm font-bold text-[#091315] hover:scale-[1.04] hover:border-[#139A8B] hover:bg-[#091315] hover:text-[#F3E7D9] transition-all duration-200 cursor-pointer"
            >
              <span>Book Your Shoot</span>
              <ArrowRight className="h-4 w-4 stroke-[2]" />
            </a>
          </div>
        </div>

        {/* ==================== 2-CARD BEFORE / AFTER SLIDER ==================== */}
        <div
          className="mt-5 sm:mt-6 flex items-center gap-2 sm:gap-4"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous transformation pair"
            className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-[#091315]/35 bg-[#F6F1E7]/90 text-[#091315] shadow-sm hover:scale-105 hover:border-[#139A8B] hover:bg-[#091315] hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.2]" />
          </button>

          {/* 2 Cards Container (Desktop Side-by-Side, Mobile Stacked/Compact) */}
          <div
            key={`${currentPair.id}-${activeIndex}`}
            className={`${animClass} grid flex-1 grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-5`}
          >
            {/* CARD 1: BEFORE */}
            <div
              onClick={() => setSelectedPair(currentPair)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ")
                  setSelectedPair(currentPair);
              }}
              className="group relative flex flex-col justify-between rounded-[22px] sm:rounded-[26px] border border-[#091315]/25 bg-[#11191B] text-[#F3E7D9] overflow-hidden shadow-[0_12px_28px_rgba(9,19,21,0.18)] transition-all duration-300 hover:border-[#091315]/50 cursor-pointer"
            >
              <div className="relative h-44 sm:h-56 lg:h-64 w-full overflow-hidden bg-[#091315]">
                <img
                  src={currentPair.before.image}
                  alt={currentPair.before.title}
                  className="h-full w-full object-cover object-center grayscale contrast-75 brightness-75 transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(9,19,21,0.55) 0%, rgba(9,19,21,0.25) 50%, rgba(17,25,27,0.95) 100%)",
                  }}
                />

                {/* Top Badges */}
                <div className="relative z-10 flex items-center justify-between gap-2 p-3.5 sm:p-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#091315]/80 px-3 py-1 text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#F3E7D9]/80">
                    <AlertCircle className="h-3 w-3 text-amber-400" />
                    <span>{currentPair.before.tag}</span>
                  </span>

                  <span className="rounded-full bg-[#091315]/75 px-2.5 py-0.5 text-[10px] font-semibold text-[#F3E7D9]/70">
                    {currentPair.clientLabel}
                  </span>
                </div>
              </div>

              <div className="relative z-10 p-4 sm:p-5 pt-2 sm:pt-3">
                <h3 className="text-base sm:text-lg lg:text-xl font-extrabold text-white/90 leading-snug">
                  {currentPair.before.title}
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] text-[#F3E7D9]/70 leading-relaxed">
                  {currentPair.before.detail}
                </p>
              </div>
            </div>

            {/* CARD 2: AFTER */}
            <div
              onClick={() => setSelectedPair(currentPair)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ")
                  setSelectedPair(currentPair);
              }}
              className="group relative flex flex-col justify-between rounded-[22px] sm:rounded-[26px] border-2 border-[#139A8B] bg-[#091315] text-[#F3E7D9] overflow-hidden shadow-[0_16px_36px_rgba(19,154,139,0.22)] transition-all duration-300 hover:scale-[1.01] hover:border-[#28E8D0] cursor-pointer"
            >
              {/* Subtle Sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-[#28E8D0]/12 to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />

              <div className="relative h-44 sm:h-56 lg:h-64 w-full overflow-hidden bg-[#071113]">
                <img
                  src={currentPair.after.image}
                  alt={currentPair.after.title}
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(9,19,21,0.45) 0%, rgba(9,19,21,0.12) 48%, rgba(9,19,21,0.94) 100%)",
                  }}
                />

                {/* Top Badges */}
                <div className="relative z-10 flex items-center justify-between gap-2 p-3.5 sm:p-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#28E8D0] px-3 py-1 text-[10px] sm:text-[11px] font-black uppercase tracking-[0.14em] text-[#091315] shadow-[0_0_16px_rgba(40,232,208,0.45)]">
                    <Sparkles className="h-3 w-3" />
                    <span>{currentPair.after.tag}</span>
                  </span>

                  <span className="rounded-full border border-[#28E8D0]/35 bg-[#091315]/80 px-2.5 py-0.5 text-[10px] font-bold text-[#28E8D0]">
                    {currentPair.duration}
                  </span>
                </div>

                {/* Center Play Pill */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <span className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/85 bg-[#091315]/65 text-white shadow-[0_0_22px_rgba(40,232,208,0.4)] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#28E8D0] group-hover:text-[#091315]">
                    <Play className="h-4 w-4 sm:h-5 sm:w-5 fill-current translate-x-[1px]" />
                  </span>
                </div>
              </div>

              <div className="relative z-10 p-4 sm:p-5 pt-2 sm:pt-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base sm:text-lg lg:text-xl font-extrabold text-white leading-snug">
                    {currentPair.after.title}
                  </h3>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#28E8D0]" />
                </div>
                <p className="mt-1 text-xs sm:text-[13px] text-[#F3E7D9]/80 leading-relaxed">
                  {currentPair.after.detail}
                </p>
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next transformation pair"
            className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-[#091315]/35 bg-[#F6F1E7]/90 text-[#091315] shadow-sm hover:scale-105 hover:border-[#139A8B] hover:bg-[#091315] hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5 stroke-[2.2]" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {TRANSFORMATION_PAIRS.map((pair, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={pair.id}
                type="button"
                onClick={() => {
                  setSlideDir(idx >= activeIndex ? "next" : "prev");
                  setActiveIndex(idx);
                }}
                aria-label={`View ${pair.clientLabel}`}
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

      {/* Comparison Preview Modal */}
      {selectedPair && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091315]/85 backdrop-blur-sm p-4"
          onClick={() => setSelectedPair(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl border border-[#1DB9A5]/40 bg-[#091315] text-[#F3E7D9] p-5 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#28E8D0]">
                  {selectedPair.clientLabel} • {selectedPair.duration}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-white">
                  Before vs. After Transformation
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedPair(null)}
                aria-label="Close comparison preview"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white hover:text-[#28E8D0] transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-white/15 bg-white/[0.03] overflow-hidden">
                <img
                  src={selectedPair.before.image}
                  alt={selectedPair.before.title}
                  className="h-40 w-full object-cover grayscale contrast-75 brightness-75"
                />
                <div className="p-3.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-amber-400">
                    {selectedPair.before.tag}
                  </span>
                  <h4 className="mt-0.5 text-sm font-extrabold text-white">
                    {selectedPair.before.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#F3E7D9]/75">
                    {selectedPair.before.detail}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-[#28E8D0]/50 bg-[#07181B] overflow-hidden">
                <img
                  src={selectedPair.after.image}
                  alt={selectedPair.after.title}
                  className="h-40 w-full object-cover"
                />
                <div className="p-3.5">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#28E8D0]">
                    {selectedPair.after.tag}
                  </span>
                  <h4 className="mt-0.5 text-sm font-extrabold text-white">
                    {selectedPair.after.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#F3E7D9]/80">
                    {selectedPair.after.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}