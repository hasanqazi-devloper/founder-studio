"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  ArrowRight,
  Clock,
  Sliders,
  TrendingUp,
  EyeOff,
  Camera,
  Sparkles,
  Check,
  Plus,
  Minus,
  X,
} from "lucide-react";

interface ProblemItem {
  num: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  variant: "light" | "teal" | "amber";
}

interface SolutionStep {
  num: string;
  title: string;
  desc: string;
  image: string;
  accent: "teal" | "amber";
}

interface PackageTier {
  id: string;
  badge?: string;
  name: string;
  tagline: string;
  priceLabel: string;
  periodLabel: string;
  features: string[];
  ctaText: string;
  ctaHref: string;
  featured?: boolean;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const PROBLEMS: ProblemItem[] = [
  {
    num: "01",
    title: "Too Much Time",
    desc: "Planning, filming, and coordinating takes hours away from running your business.",
    icon: Clock,
    variant: "light",
  },
  {
    num: "02",
    title: "Technical Complexity",
    desc: "Heavy rigs, lighting setups, and confusing editing tools slow everything down.",
    icon: Sliders,
    variant: "teal",
  },
  {
    num: "03",
    title: "Inconsistent Results",
    desc: "Posting randomly without a clear story hook leads to uneven reach and traction.",
    icon: TrendingUp,
    variant: "amber",
  },
  {
    num: "04",
    title: "Camera-Shy Hesitation",
    desc: "Feeling awkward on camera stops founders from sharing their real authority.",
    icon: EyeOff,
    variant: "light",
  },
];

const SOLUTION_STEPS: SolutionStep[] = [
  {
    num: "1",
    title: "Content Strategy & Ideation",
    desc: "Turn brand goals into clear pillars, sharp hooks, and a focused content direction.",
    image: "/contant-writing.png",
    accent: "teal",
  },
  {
    num: "2",
    title: "Script Writing & Storytelling",
    desc: "Craft natural, founder-friendly scripts and story beats that hold viewer attention.",
    image: "/contant-writing.png",
    accent: "amber",
  },
  {
    num: "3",
    title: "Guided iPhone Shooting",
    desc: "Filming with clean lighting, pro framing, and step-by-step on-set direction.",
    image: "/iphone-shooting.png",
    accent: "teal",
  },
  {
    num: "4",
    title: "Retention Video Editing",
    desc: "Deliver crisp pacing, clean audio, and vertical cuts built to stop the scroll.",
    image: "/photoshot.png",
    accent: "amber",
  },
];

const PACKAGES: PackageTier[] = [
  {
    id: "starter-ladder",
    name: "Foundation Sprint",
    tagline: "Entry step to test your message, hooks, and iPhone studio workflow.",
    priceLabel: "Step 01",
    periodLabel: "Entry Tier",
    features: [
      "Content angles & hook roadmap",
      "Guided iPhone shoot session",
      "Polished short-form edits ready to post",
    ],
    ctaText: "Start Foundation",
    ctaHref: "#consultation",
    featured: false,
  },
  {
    id: "growth-ladder",
    badge: "MOST POPULAR",
    name: "Founder Engine",
    tagline: "Full-cycle scripting, shooting, and retention editing to scale consistently.",
    priceLabel: "Step 02",
    periodLabel: "Growth Tier",
    features: [
      "Weekly scripting & storytelling direction",
      "Multi-angle 4K iPhone studio production",
      "High-retention reels, ads & brand cuts",
      "Priority turnaround & ongoing optimization",
    ],
    ctaText: "Claim Founder Engine",
    ctaHref: "#consultation",
    featured: true,
  },
];

const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Do I need to be comfortable on camera?",
    answer:
      "Not at all. We guide you line-by-line on set with natural pacing and clear prompts so you sound confident and authentic without memorizing stiff scripts.",
  },
  {
    id: "faq-2",
    question: "Why shoot on iPhone instead of a bulky cinema rig?",
    answer:
      "Modern iPhone Pro workflows deliver crisp 4K footage with fast setup, natural mobility, and native social look—ideal for high-retention founder content and reels.",
  },
  {
    id: "faq-3",
    question: "What is included in your end-to-end process?",
    answer:
      "Strategy and ideation, script writing and storytelling, guided shooting, and retention-focused video editing so you don't have to juggle disconnected freelancers.",
  },
  {
    id: "faq-4",
    question: "How does the Value Ladder work for growing brands?",
    answer:
      "You can start with a focused entry sprint to validate your angles and style, then step up into a consistent monthly production engine as your content compounds.",
  },
  {
    id: "faq-5",
    question: "How quickly do we get final edited videos?",
    answer:
      "Once filming wraps, edits follow a structured production queue with clean sound, pacing, and platform-ready formatting so you can publish consistently.",
  },
  {
    id: "faq-6",
    question: "How do we book a shoot or get started?",
    answer:
      "Click any Book a Shoot or Get Started button on this page to jump straight to consultation and lock in your production slot.",
  },
];

export default function FunnelPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [vslOpen, setVslOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState<string>("growth-ladder");
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-1");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setVslOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      ref={pageRef}
      className="w-full bg-[#091315] text-[#F3E7D9] selection:bg-[#28E8D0]/30 selection:text-white"
    >
      {/* ==================== 1. OFFER & VSL HERO (DARK STUDIO) ==================== */}
      <section
        id="offer"
        className="relative w-full bg-[#091315] text-[#F3E7D9] pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-11 overflow-hidden"
      >
        {/* Full-Bleed Dark Studio Background */}
        <img
          src="/dark-bg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70 select-none"
        />

        {/* Teal & Amber Ambient Studio Lighting */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 15%, rgba(40,232,208,0.18) 0%, transparent 48%), radial-gradient(circle at 16% 32%, rgba(29,185,165,0.15) 0%, transparent 42%), radial-gradient(circle at 84% 32%, rgba(245,158,11,0.16) 0%, transparent 42%), linear-gradient(180deg, rgba(7,17,19,0.48) 0%, rgba(9,19,21,0.78) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Centered Headline + Left/Right Floating Accents */}
          <div className="relative flex items-center justify-center">
            {/* Left Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:flex absolute left-2 lg:left-6 top-1/2 -translate-y-1/2 h-16 w-16 lg:h-20 lg:w-20 items-center justify-center rounded-2xl border border-[#28E8D0]/35 bg-[#071113]/85 text-[#28E8D0] shadow-[0_0_28px_rgba(40,232,208,0.22)] -rotate-6"
            >
              <Camera className="h-7 w-7 lg:h-8 lg:w-8" />
            </div>

            {/* Center Title Stack */}
            <div className="max-w-2xl">
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.08] text-white">
                Create Studio-Quality
                <span className="block mt-1 text-[#28E8D0]">
                  Videos with Us.
                </span>
              </h1>

              <p className="mt-3 mx-auto max-w-lg text-xs sm:text-sm lg:text-[15px] text-[#F3E7D9]/80 font-medium leading-relaxed">
                We help founders and growing brands turn ideas into
                high-retention iPhone content — from strategy and scripting to
                guided shooting and clean editing.
              </p>
            </div>

            {/* Right Accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:flex absolute right-2 lg:right-6 top-1/2 -translate-y-1/2 h-16 w-16 lg:h-20 lg:w-20 items-center justify-center rounded-2xl border border-amber-400/40 bg-[#071113]/85 text-amber-400 shadow-[0_0_28px_rgba(245,158,11,0.22)] rotate-6"
            >
              <Sparkles className="h-7 w-7 lg:h-8 lg:w-8" />
            </div>
          </div>

          {/* Centered VSL Video Frame */}
          <div
            id="vsl"
            className="mt-6 sm:mt-7 mx-auto max-w-3xl p-[2px] rounded-2xl sm:rounded-3xl"
            style={{
              background:
                "linear-gradient(135deg, rgba(40,232,208,0.9) 0%, rgba(29,185,165,0.25) 50%, rgba(245,158,11,0.85) 100%)",
              boxShadow:
                "0 0 38px rgba(40,232,208,0.18), 0 18px 42px rgba(0,0,0,0.5)",
            }}
          >
            <div
              role="button"
              tabIndex={0}
              onClick={() => setVslOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") setVslOpen(true);
              }}
              aria-label="Play Video Sales Letter"
              className="group relative aspect-video w-full rounded-[14px] sm:rounded-[22px] bg-[#071113] overflow-hidden cursor-pointer flex items-center justify-center"
            >
              <img
                src="/Cinematic Smartphone Filming Rig Studio.png"
                alt="Studio Founders VSL Preview"
                className="h-full w-full object-cover object-center opacity-75 transition-transform duration-700 group-hover:scale-105"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(7,17,19,0.25) 0%, rgba(7,17,19,0.18) 50%, rgba(5,13,15,0.72) 100%)",
                }}
              />

              {/* Center Play Button */}
              <span className="relative z-10 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-white/80 bg-[#091315]/65 text-white shadow-[0_0_26px_rgba(40,232,208,0.35)] backdrop-blur-xs transition-all duration-300 group-hover:scale-110 group-hover:border-[#28E8D0] group-hover:bg-[#28E8D0] group-hover:text-[#091315]">
                <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-current translate-x-[2px]" />
              </span>

              {/* Bottom-Right Duration Badge */}
              <span className="absolute bottom-3 right-3 sm:bottom-4 sm:right-4 z-10 rounded-md border border-white/15 bg-[#091315]/85 px-2.5 py-1 text-[11px] sm:text-xs font-bold text-[#F3E7D9]">
                03:45
              </span>
            </div>
          </div>

          {/* Centered Primary CTA Button Below VSL */}
          <div className="mt-6 flex items-center justify-center">
            <a
              href="#packages"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#28E8D0] to-[#1DB9A5] px-7 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#091315] shadow-[0_0_24px_rgba(40,232,208,0.3)] hover:brightness-105 hover:scale-[1.03] active:scale-[0.99] transition-all duration-200 cursor-pointer"
            >
              <span>Book Your Free Consultation</span>
              <ArrowRight className="h-4 w-4 stroke-[2.3]" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 2. PROBLEM (DARK STUDIO — FLUSH) ==================== */}
      <section
        id="problem"
        className="relative w-full bg-[#091315] text-[#F3E7D9] py-7 sm:py-9 lg:py-10 overflow-hidden"
      >
        <img
          src="/dark-bg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55 select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 20% 20%, rgba(29,185,165,0.12) 0%, transparent 45%), radial-gradient(circle at 80% 80%, rgba(245,158,11,0.12) 0%, transparent 45%), linear-gradient(180deg, rgba(9,19,21,0.65) 0%, rgba(9,19,21,0.82) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#F3E7D9]/80 mb-1.5">
              <span className="h-[2px] w-4 bg-[#28E8D0]" />
              <span>THE PROBLEM</span>
              <span className="h-[2px] w-4 bg-[#28E8D0]" />
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.1] text-white">
              Why Founders Struggle{" "}
              <span className="text-[#28E8D0]">with Content?</span>
            </h2>
          </div>

          {/* 2-Column Alternating Cards Grid */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {PROBLEMS.map((item) => {
              const Icon = item.icon;
              const isLight = item.variant === "light";
              const isTeal = item.variant === "teal";

              return (
                <div
                  key={item.num}
                  className={`group flex items-center gap-3.5 sm:gap-4 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 transition-all duration-300 hover:scale-[1.015] ${
                    isLight
                      ? "bg-[#F2EDE4] text-[#091315] shadow-[0_10px_25px_rgba(0,0,0,0.28)]"
                      : isTeal
                      ? "border border-[#28E8D0]/45 bg-gradient-to-r from-[#0B2629] via-[#091D20] to-[#139A8B]/30 text-white"
                      : "border border-amber-400/50 bg-gradient-to-r from-[#24190B] via-[#1A140C] to-[#F59E0B]/25 text-white"
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full text-xs sm:text-sm font-black ${
                      isLight
                        ? "bg-[#139A8B] text-white"
                        : isTeal
                        ? "bg-[#28E8D0] text-[#091315]"
                        : "bg-amber-400 text-[#091315]"
                    }`}
                  >
                    {item.num}
                  </span>

                  <div
                    className={`flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl ${
                      isLight
                        ? "bg-[#091315]/10 text-[#091315]"
                        : isTeal
                        ? "bg-white/10 text-[#28E8D0]"
                        : "bg-white/10 text-amber-300"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <h3
                      className={`text-sm sm:text-base font-extrabold leading-snug ${
                        isLight ? "text-[#091315]" : "text-white"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-0.5 text-xs sm:text-[13px] leading-snug ${
                        isLight ? "text-[#091315]/75" : "text-[#F3E7D9]/80"
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href="#solution"
              className="inline-flex items-center gap-2 rounded-full bg-[#28E8D0] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-[#091315] hover:bg-[#3df2db] transition cursor-pointer"
            >
              <span>See The Solution</span>
              <ArrowRight className="h-4 w-4 stroke-[2.2]" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 3. SOLUTION (WARM CREAM PLASTER — FLUSH) ==================== */}
      <section
        id="solution"
        className="relative w-full bg-[#F2EDE4] text-[#091315] py-7 sm:py-9 lg:py-10 overflow-hidden"
      >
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

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#091315]/80 mb-1.5">
              <span className="h-[2px] w-4 bg-[#139A8B]" />
              <span>THE SOLUTION</span>
              <span className="h-[2px] w-4 bg-[#139A8B]" />
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.1] text-[#091315]">
              Our Production System.{" "}
              <span className="text-[#139A8B]">Made Simple.</span>
            </h2>
          </div>

          {/* 4 Step Cards with Visual Frame */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {SOLUTION_STEPS.map((step) => {
              const isAmber = step.accent === "amber";
              return (
                <div
                  key={step.num}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-[#091315]/12 bg-[#FAF7F2]/90 p-3.5 sm:p-4 shadow-[0_10px_24px_rgba(9,19,21,0.08)] hover:border-[#139A8B]/50 transition-all duration-300"
                >
                  <div className="flex items-start gap-3 sm:gap-3.5 flex-1 min-w-0">
                    <span
                      className={`mt-0.5 flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full text-xs sm:text-sm font-black text-white ${
                        isAmber ? "bg-amber-500" : "bg-[#139A8B]"
                      }`}
                    >
                      {step.num}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-extrabold text-[#091315] leading-snug">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#091315]/75">
                        {step.desc}
                      </p>
                    </div>
                  </div>

                  <div className="h-20 w-28 sm:h-24 sm:w-32 shrink-0 rounded-xl overflow-hidden bg-[#091315] border border-[#091315]/10">
                    <img
                      src={step.image}
                      alt={step.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 4. PACKAGES — VALUE LADDER (DARK STUDIO — FLUSH) ==================== */}
      <section
        id="packages"
        className="relative w-full bg-[#091315] text-[#F3E7D9] py-7 sm:py-9 lg:py-10 overflow-hidden"
      >
        <img
          src="/dark-bg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-60 select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 75% 25%, rgba(245,158,11,0.14) 0%, transparent 45%), radial-gradient(circle at 25% 75%, rgba(40,232,208,0.14) 0%, transparent 45%), linear-gradient(180deg, rgba(9,19,21,0.65) 0%, rgba(9,19,21,0.85) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#F3E7D9]/80 mb-1.5">
              <span className="h-[2px] w-4 bg-[#28E8D0]" />
              <span>VALUE LADDER</span>
              <span className="h-[2px] w-4 bg-[#28E8D0]" />
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.1] text-white">
              Choose Your{" "}
              <span className="text-[#28E8D0]">Growth Step.</span>
            </h2>
          </div>

          {/* 2-Column Value Ladder Cards */}
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {PACKAGES.map((pkg) => {
              const isSelected = selectedPackage === pkg.id;
              const isFeatured = Boolean(pkg.featured);

              return (
                <div
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg.id)}
                  className={`relative flex flex-col justify-between rounded-2xl sm:rounded-3xl p-5 sm:p-7 transition-all duration-300 cursor-pointer ${
                    isFeatured
                      ? "border-2 border-amber-400/90 bg-[#071113]/95 shadow-[0_0_32px_rgba(245,158,11,0.2)]"
                      : isSelected
                      ? "border border-[#28E8D0] bg-[#071113]/90 shadow-[0_0_24px_rgba(40,232,208,0.18)]"
                      : "border border-white/15 bg-[#071113]/85 hover:border-[#28E8D0]/50"
                  }`}
                >
                  {pkg.badge && (
                    <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 px-3.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-[#091315] shadow-md whitespace-nowrap">
                      {pkg.badge}
                    </span>
                  )}

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#28E8D0]">
                        {pkg.periodLabel}
                      </span>
                      <span className="text-xs font-bold text-[#F3E7D9]/70">
                        {pkg.priceLabel}
                      </span>
                    </div>

                    <h3 className="mt-2 text-2xl font-extrabold text-white">
                      {pkg.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#F3E7D9]/75 leading-relaxed">
                      {pkg.tagline}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                      {pkg.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#F3E7D9]/90"
                        >
                          <Check
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isFeatured ? "text-amber-400" : "text-[#28E8D0]"
                            }`}
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <a
                      href={pkg.ctaHref}
                      className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                        isFeatured
                          ? "bg-gradient-to-r from-amber-400 to-amber-500 text-[#091315] hover:brightness-105"
                          : "border border-[#28E8D0]/60 bg-[#28E8D0]/15 text-[#28E8D0] hover:bg-[#28E8D0] hover:text-[#091315]"
                      }`}
                    >
                      <span>{pkg.ctaText}</span>
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 5. FAQs (WARM CREAM PLASTER — FLUSH) ==================== */}
      <section
        id="faqs"
        className="relative w-full bg-[#F2EDE4] text-[#091315] py-7 sm:py-9 lg:py-10 overflow-hidden"
      >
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
              "linear-gradient(180deg, rgba(242,237,228,0.5) 0%, rgba(235,229,218,0.68) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center justify-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#091315]/80 mb-1.5">
              <span className="h-[2px] w-4 bg-[#139A8B]" />
              <span>FAQs</span>
              <span className="h-[2px] w-4 bg-[#139A8B]" />
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.1] text-[#091315]">
              Got Questions?{" "}
              <span className="text-[#139A8B]">We&apos;ve Got Answers.</span>
            </h2>
          </div>

          {/* 2-Column FAQ Grid */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 items-start">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="rounded-xl border border-[#091315]/15 bg-[#FAF7F2]/95 overflow-hidden shadow-[0_6px_18px_rgba(9,19,21,0.06)]"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(faq.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left text-xs sm:text-sm font-extrabold text-[#091315] hover:bg-[#091315]/[0.03] transition cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#139A8B]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[#091315]/70" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-3.5 pt-0.5 text-xs sm:text-[13px] leading-relaxed text-[#091315]/80 border-t border-[#091315]/10">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href="#consultation"
              className="inline-flex items-center gap-2 rounded-full bg-[#139A8B] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-[#108275] transition cursor-pointer"
            >
              <span>Book Your Shoot</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 6. FINAL CTA BAND (DARK STUDIO — ABOVE FOOTER) ==================== */}
      <section
        id="consultation"
        className="relative w-full bg-[#091315] text-[#F3E7D9] py-7 sm:py-8 overflow-hidden"
      >
        <img
          src="/dark-bg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55 select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(9,19,21,0.85) 0%, rgba(9,19,21,0.65) 50%, rgba(9,19,21,0.88) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
              Let&apos;s Create Something{" "}
              <span className="text-[#28E8D0]">Extraordinary</span> Together.
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#F3E7D9]/75">
              Book a shoot today and start producing high-impact iPhone content
              with clarity.
            </p>
          </div>

          <a
            href="#offer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#28E8D0] px-6 py-3 text-xs sm:text-sm font-extrabold text-[#091315] shadow-[0_0_24px_rgba(40,232,208,0.28)] hover:bg-[#3df2db] transition cursor-pointer"
          >
            <span>Book a Shoot</span>
            <ArrowRight className="h-4 w-4 stroke-[2.3]" />
          </a>
        </div>
      </section>

      {/* ==================== VSL PREVIEW MODAL ==================== */}
      {vslOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xs p-4"
          onClick={() => setVslOpen(false)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl border border-[#28E8D0]/45 bg-[#071113] p-4 sm:p-6 text-[#F3E7D9] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-white/10">
              <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#28E8D0]">
                Studio Founders — Video Sales Letter
              </div>
              <button
                type="button"
                onClick={() => setVslOpen(false)}
                aria-label="Close VSL preview"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:text-[#28E8D0] transition cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 aspect-video w-full rounded-xl bg-black overflow-hidden relative flex flex-col items-center justify-center text-center p-6 border border-white/10">
              <img
                src="/Cinematic Smartphone Filming Rig Studio.png"
                alt="VSL Video Frame"
                className="absolute inset-0 h-full w-full object-cover opacity-40"
              />
              <div className="relative z-10 max-w-md space-y-2">
                <p className="text-base sm:text-xl font-extrabold text-white">
                  Connect Your VSL Video URL or Embed Here
                </p>
                <p className="text-xs sm:text-sm text-[#F3E7D9]/80">
                  Replace this preview block with your YouTube, Vimeo, or MP4
                  video player whenever your VSL file is ready.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
