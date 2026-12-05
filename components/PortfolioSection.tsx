"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  AlertCircle,
  ExternalLink,
} from "lucide-react";

interface ReelSlot {
  heading: string;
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

function getYouTubeEmbedUrl(url: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";

  try {
    const parsed = new URL(trimmed);
    const parts = parsed.pathname.split("/").filter(Boolean);
    const shortsIdx = parts.indexOf("shorts");
    let videoId = "";

    if (shortsIdx !== -1 && parts[shortsIdx + 1]) {
      videoId = parts[shortsIdx + 1];
    } else if (parsed.hostname.includes("youtu.be") && parts[0]) {
      videoId = parts[0];
    } else {
      videoId = parsed.searchParams.get("v") || "";
    }

    return videoId ? `https://www.youtube.com/embed/${videoId}?rel=0` : "";
  } catch {
    return "";
  }
}

const TRANSFORMATION_REELS: TransformationReelPair[] = [
  {
    id: "junaid",
    orderNumber: "1)",
    clientName: "Junaid",
    without: {
      heading: "Without Founderstudio",
      label: "Before Reel",
      youtubeUrl: "https://youtube.com/shorts/w54PDQIKtzs",
    },
    withFounderStudio: {
      heading: "With Founderstudio",
      label: "After Reel",
      youtubeUrl: "https://youtube.com/shorts/XHpL5dzKzRA",
    },
  },
  {
    id: "cheema",
    orderNumber: "2)",
    clientName: "Cheema",
    without: {
      heading: "Without Founderstudio",
      label: "Before Reel",
      youtubeUrl: "",
    },
    withFounderStudio: {
      heading: "With Founderstudio",
      label: "After Reel",
      youtubeUrl: "",
    },
  },
  {
    id: "imran",
    orderNumber: "3)",
    clientName: "Imran",
    without: {
      heading: "Without Founderstudio",
      label: "Before Reel",
      youtubeUrl: "https://youtube.com/shorts/zzHwvu2GrOw?feature=share",
    },
    withFounderStudio: {
      heading: "With Founderstudio",
      label: "After Reel",
      youtubeUrl: "https://youtube.com/shorts/om-3iHdfJF8?feature=share",
    },
  },
  {
    id: "baseema",
    orderNumber: "4)",
    clientName: "Baseema",
    without: {
      heading: "Without Founderstudio",
      label: "Before Reel",
      youtubeUrl: "https://youtube.com/shorts/h9hsB6nJNo4?feature=share",
    },
    withFounderStudio: {
      heading: "With Founderstudio",
      label: "After Reel",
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

  const animClass =
    slideDir === "next" ? "animate-pair-next" : "animate-pair-prev";

  const withoutEmbedSrc = getYouTubeEmbedUrl(currentPair.without.youtubeUrl);
  const withEmbedSrc = getYouTubeEmbedUrl(
    currentPair.withFounderStudio.youtubeUrl
  );

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative w-full bg-[#F2EDE4] text-[#091315] py-6 sm:py-8 lg:py-10 overflow-hidden"
    >
      <style jsx>{`
        @keyframes pairSlideRight {
          0% {
            opacity: 0.4;
            transform: translateX(22px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes pairSlideLeft {
          0% {
            opacity: 0.4;
            transform: translateX(-22px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }
        @keyframes sectionFadeUp {
          0% {
            opacity: 0;
            transform: translateY(14px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-pair-next {
          animation: pairSlideRight 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-pair-prev {
          animation: pairSlideLeft 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-section-up {
          animation: sectionFadeUp 520ms cubic-bezier(0.22, 1, 0.36, 1) both;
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
        className={`relative z-10 mx-auto max-w-4xl px-2 sm:px-5 lg:px-6 ${
          isVisible ? "animate-section-up" : "opacity-0"
        }`}
      >
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2.5 px-1 sm:px-0">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.2em] uppercase text-[#091315]/85 mb-1">
              <span className="h-[2px] w-4 bg-[#139A8B]" />
              <span>
                {currentPair.orderNumber} {currentPair.clientName}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-[40px] font-extrabold tracking-tight leading-[1.1] text-[#091315]">
              Our Portfolio
            </h2>
          </div>

          {/* Client Switcher Pills + CTA */}
          <div className="flex flex-wrap items-center gap-1.5">
            {TRANSFORMATION_REELS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSlideDir(idx >= activeIndex ? "next" : "prev");
                  setActiveIndex(idx);
                }}
                className={`rounded-full px-2.5 py-1 text-[11px] sm:text-xs font-bold transition-all cursor-pointer ${
                  idx === activeIndex
                    ? "bg-[#091315] text-[#28E8D0] shadow-sm"
                    : "border border-[#091315]/25 bg-[#F6F1E7]/85 text-[#091315] hover:border-[#139A8B]"
                }`}
              >
                {item.orderNumber} {item.clientName}
              </button>
            ))}

            <a
              href="#consultation"
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#091315]/35 bg-[#F6F1E7]/85 px-3.5 py-1 text-xs font-bold text-[#091315] hover:scale-[1.03] hover:border-[#139A8B] hover:bg-[#091315] hover:text-[#F3E7D9] transition-all duration-200 cursor-pointer"
            >
              <span>Book Your Shoot</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.2]" />
            </a>
          </div>
        </div>

        {/* ==================== SLEEK 2-CARD REELS ROW ==================== */}
        <div
          className="mt-4 sm:mt-5 flex items-center gap-1 sm:gap-3"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous client transformation"
            className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#091315]/35 bg-[#F6F1E7]/90 text-[#091315] shadow-sm hover:scale-105 hover:border-[#139A8B] hover:bg-[#091315] hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.2]" />
          </button>

          {/* 2 Sleek Cards in 1 Row (Mobile + Desktop) */}
          <div
            key={`${currentPair.id}-${activeIndex}`}
            className={`${animClass} grid flex-1 grid-cols-2 gap-2 sm:gap-4 items-stretch`}
          >
            {/* CARD 1: WITHOUT FOUNDERSTUDIO */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#091315]/30 bg-[#11191B] text-[#F3E7D9] overflow-hidden shadow-[0_10px_24px_rgba(9,19,21,0.18)]">
              <div className="flex items-center justify-between gap-1.5 border-b border-white/10 bg-[#0B1214] px-2.5 py-2 sm:px-3.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <h3 className="text-[11px] sm:text-xs font-extrabold tracking-tight text-white truncate">
                    {currentPair.without.heading}
                  </h3>
                </div>
                <span className="hidden sm:inline-block rounded-full border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-amber-300 shrink-0">
                  BEFORE
                </span>
              </div>

              {/* Tight-Fit 9:16 Reel Embed */}
              <div className="p-1.5 sm:p-2 bg-[#070E10] flex-1 flex items-center justify-center">
                <div className="w-full max-w-[205px] sm:max-w-[285px] lg:max-w-[310px] aspect-[9/16] rounded-xl overflow-hidden bg-black">
                  {withoutEmbedSrc ? (
                    <iframe
                      src={withoutEmbedSrc}
                      title={`${currentPair.orderNumber} ${currentPair.clientName} — ${currentPair.without.heading}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-3 text-center text-[10px] sm:text-xs text-[#F3E7D9]/65">
                      <span>Add link for {currentPair.clientName}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 border-t border-white/10 bg-[#0B1214] flex items-center justify-between gap-1.5">
                <span className="text-[10px] sm:text-xs font-bold text-white/85 truncate">
                  {currentPair.orderNumber} {currentPair.clientName} •{" "}
                  {currentPair.without.label}
                </span>

                {currentPair.without.youtubeUrl ? (
                  <a
                    href={currentPair.without.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 bg-white/[0.04] px-2 py-0.5 text-[10px] font-bold text-[#F3E7D9] hover:border-amber-400 hover:text-amber-300 transition"
                  >
                    <span>YT</span>
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                ) : null}
              </div>
            </div>

            {/* CARD 2: WITH FOUNDERSTUDIO */}
            <div className="flex flex-col justify-between rounded-2xl border-2 border-[#139A8B] bg-[#091315] text-[#F3E7D9] overflow-hidden shadow-[0_12px_28px_rgba(19,154,139,0.22)]">
              <div className="flex items-center justify-between gap-1.5 border-b border-[#28E8D0]/25 bg-[#07181B] px-2.5 py-2 sm:px-3.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#28E8D0]" />
                  <h3 className="text-[11px] sm:text-xs font-extrabold tracking-tight text-white truncate">
                    {currentPair.withFounderStudio.heading}
                  </h3>
                </div>
                <span className="hidden sm:inline-block rounded-full bg-[#28E8D0] px-2 py-0.5 text-[9px] font-black uppercase tracking-wider text-[#091315] shrink-0">
                  AFTER
                </span>
              </div>

              {/* Tight-Fit 9:16 Reel Embed */}
              <div className="p-1.5 sm:p-2 bg-[#071113] flex-1 flex items-center justify-center">
                <div className="w-full max-w-[205px] sm:max-w-[285px] lg:max-w-[310px] aspect-[9/16] rounded-xl overflow-hidden bg-black">
                  {withEmbedSrc ? (
                    <iframe
                      src={withEmbedSrc}
                      title={`${currentPair.orderNumber} ${currentPair.clientName} — ${currentPair.withFounderStudio.heading}`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="h-full w-full"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-3 text-center text-[10px] sm:text-xs text-[#F3E7D9]/65">
                      <span>Add link for {currentPair.clientName}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 border-t border-[#28E8D0]/20 bg-[#07181B] flex items-center justify-between gap-1.5">
                <span className="text-[10px] sm:text-xs font-bold text-white truncate">
                  {currentPair.orderNumber} {currentPair.clientName} •{" "}
                  {currentPair.withFounderStudio.label}
                </span>

                {currentPair.withFounderStudio.youtubeUrl ? (
                  <a
                    href={currentPair.withFounderStudio.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#28E8D0] px-2 py-0.5 text-[10px] font-extrabold text-[#091315] hover:brightness-105 transition"
                  >
                    <span>YT</span>
                    <ExternalLink className="h-2.5 w-2.5" />
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next client transformation"
            className="flex h-7 w-7 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#091315]/35 bg-[#F6F1E7]/90 text-[#091315] shadow-sm hover:scale-105 hover:border-[#139A8B] hover:bg-[#091315] hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 stroke-[2.2]" />
          </button>
        </div>

        {/* Pagination Dots */}
        <div className="mt-3.5 flex items-center justify-center gap-2">
          {TRANSFORMATION_REELS.map((pair, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={pair.id}
                type="button"
                onClick={() => {
                  setSlideDir(idx >= activeIndex ? "next" : "prev");
                  setActiveIndex(idx);
                }}
                aria-label={`View ${pair.orderNumber} ${pair.clientName}`}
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
    </section>
  );
}