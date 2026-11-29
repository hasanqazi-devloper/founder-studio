"use client";

import React from "react";
import { Search, Layers, Camera, Rocket, BarChart3 } from "lucide-react";

interface ProcessStep {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: "white" | "amber";
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "discover",
    title: "Discover",
    description: "Understand your goals and audience.",
    icon: Search,
    accent: "white",
  },
  {
    id: "strategize",
    title: "Strategize",
    description: "Build a creative plan that works.",
    icon: Layers,
    accent: "white",
  },
  {
    id: "create",
    title: "Create",
    description: "Produce high-quality content and assets.",
    icon: Camera,
    accent: "white",
  },
  {
    id: "deliver",
    title: "Deliver",
    description: "Launch and distribute.",
    icon: Rocket,
    accent: "white",
  },
  {
    id: "grow",
    title: "Grow",
    description: "Measure, optimize and scale results.",
    icon: BarChart3,
    accent: "amber",
  },
];

export default function ProcessSection() {
  return (
    <section
      id="process"
      className="relative w-full bg-[#091315] overflow-hidden"
    >
      {/* Bottom-Right Teal Corner Accent Peeking Under Angled Cut */}
      <div
        className="pointer-events-none absolute bottom-0 right-0 z-0 h-12 w-24 sm:h-16 sm:w-36 bg-gradient-to-tl from-[#1DB9A5] via-[#28E8D0] to-transparent"
        style={{ clipPath: "polygon(100% 0, 100% 100%, 15% 100%)" }}
      />

      {/* Full-Width Angled Light Plaster Board (Smart Compact Height) */}
      <div
        className="relative z-10 w-full bg-[#EAE4D9] text-[#091315] py-7 sm:py-10 lg:py-12 overflow-hidden"
        style={{
          clipPath:
            "polygon(32px 0%, 100% 0%, 100% calc(100% - 32px), calc(100% - 32px) 100%, 0% 100%, 0% 32px)",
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
        <div className="relative z-10 mx-auto max-w-6xl px-3.5 sm:px-8 lg:px-12">
          {/* Eyebrow + Heading */}
          <div>
            <div className="inline-flex items-center gap-2 text-[9px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#091315]/80 mb-1 sm:mb-1.5">
              <span className="h-[2px] w-3.5 sm:w-4 bg-[#1DB9A5]" />
              <span>OUR PROCESS</span>
            </div>

            <h2 className="text-xl sm:text-3xl lg:text-[40px] font-black tracking-tight leading-[1.1] text-[#091315]">
              A Simple &amp; Proven Process.
            </h2>
          </div>

          {/* 5-Step Horizontal Connected Flow (Mobile + Desktop) */}
          <div className="mt-5 sm:mt-7 lg:mt-8">
            <div className="relative grid grid-cols-5 gap-1.5 sm:gap-4 lg:gap-6">
              {/* Continuous Horizontal Line Connecting All 5 Boxes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-[21px] sm:top-[30px] lg:top-[35px] left-[10%] right-[10%] h-[1.25px] bg-[#091315]/30"
              />

              {/* Midpoint Dots Between Each Step */}
              {[20, 40, 60, 80].map((leftPercent) => (
                <span
                  key={leftPercent}
                  aria-hidden="true"
                  style={{ left: `${leftPercent}%` }}
                  className="pointer-events-none absolute top-[21px] sm:top-[30px] lg:top-[35px] -translate-x-1/2 -translate-y-1/2 h-1.5 w-1.5 sm:h-2 sm:w-2 rounded-full bg-[#7A7A75]"
                />
              ))}

              {PROCESS_STEPS.map((step) => {
                const IconComponent = step.icon;
                const isAmber = step.accent === "amber";

                return (
                  <div
                    key={step.id}
                    className="relative z-10 flex flex-col items-center text-center"
                  >
                    <div
                      className="relative flex h-[42px] w-[42px] sm:h-[60px] sm:w-[60px] lg:h-[70px] lg:w-[70px] items-center justify-center rounded-[11px] sm:rounded-[16px] lg:rounded-[18px] overflow-hidden shadow-[0_8px_18px_rgba(9,19,21,0.22)] transition-transform duration-300 hover:-translate-y-1"
                      style={{
                        background:
                          "radial-gradient(circle at 30% 85%, rgba(29, 185, 165, 0.25) 0%, transparent 60%), linear-gradient(145deg, #0E2326 0%, #071113 65%, #050C0E 100%)",
                        border: isAmber
                          ? "1px solid rgba(245, 158, 11, 0.35)"
                          : "1px solid rgba(40, 232, 208, 0.22)",
                      }}
                    >
                      <IconComponent
                        className={`h-4 w-4 sm:h-6 sm:w-6 lg:h-7 lg:w-7 stroke-[1.85] ${
                          isAmber ? "text-[#EAB308]" : "text-[#F3EFEA]"
                        }`}
                      />
                    </div>

                    <h3 className="mt-2 sm:mt-3.5 text-[10px] sm:text-sm lg:text-[17px] font-extrabold tracking-tight text-[#091315] leading-tight">
                      {step.title}
                    </h3>

                    <p className="mt-0.5 sm:mt-1 text-[8px] sm:text-xs lg:text-[12.5px] leading-[1.3] sm:leading-[1.45] text-[#091315]/80 max-w-[72px] sm:max-w-[145px] font-medium">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}