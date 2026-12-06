"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Play,
} from "lucide-react";

interface ReelSlot {
  label: string;
  tag: string;
  youtubeUrl: string;
}

interface TransformationReelPair {
  id: string;
  orderNumber: string;
  clientName: string;
  without: ReelSlot;
  withFounderStudio: ReelSlot;
}

function getYouTubeId(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";

  try {
    const parsed = new URL(trimmed);
    const parts = parsed.pathname.split("/").filter(Boolean);
    const shortsIdx = parts.indexOf("shorts");

    if (shortsIdx !== -1 && parts[shortsIdx + 1]) {
      return parts[shortsIdx + 1];
    }
    if (parsed.hostname.includes("youtu.be") && parts[0]) {
      return parts[0];
    }
    return parsed.searchParams.get("v") || "";
  } catch {
    return "";
  }
}

function getYouTubeEmbedUrl(url: string, autoplay = true): string {
  const videoId = getYouTubeId(url);
  if (!videoId) return "";
  return `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1&iv_load_policy=3${
    autoplay ? "&autoplay=1" : ""
  }`;
}

function getYouTubePosterUrl(url: string): string {
  const videoId = getYouTubeId(url);
  if (!videoId) return "";
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

const TRANSFORMATION_REELS: TransformationReelPair[] = [
  {
    id: "junaid",
    orderNumber: "01",
    clientName: "Junaid",
    without: {
      label: "Without Founderstudio",
      tag: "Before",
      youtubeUrl: "https://youtube.com/shorts/w54PDQIKtzs",
    },
    withFounderStudio: {
      label: "With Founderstudio",
      tag: "After",
      youtubeUrl: "https://youtube.com/shorts/XHpL5dzKzRA",
    },
  },
  {
    id: "cheema",
    orderNumber: "02",
    clientName: "Cheema",
    without: {
      label: "Without Founderstudio",
      tag: "Before",
      youtubeUrl: "",
    },
    withFounderStudio: {
      label: "With Founderstudio",
      tag: "After",
      youtubeUrl: "",
    },
  },
  {
    id: "imran",
    orderNumber: "03",
    clientName: "Imran",
    without: {
      label: "Without Founderstudio",
      tag: "Before",
      youtubeUrl: "https://youtube.com/shorts/zzHwvu2GrOw?feature=share",
    },
    withFounderStudio: {
      label: "With Founderstudio",
      tag: "After",
      youtubeUrl: "https://youtube.com/shorts/om-3iHdfJF8?feature=share",
    },
  },
  {
    id: "baseema",
    orderNumber: "04",
    clientName: "Baseema",
    without: {
      label: "Without Founderstudio",
      tag: "Before",
      youtubeUrl: "https://youtube.com/shorts/h9hsB6nJNo4?feature=share",
    },
    withFounderStudio: {
      label: "With Founderstudio",
      tag: "After",
      youtubeUrl: "https://youtube.com/shorts/II0tnNKqoeA",
    },
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [playingKeys, setPlayingKeys] = useState<Record<string, boolean>>({});

  const total = TRANSFORMATION_REELS.length;
  const currentPair = TRANSFORMATION_REELS[activeIndex];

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

  const triggerPlay = (slotKey: string) => {
    setPlayingKeys((prev) => ({ ...prev, [slotKey]: true }));
  };

  const animClass =
    slideDir === "next" ? "animate-pair-next" : "animate-pair-prev";

  const leftKey = `${currentPair.id}-without`;
  const rightKey = `${currentPair.id}-with`;

  const withoutPoster = getYouTubePosterUrl(currentPair.without.youtubeUrl);
  const withPoster = getYouTubePosterUrl(
    currentPair.withFounderStudio.youtubeUrl
  );

  const withoutEmbedSrc = getYouTubeEmbedUrl(
    currentPair.without.youtubeUrl,
    true
  );
  const withEmbedSrc = getYouTubeEmbedUrl(
    currentPair.withFounderStudio.youtubeUrl,
    true
  );

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative w-full bg-[#F2EDE4] text-[#091315] py-7 sm:py-9 lg:py-11 overflow-hidden"
    >
      <style jsx>{`
        @keyframes pairSlideRight {
          0% {
            opacity: 0.4;
            transform: translateX(18px) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes pairSlideLeft {
          0% {
            opacity: 0.4;
            transform: translateX(-18px) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes sectionFadeUp {
          0% {
            opacity: 0;
            transform: translateY(12px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-pair-next {
          animation: pairSlideRight 380ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-pair-prev {
          animation: pairSlideLeft 380ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-section-up {
          animation: sectionFadeUp 480ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Light Background */}
      <img
        src="/light-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-50 select-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(242,237,228,0.45) 0%, rgba(235,229,218,0.65) 100%)",
        }}
      />

      <div
        className={`relative z-10 mx-auto max-w-3xl px-3 sm:px-6 ${
          isVisible ? "animate-section-up" : "opacity-0"
        }`}
      >
        {/* Clean Centered Header */}
        <div className="text-center max-w-xl mx-auto">
          <div className="inline-flex items-center justify-center gap-2 text-[10px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#091315]/75 mb-1.5">
            <span className="h-[1.5px] w-4 bg-[#139A8B]" />
            <span>CLIENT TRANSFORMATIONS</span>
            <span className="h-[1.5px] w-4 bg-[#139A8B]" />
          </div>

          <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-bold tracking-tight leading-[1.15] text-[#091315]">
            Our <span className="text-[#139A8B]">Portfolio</span>
          </h2>
        </div>

        {/* Minimal Client Switcher Row */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {TRANSFORMATION_REELS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setSlideDir(idx >= activeIndex ? "next" : "prev");
                setActiveIndex(idx);
              }}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                idx === activeIndex
                  ? "bg-[#091315] text-[#28E8D0]"
                  : "border border-[#091315]/15 bg-[#FAF7F2]/85 text-[#091315]/80 hover:border-[#139A8B]/50 hover:text-[#091315]"
              }`}
            >
              {item.clientName}
            </button>
          ))}
        </div>

        {/* Mobile Top-Bottom / Desktop Side-by-Side Reels */}
        <div
          className="mt-5 flex items-center justify-center gap-2 sm:gap-4"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous client"
            className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#091315]/15 bg-[#FAF7F2]/90 text-[#091315]/80 hover:border-[#139A8B] hover:text-[#139A8B] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {/* 1 Col (Top-Bottom) on Mobile, 2 Cols (Side-by-Side) on md+ */}
          <div
            key={`${currentPair.id}-${activeIndex}`}
            className={`${animClass} grid flex-1 max-w-[310px] sm:max-w-[560px] grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5`}
          >
            {/* FIRST / LEFT SLEEK CARD */}
            <div className="flex flex-col rounded-2xl border border-[#091315]/15 bg-[#FAF7F2]/95 p-2.5 sm:p-3 shadow-[0_6px_20px_rgba(9,19,21,0.06)]">
              <div className="pb-2 px-1 flex items-center justify-between gap-2 border-b border-[#091315]/10 mb-2">
                <h3 className="text-sm sm:text-[15px] font-bold tracking-tight text-[#091315]">
                  {currentPair.without.label}
                </h3>
                <span className="rounded-full bg-[#091315]/8 px-2.5 py-0.5 text-[10px] font-semibold text-[#091315]/75 shrink-0">
                  {currentPair.without.tag}
                </span>
              </div>

              <div className="w-full aspect-[9/16] rounded-xl overflow-hidden bg-[#091315] relative">
                {!withoutEmbedSrc ? (
                  <div className="flex h-full w-full items-center justify-center p-3 text-center text-xs text-[#F3E7D9]/60">
                    <span>Coming soon</span>
                  </div>
                ) : playingKeys[leftKey] ? (
                  <iframe
                    src={withoutEmbedSrc}
                    title={`${currentPair.clientName} — Without Founderstudio`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => triggerPlay(leftKey)}
                    aria-label={`Play ${currentPair.clientName} without founderstudio reel`}
                    className="group relative h-full w-full flex items-center justify-center cursor-pointer overflow-hidden"
                  >
                    {withoutPoster && (
                      <img
                        src={withoutPoster}
                        alt={`${currentPair.clientName} without founderstudio`}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-black/15" />
                    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#091315]/85 text-white backdrop-blur-xs transition-transform duration-200 group-hover:scale-110">
                      <Play className="h-5 w-5 fill-current translate-x-[1px]" />
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* SECOND / RIGHT SLEEK CARD */}
            <div className="flex flex-col rounded-2xl border border-[#139A8B]/50 bg-[#FAF7F2] p-2.5 sm:p-3 shadow-[0_8px_24px_rgba(19,154,139,0.14)]">
              <div className="pb-2 px-1 flex items-center justify-between gap-2 border-b border-[#139A8B]/20 mb-2">
                <h3 className="text-sm sm:text-[15px] font-bold tracking-tight text-[#091315]">
                  {currentPair.withFounderStudio.label}
                </h3>
                <span className="rounded-full bg-[#139A8B]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#0F766E] shrink-0">
                  {currentPair.withFounderStudio.tag}
                </span>
              </div>

              <div className="w-full aspect-[9/16] rounded-xl overflow-hidden bg-[#091315] relative">
                {!withEmbedSrc ? (
                  <div className="flex h-full w-full items-center justify-center p-3 text-center text-xs text-[#F3E7D9]/60">
                    <span>Coming soon</span>
                  </div>
                ) : playingKeys[rightKey] ? (
                  <iframe
                    src={withEmbedSrc}
                    title={`${currentPair.clientName} — With Founderstudio`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => triggerPlay(rightKey)}
                    aria-label={`Play ${currentPair.clientName} with founderstudio reel`}
                    className="group relative h-full w-full flex items-center justify-center cursor-pointer overflow-hidden"
                  >
                    {withPoster && (
                      <img
                        src={withPoster}
                        alt={`${currentPair.clientName} with founderstudio`}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-black/10" />
                    <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[#139A8B] text-white shadow-md transition-transform duration-200 group-hover:scale-110">
                      <Play className="h-5 w-5 fill-current translate-x-[1px]" />
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next client"
            className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#091315]/15 bg-[#FAF7F2]/90 text-[#091315]/80 hover:border-[#139A8B] hover:text-[#139A8B] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Clean CTA */}
        <div className="mt-6 flex justify-center">
          <a
            href="#packages"
            className="inline-flex items-center gap-2 rounded-full bg-[#139A8B] px-6 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#108275] transition-colors cursor-pointer"
          >
            <span>Choose Your Setup</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}