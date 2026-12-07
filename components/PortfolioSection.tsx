"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Sparkles,
  MinusCircle,
} from "lucide-react";

interface ReelSlot {
  label: string;
  youtubeUrl: string;
}

interface TransformationReelPair {
  id: string;
  sampleName: string;
  without: ReelSlot;
  withFoundersStudio: ReelSlot;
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

    return videoId
      ? `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&playsinline=1`
      : "";
  } catch {
    return "";
  }
}

const TRANSFORMATION_REELS: TransformationReelPair[] = [
  {
    id: "sample-1",
    sampleName: "Sample 1",
    without: {
      label: "Without Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/w54PDQIKtzs",
    },
    withFoundersStudio: {
      label: "With Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/XHpL5dzKzRA",
    },
  },
  {
    id: "sample-2",
    sampleName: "Sample 2",
    without: {
      label: "Without Founders Studio",
      youtubeUrl: "",
    },
    withFoundersStudio: {
      label: "With Founders Studio",
      youtubeUrl: "",
    },
  },
  {
    id: "sample-3",
    sampleName: "Sample 3",
    without: {
      label: "Without Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/zzHwvu2GrOw?feature=share",
    },
    withFoundersStudio: {
      label: "With Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/om-3iHdfJF8?feature=share",
    },
  },
  {
    id: "sample-4",
    sampleName: "Sample 4",
    without: {
      label: "Without Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/h9hsB6nJNo4?feature=share",
    },
    withFoundersStudio: {
      label: "With Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/II0tnNKqoeA",
    },
  },
];

export default function Portfolio() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const splitBoxRef = useRef<HTMLDivElement | null>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<"next" | "prev">("next");
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [isDraggingSplit, setIsDraggingSplit] = useState(false);

  const total = TRANSFORMATION_REELS.length;
  const prevIndex = activeIndex === 0 ? total - 1 : activeIndex - 1;
  const nextIndex = activeIndex === total - 1 ? 0 : activeIndex + 1;

  const currentPair = TRANSFORMATION_REELS[activeIndex];
  const prevPair = TRANSFORMATION_REELS[prevIndex];
  const nextPair = TRANSFORMATION_REELS[nextIndex];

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

  const updateSplitFromClientX = (clientX: number) => {
    const box = splitBoxRef.current;
    if (!box) return;
    const rect = box.getBoundingClientRect();
    const rawPercent = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(0, Math.min(100, rawPercent));
    setSplitPercent(clamped);
  };

  useEffect(() => {
    if (!isDraggingSplit) return;

    const onMouseMove = (e: MouseEvent) => {
      updateSplitFromClientX(e.clientX);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        updateSplitFromClientX(e.touches[0].clientX);
      }
    };
    const stopDrag = () => {
      setIsDraggingSplit(false);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("touchend", stopDrag);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("touchend", stopDrag);
    };
  }, [isDraggingSplit]);

  const selectSample = (idx: number) => {
    setSlideDir(idx >= activeIndex ? "next" : "prev");
    setActiveIndex(idx);
    setSplitPercent(50);
  };

  const handlePrev = () => {
    selectSample(prevIndex);
  };

  const handleNext = () => {
    selectSample(nextIndex);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (isDraggingSplit) return;
    setTouchStartX(e.touches[0].clientX);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (isDraggingSplit || touchStartX === null) return;
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (diff > 55) handleNext();
    if (diff < -55) handlePrev();
    setTouchStartX(null);
  };

  const animClass =
    slideDir === "next" ? "animate-pair-next" : "animate-pair-prev";

  const withoutEmbedSrc = getYouTubeEmbedUrl(currentPair.without.youtubeUrl);
  const withEmbedSrc = getYouTubeEmbedUrl(
    currentPair.withFoundersStudio.youtubeUrl
  );

  const prevPreviewSrc = getYouTubeEmbedUrl(
    prevPair.withFoundersStudio.youtubeUrl || prevPair.without.youtubeUrl
  );
  const nextPreviewSrc = getYouTubeEmbedUrl(
    nextPair.withFoundersStudio.youtubeUrl || nextPair.without.youtubeUrl
  );

  const isWithFocused = splitPercent > 55;
  const isWithoutFocused = splitPercent < 45;

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative w-full bg-[#F2EDE4] text-[#091315] py-7 sm:py-9 lg:py-11 overflow-hidden"
    >
      <style jsx>{`
        @keyframes pairSlideRight {
          0% {
            opacity: 0.45;
            transform: translateX(18px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @keyframes pairSlideLeft {
          0% {
            opacity: 0.45;
            transform: translateX(-18px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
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
          animation: pairSlideRight 360ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-pair-prev {
          animation: pairSlideLeft 360ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .animate-section-up {
          animation: sectionFadeUp 460ms cubic-bezier(0.22, 1, 0.36, 1) both;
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
        className={`relative z-10 mx-auto max-w-4xl px-3 sm:px-6 ${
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

        {/* Sample Switcher Row */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {TRANSFORMATION_REELS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectSample(idx)}
              className={`rounded-full px-3.5 py-1 text-xs font-medium transition-all cursor-pointer ${
                idx === activeIndex
                  ? "bg-[#091315] text-[#28E8D0]"
                  : "border border-[#091315]/15 bg-[#FAF7F2]/85 text-[#091315]/80 hover:border-[#139A8B]/50 hover:text-[#091315]"
              }`}
            >
              {item.sampleName}
            </button>
          ))}
        </div>

        {/* Carousel with Left/Right Blurred Peek Cards + Center Split Reel */}
        <div
          className="mt-5 flex items-center justify-center gap-2 sm:gap-4"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Prev Button */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous sample"
            className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#091315]/15 bg-[#FAF7F2]/90 text-[#091315]/80 hover:border-[#139A8B] hover:text-[#139A8B] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center justify-center gap-3 sm:gap-5 flex-1">
            {/* LEFT BLURRED PEEK CARD */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label={`Go to ${prevPair.sampleName}`}
              className="hidden sm:block relative w-[150px] lg:w-[175px] shrink-0 aspect-[9/16] rounded-2xl overflow-hidden bg-[#091315]/80 border border-[#091315]/10 opacity-55 blur-[2px] scale-[0.94] hover:opacity-75 transition-all cursor-pointer"
            >
              {prevPreviewSrc && (
                <iframe
                  src={prevPreviewSrc}
                  loading="lazy"
                  tabIndex={-1}
                  title={`${prevPair.sampleName} preview`}
                  className="h-full w-full pointer-events-none"
                />
              )}
              <div className="absolute inset-0 bg-[#091315]/25" />
            </button>

            {/* CENTER ACTIVE 9:16 SPLIT REEL */}
            <div
              key={`${currentPair.id}-${activeIndex}`}
              className={`${animClass} w-full max-w-[305px] sm:max-w-[300px] shrink-0`}
            >
              <div
                ref={splitBoxRef}
                className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-[#091315] shadow-[0_12px_30px_rgba(9,19,21,0.16)] border border-[#091315]/15 select-none"
              >
                {/* Right Side Embed: Without Founders Studio */}
                <div className="absolute inset-0 h-full w-full bg-black">
                  {withoutEmbedSrc ? (
                    <iframe
                      src={withoutEmbedSrc}
                      loading="lazy"
                      title={`${currentPair.sampleName} — Without Founders Studio`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className={`h-full w-full ${
                        isDraggingSplit ? "pointer-events-none" : ""
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-[#F3E7D9]/65">
                      <span>Coming soon</span>
                    </div>
                  )}
                </div>

                {/* Left Clipped Embed: With Founders Studio */}
                <div
                  className="absolute inset-0 h-full w-full overflow-hidden bg-black"
                  style={{
                    clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
                  }}
                >
                  {withEmbedSrc ? (
                    <iframe
                      src={withEmbedSrc}
                      loading="lazy"
                      title={`${currentPair.sampleName} — With Founders Studio`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className={`h-full w-full ${
                        isDraggingSplit ? "pointer-events-none" : ""
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-[#F3E7D9]/65">
                      <span>Coming soon</span>
                    </div>
                  )}
                </div>

                {/* Center Vertical Line & Full-Range Slider Handle */}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 z-10 w-[2px] bg-white/95 shadow-[0_0_8px_rgba(0,0,0,0.4)]"
                  style={{ left: `${splitPercent}%` }}
                />

                <button
                  type="button"
                  aria-label="Drag slider left or right to compare With and Without Founders Studio"
                  onMouseDown={() => setIsDraggingSplit(true)}
                  onTouchStart={() => setIsDraggingSplit(true)}
                  style={{ left: `${splitPercent}%` }}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#091315] shadow-[0_4px_16px_rgba(0,0,0,0.38)] hover:scale-105 active:scale-95 transition-transform cursor-ew-resize"
                >
                  <MoveHorizontal className="h-4 w-4 stroke-[2.3]" />
                </button>

                {/* Attractive Badge: With Founders Studio */}
                <button
                  type="button"
                  onClick={() => setSplitPercent(100)}
                  className={`absolute bottom-3 left-2.5 z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] sm:text-[11px] font-bold tracking-wide backdrop-blur-md shadow-lg transition-all duration-200 cursor-pointer ${
                    isWithoutFocused
                      ? "opacity-40 blur-[1.5px] scale-95 bg-[#091315]/75 text-[#28E8D0]/80 border border-[#28E8D0]/20"
                      : isWithFocused
                        ? "opacity-100 blur-0 scale-105 bg-gradient-to-r from-[#139A8B] to-[#0E7A6E] text-white ring-2 ring-[#28E8D0]"
                        : "opacity-100 blur-0 scale-100 bg-[#091315]/90 text-[#28E8D0] border border-[#28E8D0]/50 hover:bg-[#139A8B] hover:text-white"
                  }`}
                >
                  <Sparkles className="h-3 w-3 shrink-0" />
                  <span>With Founders Studio</span>
                </button>

                {/* Attractive Badge: Without Founders Studio */}
                <button
                  type="button"
                  onClick={() => setSplitPercent(0)}
                  className={`absolute bottom-3 right-2.5 z-20 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] sm:text-[11px] font-bold tracking-wide backdrop-blur-md shadow-lg transition-all duration-200 cursor-pointer ${
                    isWithFocused
                      ? "opacity-40 blur-[1.5px] scale-95 bg-[#091315]/75 text-amber-300/75 border border-amber-400/20"
                      : isWithoutFocused
                        ? "opacity-100 blur-0 scale-105 bg-gradient-to-r from-amber-400 to-amber-500 text-[#091315] ring-2 ring-white"
                        : "opacity-100 blur-0 scale-100 bg-[#091315]/90 text-amber-300 border border-amber-400/45 hover:bg-amber-400 hover:text-[#091315]"
                  }`}
                >
                  <MinusCircle className="h-3 w-3 shrink-0" />
                  <span>Without Founders Studio</span>
                </button>
              </div>

              <p className="mt-2.5 text-center text-[11px] font-medium text-[#091315]/75">
                Slide left or right — or tap a badge to focus
              </p>
            </div>

            {/* RIGHT BLURRED PEEK CARD */}
            <button
              type="button"
              onClick={handleNext}
              aria-label={`Go to ${nextPair.sampleName}`}
              className="hidden sm:block relative w-[150px] lg:w-[175px] shrink-0 aspect-[9/16] rounded-2xl overflow-hidden bg-[#091315]/80 border border-[#091315]/10 opacity-55 blur-[2px] scale-[0.94] hover:opacity-75 transition-all cursor-pointer"
            >
              {nextPreviewSrc && (
                <iframe
                  src={nextPreviewSrc}
                  loading="lazy"
                  tabIndex={-1}
                  title={`${nextPair.sampleName} preview`}
                  className="h-full w-full pointer-events-none"
                />
              )}
              <div className="absolute inset-0 bg-[#091315]/25" />
            </button>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next sample"
            className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-[#091315]/15 bg-[#FAF7F2]/90 text-[#091315]/80 hover:border-[#139A8B] hover:text-[#139A8B] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Clean CTA */}
        <div className="mt-5 flex justify-center">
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