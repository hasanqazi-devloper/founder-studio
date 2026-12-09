"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Sparkles,
} from "lucide-react";

interface ReelSlot {
  tag: string;
  label: string;
  youtubeUrl: string;
}

interface TransformationReelPair {
  id: string;
  sampleName: string;
  before: ReelSlot;
  after: ReelSlot;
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
    before: {
      tag: "BEFORE",
      label: "Without Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/w54PDQIKtzs",
    },
    after: {
      tag: "AFTER",
      label: "With Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/XHpL5dzKzRA",
    },
  },
  {
    id: "sample-2",
    sampleName: "Sample 2",
    before: {
      tag: "BEFORE",
      label: "Without Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/4MMEAfK6yRM?feature=share",
    },
    after: {
      tag: "AFTER",
      label: "With Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/2xxiInMw54I?feature=share",
    },
  },
  {
    id: "sample-3",
    sampleName: "Sample 3",
    before: {
      tag: "BEFORE",
      label: "Without Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/h9hsB6nJNo4?feature=share",
    },
    after: {
      tag: "AFTER",
      label: "With Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/II0tnNKqoeA",
    },
  },
  {
    id: "sample-4",
    sampleName: "Sample 4",
    before: {
      tag: "BEFORE",
      label: "Without Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/zzHwvu2GrOw?feature=share",
    },
    after: {
      tag: "AFTER",
      label: "With Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/om-3iHdfJF8?feature=share",
    },
  },
  {
    id: "sample-5",
    sampleName: "Sample 5",
    before: {
      tag: "BEFORE",
      label: "Without Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/xq5f7o_86u4?feature=share",
    },
    after: {
      tag: "AFTER",
      label: "With Founders Studio",
      youtubeUrl: "https://youtube.com/shorts/2o-YN9Ziy88?feature=share",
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

  // Left = Before ("Without Founders Studio"), Right = After ("With Founders Studio")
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

  const beforeEmbedSrc = getYouTubeEmbedUrl(currentPair.before.youtubeUrl);
  const afterEmbedSrc = getYouTubeEmbedUrl(currentPair.after.youtubeUrl);

  const prevPreviewSrc = getYouTubeEmbedUrl(
    prevPair.after.youtubeUrl || prevPair.before.youtubeUrl
  );
  const nextPreviewSrc = getYouTubeEmbedUrl(
    nextPair.after.youtubeUrl || nextPair.before.youtubeUrl
  );

  // Left = Before, Right = After
  const isBeforeFocused = splitPercent > 55;
  const isAfterFocused = splitPercent < 45;

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative w-full bg-[#F2EDE4] text-[#091315] py-8 sm:py-10 lg:py-12 overflow-hidden"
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

        {/* Sample Switcher Row (Sample 1 to Sample 5) */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
          {TRANSFORMATION_REELS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectSample(idx)}
              className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                idx === activeIndex
                  ? "bg-[#091315] text-[#28E8D0] shadow-xs"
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
              className={`${animClass} w-full max-w-[310px] sm:max-w-[312px] shrink-0`}
            >
              {/* Clean, Easy-to-Read Before / After Header Bar Above Reel */}
              <div className="mb-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSplitPercent(100)}
                  className={`flex flex-col items-start rounded-xl px-3 py-2 text-left transition-all cursor-pointer ${
                    isAfterFocused
                      ? "opacity-45 blur-[1px] bg-[#FAF7F2]/75 border border-[#091315]/12"
                      : isBeforeFocused
                        ? "bg-[#091315] text-white border border-[#091315] shadow-md"
                        : "bg-[#FAF7F2] text-[#091315] border border-[#091315]/20 hover:border-[#091315]"
                  }`}
                >
                  <span
                    className={`text-[9px] font-bold tracking-[0.16em] uppercase ${
                      isBeforeFocused ? "text-amber-300" : "text-amber-700"
                    }`}
                  >
                    {currentPair.before.tag}
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold leading-tight mt-0.5">
                    {currentPair.before.label}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSplitPercent(0)}
                  className={`flex flex-col items-end rounded-xl px-3 py-2 text-right transition-all cursor-pointer ${
                    isBeforeFocused
                      ? "opacity-45 blur-[1px] bg-[#FAF7F2]/75 border border-[#091315]/12"
                      : isAfterFocused
                        ? "bg-[#139A8B] text-white border border-[#139A8B] shadow-md"
                        : "bg-[#FAF7F2] text-[#091315] border border-[#139A8B]/45 hover:border-[#139A8B]"
                  }`}
                >
                  <span
                    className={`inline-flex items-center gap-1 text-[9px] font-bold tracking-[0.16em] uppercase ${
                      isAfterFocused ? "text-[#28E8D0]" : "text-[#0F766E]"
                    }`}
                  >
                    <Sparkles className="h-2.5 w-2.5" />
                    <span>{currentPair.after.tag}</span>
                  </span>
                  <span className="text-[11px] sm:text-xs font-bold leading-tight mt-0.5">
                    {currentPair.after.label}
                  </span>
                </button>
              </div>

              {/* 9:16 Video Comparison Box */}
              <div
                ref={splitBoxRef}
                className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-[#091315] shadow-[0_12px_30px_rgba(9,19,21,0.16)] border border-[#091315]/15 select-none"
              >
                {/* Right Side Embed: AFTER ("With Founders Studio") */}
                <div className="absolute inset-0 h-full w-full bg-black">
                  {afterEmbedSrc ? (
                    <iframe
                      src={afterEmbedSrc}
                      loading="lazy"
                      title={`${currentPair.sampleName} — With Founders Studio (After)`}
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

                {/* Left Clipped Embed: BEFORE ("Without Founders Studio") */}
                <div
                  className="absolute inset-0 h-full w-full overflow-hidden bg-black"
                  style={{
                    clipPath: `inset(0 ${100 - splitPercent}% 0 0)`,
                  }}
                >
                  {beforeEmbedSrc ? (
                    <iframe
                      src={beforeEmbedSrc}
                      loading="lazy"
                      title={`${currentPair.sampleName} — Without Founders Studio (Before)`}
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

                {/* Bold Center Divider Line & Slider Handle */}
                <div
                  className="pointer-events-none absolute top-0 bottom-0 z-10 w-[3px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.6)]"
                  style={{ left: `${splitPercent}%` }}
                />

                <button
                  type="button"
                  aria-label="Drag slider left or right to compare Before and After"
                  onMouseDown={() => setIsDraggingSplit(true)}
                  onTouchStart={() => setIsDraggingSplit(true)}
                  style={{ left: `${splitPercent}%` }}
                  className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#139A8B] bg-white text-[#091315] shadow-[0_6px_20px_rgba(0,0,0,0.45)] hover:scale-105 active:scale-95 transition-transform cursor-ew-resize"
                >
                  <MoveHorizontal className="h-5 w-5 stroke-[2.6]" />
                </button>
              </div>

              {/* Bold, Clear Slider Guide Text Below Reel */}
              <div className="mt-3 text-center">
                <p className="text-xs sm:text-sm font-bold tracking-tight text-[#091315]">
                  Slide Left &amp; Right to Compare Before vs. After
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs font-semibold text-[#091315]/75">
                  Left: Without Founders Studio · Right: With Founders Studio
                </p>
              </div>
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