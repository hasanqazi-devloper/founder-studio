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
      label: "Before",
      youtubeUrl: "https://youtube.com/shorts/w54PDQIKtzs",
    },
    withFounderStudio: {
      label: "With Founderstudio",
      youtubeUrl: "https://youtube.com/shorts/XHpL5dzKzRA",
    },
  },
  {
    id: "cheema",
    orderNumber: "02",
    clientName: "Cheema",
    without: {
      label: "Before",
      youtubeUrl: "",
    },
    withFounderStudio: {
      label: "With Founderstudio",
      youtubeUrl: "",
    },
  },
  {
    id: "imran",
    orderNumber: "03",
    clientName: "Imran",
    without: {
      label: "Before",
      youtubeUrl: "https://youtube.com/shorts/zzHwvu2GrOw?feature=share",
    },
    withFounderStudio: {
      label: "With Founderstudio",
      youtubeUrl: "https://youtube.com/shorts/om-3iHdfJF8?feature=share",
    },
  },
  {
    id: "baseema",
    orderNumber: "04",
    clientName: "Baseema",
    without: {
      label: "Before",
      youtubeUrl: "https://youtube.com/shorts/h9hsB6nJNo4?feature=share",
    },
    withFounderStudio: {
      label: "With Founderstudio",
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
        {/* Clean Centered Header (Matches Other Sections) */}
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

        {/* Sleek 2-Card Reels Comparison */}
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

          {/* 2 Sleek Cards */}
          <div
            key={`${currentPair.id}-${activeIndex}`}
            className={`${animClass} grid flex-1 max-w-[540px] grid-cols-2 gap-3 sm:gap-5`}
          >
            {/* LEFT SLEEK CARD */}
            <div className="flex flex-col rounded-2xl border border-[#091315]/12 bg-[#FAF7F2]/90 p-2 sm:p-2.5 shadow-[0_6px_20px_rgba(9,19,21,0.06)]">
              <div className="pb-1.5 px-1 flex items-center justify-between">
                <span className="text-[11px] sm:text-xs font-semibold text-[#091315]/70">
                  {currentPair.without.label}
                </span>
              </div>

              <div className="w-full aspect-[9/16] rounded-xl overflow-hidden bg-[#091315] relative">
                {!withoutEmbedSrc ? (
                  <div className="flex h-full w-full items-center justify-center p-3 text-center text-[11px] text-[#F3E7D9]/60">
                    <span>Coming soon</span>
                  </div>
                ) : playingKeys[leftKey] ? (
                  <iframe
                    src={withoutEmbedSrc}
                    title={`${currentPair.clientName} — Before`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="h-full w-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => triggerPlay(leftKey)}
                    aria-label={`Play ${currentPair.clientName} before reel`}
                    className="group relative h-full w-full flex items-center justify-center cursor-pointer overflow-hidden"
                  >
                    {withoutPoster && (
                      <img
                        src={withoutPoster}
                        alt={`${currentPair.clientName} before`}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-black/15" />
                    <span className="relative z-10 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#091315]/80 text-white backdrop-blur-xs transition-transform duration-200 group-hover:scale-110">
                      <Play className="h-4 w-4 sm:h-5 sm:w-5 fill-current translate-x-[1px]" />
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* RIGHT SLEEK CARD */}
            <div className="flex flex-col rounded-2xl border border-[#139A8B]/45 bg-[#FAF7F2]/95 p-2 sm:p-2.5 shadow-[0_8px_24px_rgba(19,154,139,0.12)]">
              <div className="pb-1.5 px-1 flex items-center justify-between">
                <span className="text-[11px] sm:text-xs font-semibold text-[#139A8B]">
                  {currentPair.withFounderStudio.label}
                </span>
              </div>

              <div className="w-full aspect-[9/16] rounded-xl overflow-hidden bg-[#091315] relative">
                {!withEmbedSrc ? (
                  <div className="flex h-full w-full items-center justify-center p-3 text-center text-[11px] text-[#F3E7D9]/60">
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
                    aria-label={`Play ${currentPair.clientName} after reel`}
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
                    <span className="relative z-10 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#139A8B] text-white shadow-md transition-transform duration-200 group-hover:scale-110">
                      <Play className="h-4 w-4 sm:h-5 sm:w-5 fill-current translate-x-[1px]" />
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