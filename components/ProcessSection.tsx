"use client";

import React, { useEffect, useRef, useState } from "react";
import { Search, Layers, Camera, Rocket, BarChart3, RotateCcw } from "lucide-react";

interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: "white" | "amber";
  align: "left" | "right";
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "discover",
    title: "Discover",
    description: "Understand your goals and audience.",
    icon: Search,
    accent: "white",
    align: "left",
  },
  {
    id: "strategize",
    title: "Strategize",
    description: "Build a creative plan that works.",
    icon: Layers,
    accent: "white",
    align: "right",
  },
  {
    id: "create",
    title: "Create",
    description: "Produce high-quality content and assets.",
    icon: Camera,
    accent: "white",
    align: "left",
  },
  {
    id: "deliver",
    title: "Deliver",
    description: "Launch and distribute.",
    icon: Rocket,
    accent: "white",
    align: "right",
  },
  {
    id: "grow",
    title: "Grow",
    description: "Measure, optimize and scale results.",
    icon: BarChart3,
    accent: "amber",
    align: "left",
  },
];

function InlineStepArrow({
  draw,
  direction,
  isAmberTarget = false,
}: {
  draw: boolean;
  direction: "down-right" | "down-left";
  isAmberTarget?: boolean;
}) {
  const strokeColor = isAmberTarget ? "#111827" : "#0F766E";

  return (
    <div
      className={`pointer-events-none select-none shrink-0 transition-opacity duration-300 ${
        draw ? "opacity-100" : "opacity-0"
      }`}
    >
      <svg
        viewBox="0 0 132 76"
        fill="none"
        className={`w-14 sm:w-28 lg:w-36 h-9 sm:h-16 lg:h-[72px] overflow-visible ${
          direction === "down-left" ? "-scale-x-100" : ""
        }`}
      >
        <path
          d="M6 14 C 44 6, 74 16, 70 32 C 66 44, 48 42, 54 28 C 58 17, 96 27, 116 64"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeDasharray="265"
          strokeDashoffset={draw ? "0" : "265"}
          style={{
            transition:
              "stroke-dashoffset 650ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        <path
          d="M104 61 L 117 66 L 121 53"
          stroke={strokeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`transition-opacity duration-200 delay-500 ${
            draw ? "opacity-100" : "opacity-0"
          }`}
        />
      </svg>
    </div>
  );
}

export default function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasStarted, setHasStarted] = useState(false);

  // Timeline stages:
  // 1: Step 1 (Discover)
  // 2: Arrow 1 -> Step 2 (Strategize)
  // 3: Step 2 revealed
  // 4: Arrow 2 -> Step 3 (Create)
  // 5: Step 3 revealed
  // 6: Arrow 3 -> Step 4 (Deliver)
  // 7: Step 4 revealed
  // 8: Arrow 4 -> Step 5 (Grow)
  // 9: Step 5 revealed
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setHasStarted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    const schedule = [
      { s: 1, delay: 80 },
      { s: 2, delay: 550 },
      { s: 3, delay: 1150 },
      { s: 4, delay: 1550 },
      { s: 5, delay: 2150 },
      { s: 6, delay: 2550 },
      { s: 7, delay: 3150 },
      { s: 8, delay: 3550 },
      { s: 9, delay: 4150 },
    ];

    setStage(0);
    const ids = schedule.map((item) =>
      setTimeout(() => setStage(item.s), item.delay)
    );

    return () => ids.forEach(clearTimeout);
  }, [hasStarted]);

  const handleReplay = () => {
    setStage(0);
    const schedule = [
      { s: 1, delay: 80 },
      { s: 2, delay: 550 },
      { s: 3, delay: 1150 },
      { s: 4, delay: 1550 },
      { s: 5, delay: 2150 },
      { s: 6, delay: 2550 },
      { s: 7, delay: 3150 },
      { s: 8, delay: 3550 },
      { s: 9, delay: 4150 },
    ];
    schedule.forEach((item) => setTimeout(() => setStage(item.s), item.delay));
  };

  const isStepVisible = (stepIndex: number) => {
    if (stepIndex === 0) return stage >= 1;
    if (stepIndex === 1) return stage >= 3;
    if (stepIndex === 2) return stage >= 5;
    if (stepIndex === 3) return stage >= 7;
    return stage >= 9;
  };

  const isArrowVisible = (arrowIndex: number) => {
    return stage >= arrowIndex * 2 + 2;
  };

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full bg-[#091315] overflow-hidden"
    >
      {/* Bottom-Right Teal Corner Accent Peeking Under Angled Cut */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 z-0 h-14 w-28 sm:h-20 sm:w-40 bg-gradient-to-tl from-[#1DB9A5] via-[#28E8D0] to-transparent"
        style={{ clipPath: "polygon(100% 0, 100% 100%, 15% 100%)" }}
      />

      {/* Full-Width Angled Light Plaster Board */}
      <div
        className="relative z-10 w-full bg-[#EAE4D9] text-[#091315] py-8 sm:py-12 lg:py-14 overflow-hidden"
        style={{
          clipPath:
            "polygon(36px 0%, 100% 0%, 100% calc(100% - 36px), calc(100% - 36px) 100%, 0% 100%, 0% 36px)",
        }}
      >
        {/* Full-Bleed Light Plaster Image (Mobile Zoomed, Desktop Full Fit) */}
        <img
          src="/light-bg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-125 sm:scale-100 origin-center select-none"
        />

        {/* Soft Edge Vignette & Warm Stone Balance */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, rgba(245, 241, 234, 0.25) 0%, rgba(232, 226, 214, 0.38) 70%, rgba(190, 184, 173, 0.52) 100%)",
          }}
        />

        {/* Main Content Container */}
        <div className="relative z-10 mx-auto max-w-5xl px-3.5 sm:px-8 lg:px-12">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#091315]/80 mb-1.5">
                <span className="h-[2px] w-4 bg-[#1DB9A5]" />
                <span>OUR PROCESS</span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-black tracking-tight leading-[1.08] text-[#091315]">
                A Simple &amp; Proven Process.
              </h2>
            </div>

            {stage >= 9 && (
              <button
                type="button"
                onClick={handleReplay}
                aria-label="Replay process animation"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#091315]/20 bg-[#F6F1E7]/80 px-3 py-1.5 text-[11px] font-bold text-[#091315]/80 hover:border-[#14B8A6] hover:bg-[#091315] hover:text-white hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shrink-0"
              >
                <RotateCcw className="h-3 w-3" />
                <span className="hidden sm:inline">Replay</span>
              </button>
            )}
          </div>

          {/* Connected Step + Arrow Flow (Mobile Untouched, Right Column Aligned on Desktop) */}
          <div className="mt-6 sm:mt-8 flex flex-col gap-2.5 sm:gap-3 lg:gap-4">
            {PROCESS_STEPS.map((step, idx) => {
              const IconComponent = step.icon;
              const isAmber = step.accent === "amber";
              const visible = isStepVisible(idx);
              const isRight = step.align === "right";
              const hasArrow = idx < PROCESS_STEPS.length - 1;
              const arrowDraw = hasArrow && isArrowVisible(idx);

              return (
                <div
                  key={step.id}
                  className={`flex w-full items-center transition-all duration-500 ${
                    isRight
                      ? "justify-end pr-1 sm:pr-8 lg:pr-12"
                      : "justify-start pl-1 sm:pl-4 lg:pl-6"
                  } ${
                    visible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-2.5"
                  }`}
                >
                  {!isRight ? (
                    /* Left Step: [Logo] [| Name + Desc] [Inline Arrow ->] */
                    <div className="flex items-center gap-2 sm:gap-4 lg:gap-5">
                      <div className="group flex items-center gap-2 sm:gap-4 lg:gap-5 rounded-2xl p-1.5 -m-1.5 transition-all duration-300 md:hover:scale-[1.03] hover:bg-white/35">
                        <div
                          className="relative flex h-12 w-12 sm:h-16 sm:w-16 lg:h-[70px] lg:w-[70px] shrink-0 items-center justify-center rounded-[14px] sm:rounded-[18px] overflow-hidden shadow-[0_10px_22px_rgba(9,19,21,0.24)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_14px_28px_rgba(20,184,166,0.3)]"
                          style={{
                            background:
                              "radial-gradient(circle at 25% 88%, rgba(29, 185, 165, 0.28) 0%, transparent 62%), linear-gradient(145deg, #0E2326 0%, #071113 65%, #050C0E 100%)",
                            border: isAmber
                              ? "1.5px solid rgba(234, 179, 8, 0.6)"
                              : "1px solid rgba(40, 232, 208, 0.24)",
                          }}
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                          />
                          <IconComponent
                            className={`relative z-10 h-5 w-5 sm:h-7 sm:w-7 stroke-[1.9] transition-transform duration-300 group-hover:scale-110 ${
                              isAmber ? "text-[#EAB308]" : "text-[#F3EFEA]"
                            }`}
                          />
                        </div>

                        <div className="flex items-stretch gap-2 sm:gap-3 text-left">
                          <span
                            aria-hidden="true"
                            className={`w-[3px] rounded-full shrink-0 transition-transform duration-300 group-hover:scale-y-110 ${
                              isAmber ? "bg-[#EAB308]" : "bg-[#14B8A6]"
                            }`}
                          />
                          <div>
                            <h3 className="text-sm sm:text-xl lg:text-[22px] font-black tracking-tight text-[#091315] leading-tight transition-colors duration-200 group-hover:text-[#0F766E]">
                              {step.title}
                            </h3>
                            <p className="mt-0.5 text-[11px] sm:text-sm leading-[1.35] text-[#091315]/80 font-medium max-w-[132px] sm:max-w-[230px]">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </div>

                      {hasArrow && (
                        <div className="translate-y-5 sm:translate-y-4 lg:translate-y-5 -ml-1 sm:ml-6 lg:ml-10">
                          <InlineStepArrow
                            draw={arrowDraw}
                            direction="down-right"
                          />
                        </div>
                      )}
                    </div>
                  ) : (
                    /* Right Step: [<- Inline Arrow] [Logo] [| Name + Desc] — Locked to Same Right Alignment */
                    <div className="flex items-center justify-end gap-2 sm:gap-4 lg:gap-5 sm:min-w-[420px] lg:min-w-[470px]">
                      {hasArrow && (
                        <div className="translate-y-5 sm:translate-y-4 lg:translate-y-5 -mr-1 sm:mr-2 lg:mr-3 shrink-0">
                          <InlineStepArrow
                            draw={arrowDraw}
                            direction="down-left"
                            isAmberTarget={idx + 1 === PROCESS_STEPS.length - 1}
                          />
                        </div>
                      )}

                      <div className="group flex items-center gap-2 sm:gap-4 lg:gap-5 rounded-2xl p-1.5 -m-1.5 transition-all duration-300 md:hover:scale-[1.03] hover:bg-white/35">
                        <div
                          className="relative flex h-12 w-12 sm:h-16 sm:w-16 lg:h-[70px] lg:w-[70px] shrink-0 items-center justify-center rounded-[14px] sm:rounded-[18px] overflow-hidden shadow-[0_10px_22px_rgba(9,19,21,0.24)] transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_14px_28px_rgba(20,184,166,0.3)]"
                          style={{
                            background:
                              "radial-gradient(circle at 25% 88%, rgba(29, 185, 165, 0.28) 0%, transparent 62%), linear-gradient(145deg, #0E2326 0%, #071113 65%, #050C0E 100%)",
                            border: isAmber
                              ? "1.5px solid rgba(234, 179, 8, 0.6)"
                              : "1px solid rgba(40, 232, 208, 0.24)",
                          }}
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                          />
                          <IconComponent
                            className={`relative z-10 h-5 w-5 sm:h-7 sm:w-7 stroke-[1.9] transition-transform duration-300 group-hover:scale-110 ${
                              isAmber ? "text-[#EAB308]" : "text-[#F3EFEA]"
                            }`}
                          />
                        </div>

                        <div className="flex items-stretch gap-2 sm:gap-3 text-left sm:w-[235px] lg:w-[255px] shrink-0">
                          <span
                            aria-hidden="true"
                            className="w-[3px] rounded-full bg-[#14B8A6] shrink-0 transition-transform duration-300 group-hover:scale-y-110"
                          />
                          <div>
                            <h3 className="text-sm sm:text-xl lg:text-[22px] font-black tracking-tight text-[#091315] leading-tight transition-colors duration-200 group-hover:text-[#0F766E]">
                              {step.title}
                            </h3>
                            <p className="mt-0.5 text-[11px] sm:text-sm leading-[1.35] text-[#091315]/80 font-medium max-w-[132px] sm:max-w-[230px]">
                              {step.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}