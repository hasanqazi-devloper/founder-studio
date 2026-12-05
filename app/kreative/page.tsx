"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  ArrowRight,
  DollarSign,
  Clock,
  HelpCircle,
  Brain,
  Smartphone,
  Home,
  Sparkles,
  Rocket,
  Check,
  Gift,
  Plus,
  Minus,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "923239869805";

function getWhatsAppBuildHref(contextLabel: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi KREATIV by Founderstudio, I want to build my studio (${contextLabel}).`
  )}`;
}

function publicAsset(filename: string) {
  return encodeURI(`/${filename}`);
}

interface ProblemItem {
  title: string;
  desc: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  variant: "light" | "teal" | "amber";
}

interface SolutionStep {
  title: string;
  desc: string;
  image: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: "teal" | "amber";
}

interface StudioPackage {
  id: string;
  badge?: string;
  name: string;
  tagline: string;
  originalPrice: string;
  eventPrice: string;
  discount: string;
  features: string[];
  ctaText: string;
  featured?: boolean;
}

interface BonusItem {
  code: string;
  title: string;
  desc: string;
  valueLabel: string;
  accent: "teal" | "amber";
}

interface FaqItem {
  id: string;
  num: string;
  question: string;
  answer: React.ReactNode;
}

const PROBLEMS: ProblemItem[] = [
  {
    title: "EXPENSIVE GEAR",
    desc: "You think great content needs expensive cameras.",
    image: publicAsset("Cinematic Camera Rig in Teal and Amber.png"),
    icon: DollarSign,
    variant: "light",
  },
  {
    title: "NO TIME",
    desc: "You believe content takes hours every week.",
    image: publicAsset("Timeless Teal and Amber Desk Still Life.png"),
    icon: Clock,
    variant: "teal",
  },
  {
    title: "SELF-DOUBT",
    desc: "You think your stories aren't worth sharing.",
    image: publicAsset("Thoughtful Podcaster in Teal-Amber Studio.png"),
    icon: HelpCircle,
    variant: "amber",
  },
  {
    title: "OVERTHINKING",
    desc: "You keep waiting for the perfect take.",
    image: publicAsset("Cinematic Filmmaker’s Storyboard Desk.png"),
    icon: Brain,
    variant: "light",
  },
];

const SOLUTION_STEPS: SolutionStep[] = [
  {
    title: "CAMERA IN HAND",
    desc: "Your phone is all you need to start.",
    image: publicAsset("Cinematic Smartphone Filming Setup.png"),
    icon: Smartphone,
    accent: "teal",
  },
  {
    title: "STUDIO AT YOUR PLACE",
    desc: "We set up your studio, so you save time.",
    image: publicAsset("Cozy Creator Studio Workspace.png"),
    icon: Home,
    accent: "amber",
  },
  {
    title: "YOUR STORY MATTERS",
    desc: "Your audience wants to hear you.",
    image: publicAsset("Modern Creator Studio Setup.png"),
    icon: Sparkles,
    accent: "teal",
  },
  {
    title: "START BEFORE READY",
    desc: "Stop waiting. Start creating today.",
    image: publicAsset("Cinematic Creator Studio Setup.png"),
    icon: Rocket,
    accent: "amber",
  },
];

const PACKAGES: StudioPackage[] = [
  {
    id: "standard-studio",
    name: "STANDARD STUDIO",
    tagline: "Everything you need to set up your own content studio.",
    originalPrice: "PKR 75,000",
    eventPrice: "PKR 59,999 only",
    discount: "FLAT 20% OFF",
    features: [
      "1x Key Light",
      "1x Fill Light",
      "1x Ambient Light",
      "1x Rim Light",
      "4x Light Stands",
      "1x Three-in-One Tripod Stand",
    ],
    ctaText: "CHOOSE YOUR SETUP",
    featured: false,
  },
  {
    id: "premium-studio",
    badge: "MOST POPULAR",
    name: "PREMIUM STUDIO",
    tagline:
      "An upgraded studio setup for founders who want more flexibility and control over their content.",
    originalPrice: "PKR 120,000",
    eventPrice: "PKR 95,999 only",
    discount: "FLAT 20% OFF",
    features: [
      "1x Key Light",
      "1x Fill Light",
      "1x Ambient Light",
      "1x Rim Light",
      "1x Torch Light",
      "5x Light Stands / Accessories",
      "1x Three-in-One Tripod Stand",
    ],
    ctaText: "CHOOSE YOUR SETUP",
    featured: true,
  },
];

const BONUSES: BonusItem[] = [
  {
    code: "BONUS 01",
    title: "FREE STUDIO SETUP",
    desc: "Set up your studio in your own space.",
    valueLabel: "Value: PKR 15,000 FREE",
    accent: "teal",
  },
  {
    code: "BONUS 02",
    title: "FREE STUDIO CONSULTATION",
    desc: "Expert guidance on studio setup, lighting, audio, and creating your ideal shooting environment.",
    valueLabel: "Value: PKR 15,000 - FREE",
    accent: "amber",
  },
];

const FAQS: FaqItem[] = [
  {
    id: "faq-01",
    num: "01",
    question: "Who is this for?",
    answer:
      "It's for founders who understand the long-term value of content and are ready to invest in building their personal brand.",
  },
  {
    id: "faq-02",
    num: "02",
    question: "What is the minimum commitment period?",
    answer:
      "We require a minimum commitment of 3 months (90 days). This gives us time to understand your brand, build a content strategy and work towards meaningful growth.",
  },
  {
    id: "faq-03",
    num: "03",
    question: "What are your payment terms?",
    answer: (
      <div className="space-y-1.5">
        <p>We follow an advance payment model with two flexible options:</p>
        <p>
          <span className="font-bold text-[#091315]">Option 1:</span> 100%
          payment at the beginning of each month.
        </p>
        <p>
          <span className="font-bold text-[#091315]">Option 2:</span> 50% at
          the beginning of the month and the remaining 50% midway through the
          month.
        </p>
      </div>
    ),
  },
  {
    id: "faq-04",
    num: "04",
    question: "Do you guarantee results?",
    answer: (
      <div className="space-y-1.5">
        <p>
          We&apos;ve helped founders achieve 3M+ impressions, secure brand
          deals, and grow their audiences. However, social media growth depends
          on several factors, so we don&apos;t guarantee specific numbers or
          outcomes.
        </p>
        <p>
          What we do guarantee is a structured process to help you build your
          personal brand.
        </p>
      </div>
    ),
  },
  {
    id: "faq-05",
    num: "05",
    question: "Do I need a dedicated studio room?",
    answer:
      "Not necessarily. A suitable corner or small space at your home or office can work perfectly.",
  },
  {
    id: "faq-06",
    num: "06",
    question: "What if I don't know how to use the equipment?",
    answer:
      "We'll guide you through the setup and help you understand how to use your equipment.",
  },
  {
    id: "faq-07",
    num: "07",
    question: "Can I use the setup for different types of content?",
    answer:
      "Yes. Your studio can be used for personal branding videos, educational content, product videos, podcasts, interviews, and online meetings.",
  },
  {
    id: "faq-08",
    num: "08",
    question: "Is the equipment easy to set up and use?",
    answer:
      "Yes. Our studio setups are designed to make content creation simple. We'll help you get your lights, microphone, and recording space ready so you can focus on creating.",
  },
];

export default function FunnelPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [vslOpen, setVslOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] =
    useState<string>("premium-studio");
  const [openFaqId, setOpenFaqId] = useState<string | null>("faq-01");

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
      {/* ==================== 1. KREATIV HERO & VSL (DARK STUDIO) ==================== */}
      <section
        id="offer"
        className="relative w-full bg-[#091315] text-[#F3E7D9] pt-8 pb-8 sm:pt-10 sm:pb-10 lg:pt-12 lg:pb-11 overflow-hidden"
      >
        <img
          src="/dark-bg.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-70 select-none"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 15%, rgba(40,232,208,0.18) 0%, transparent 48%), radial-gradient(circle at 16% 32%, rgba(29,185,165,0.15) 0%, transparent 42%), radial-gradient(circle at 84% 32%, rgba(245,158,11,0.16) 0%, transparent 42%), linear-gradient(180deg, rgba(7,17,19,0.48) 0%, rgba(9,19,21,0.78) 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
          {/* Main Brand Logo Lockup: KREATIV with by founderstudio below */}
          <div className="flex flex-col items-center justify-center mb-5 sm:mb-6">
            <div className="inline-flex flex-col items-center justify-center rounded-2xl border border-[#28E8D0]/30 bg-[#071113]/85 px-6 py-3 sm:px-8 sm:py-3.5 shadow-[0_0_32px_rgba(40,232,208,0.16)] backdrop-blur-xs">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-5 sm:w-7 bg-gradient-to-r from-transparent to-[#28E8D0]" />
                <span className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-[0.14em] uppercase text-[#28E8D0] leading-none drop-shadow-[0_0_18px_rgba(40,232,208,0.35)]">
                  KREATIV
                </span>
                <span className="h-[2px] w-5 sm:w-7 bg-gradient-to-l from-transparent to-amber-400" />
              </div>
              <span className="mt-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.18em] lowercase text-[#F3E7D9]/75 leading-none">
                by founderstudio
              </span>
            </div>
          </div>

          {/* Centered Headline + Left/Right Floating Accents */}
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:flex absolute left-2 lg:left-6 top-1/2 -translate-y-1/2 h-16 w-16 lg:h-20 lg:w-20 items-center justify-center rounded-2xl border border-[#28E8D0]/35 bg-[#071113]/85 text-[#28E8D0] shadow-[0_0_28px_rgba(40,232,208,0.22)] -rotate-6"
            >
              <Smartphone className="h-7 w-7 lg:h-8 lg:w-8" />
            </div>

            <div className="max-w-3xl">
              <h1 className="text-2xl sm:text-4xl lg:text-[48px] font-black tracking-tight leading-[1.1] text-white">
                APNA STUDIO HOGA, TOH CONTENT BANANA{" "}
                <span className="block mt-1 text-[#28E8D0]">
                  AUR BHI AASAAN HOGA!
                </span>
              </h1>

              <p className="mt-3 mx-auto max-w-2xl text-xs sm:text-sm lg:text-[15px] text-[#F3E7D9]/85 font-semibold leading-relaxed">
                If you want to build your content studio at your own place,
                we&apos;ve got you!
              </p>

              <p className="mt-1.5 mx-auto max-w-2xl text-xs sm:text-sm text-[#F3E7D9]/75 font-normal leading-relaxed">
                Providing the equipment, the setup, and the guidance you need to
                start creating content consistently.
              </p>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none hidden md:flex absolute right-2 lg:right-6 top-1/2 -translate-y-1/2 h-16 w-16 lg:h-20 lg:w-20 items-center justify-center rounded-2xl border border-amber-400/40 bg-[#071113]/85 text-amber-400 shadow-[0_0_28px_rgba(245,158,11,0.22)] rotate-6"
            >
              <Home className="h-7 w-7 lg:h-8 lg:w-8" />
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
              aria-label="Play KREATIV by founderstudio Video"
              className="group relative aspect-video w-full rounded-[14px] sm:rounded-[22px] bg-[#071113] overflow-hidden cursor-pointer flex items-center justify-center"
            >
              <img
                src={publicAsset("Cinematic Creator Studio Setup.png")}
                alt="KREATIV by founderstudio Preview"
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

              <span className="relative z-10 flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-white/80 bg-[#091315]/65 text-white shadow-[0_0_26px_rgba(40,232,208,0.35)] backdrop-blur-xs transition-all duration-300 group-hover:scale-110 group-hover:border-[#28E8D0] group-hover:bg-[#28E8D0] group-hover:text-[#091315]">
                <Play className="h-6 w-6 sm:h-7 sm:w-7 fill-current translate-x-[2px]" />
              </span>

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
              <span>CHOOSE YOUR SETUP</span>
              <ArrowRight className="h-4 w-4 stroke-[2.3]" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 2. WHY DO FOUNDERS STRUGGLE WITH CONTENT? (DARK STUDIO) ==================== */}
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
              <span>THE REALITY</span>
              <span className="h-[2px] w-4 bg-[#28E8D0]" />
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.1] text-white">
              WHY DO FOUNDERS STRUGGLE{" "}
              <span className="text-[#28E8D0]">WITH CONTENT?</span>
            </h2>
          </div>

          {/* 2-Column Alternating Cards Grid with Images */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
            {PROBLEMS.map((item) => {
              const Icon = item.icon;
              const isLight = item.variant === "light";
              const isTeal = item.variant === "teal";

              return (
                <div
                  key={item.title}
                  className={`group flex items-center justify-between gap-3 sm:gap-4 rounded-2xl px-4 py-3.5 sm:px-5 sm:py-4 transition-all duration-300 hover:scale-[1.015] ${
                    isLight
                      ? "bg-[#F2EDE4] text-[#091315] shadow-[0_10px_25px_rgba(0,0,0,0.28)]"
                      : isTeal
                        ? "border border-[#28E8D0]/45 bg-gradient-to-r from-[#0B2629] via-[#091D20] to-[#139A8B]/30 text-white"
                        : "border border-amber-400/50 bg-gradient-to-r from-[#24190B] via-[#1A140C] to-[#F59E0B]/25 text-white"
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-3.5 min-w-0 flex-1">
                    <div
                      className={`flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl ${
                        isLight
                          ? "bg-[#139A8B]/15 text-[#139A8B]"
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

                  <div className="h-16 w-22 sm:h-20 sm:w-28 shrink-0 rounded-xl overflow-hidden bg-[#091315] border border-black/15">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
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
              <span>The Solution</span>
              <ArrowRight className="h-4 w-4 stroke-[2.2]" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 3. THE SOLUTION (WARM CREAM PLASTER) ==================== */}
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
              <span>HOW IT WORKS</span>
              <span className="h-[2px] w-4 bg-[#139A8B]" />
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.1] text-[#091315]">
              The <span className="text-[#139A8B]">Solution</span>
            </h2>
          </div>

          {/* 4 Solution Cards with Images */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {SOLUTION_STEPS.map((step) => {
              const StepIcon = step.icon;
              const isAmber = step.accent === "amber";
              return (
                <div
                  key={step.title}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-[#091315]/12 bg-[#FAF7F2]/90 p-3.5 sm:p-4 shadow-[0_10px_24px_rgba(9,19,21,0.08)] hover:border-[#139A8B]/50 transition-all duration-300"
                >
                  <div className="flex items-start gap-3 sm:gap-3.5 flex-1 min-w-0">
                    <div
                      className={`mt-0.5 flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl ${
                        isAmber
                          ? "bg-amber-500/15 text-amber-600"
                          : "bg-[#139A8B]/15 text-[#139A8B]"
                      }`}
                    >
                      <StepIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>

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

          <div className="mt-6 flex justify-center">
            <a
              href="#packages"
              className="inline-flex items-center gap-2 rounded-full bg-[#139A8B] px-6 py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white hover:bg-[#108275] transition cursor-pointer"
            >
              <span>CHOOSE YOUR SETUP</span>
              <ArrowRight className="h-4 w-4 stroke-[2.2]" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 4. PACKAGES & BONUSES (DARK STUDIO) ==================== */}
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
              <span>STUDIO SETUPS</span>
              <span className="h-[2px] w-4 bg-[#28E8D0]" />
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.1] text-white">
              Packages —{" "}
              <span className="text-[#28E8D0]">Choose Your Setup</span>
            </h2>
          </div>

          {/* 2-Column Studio Package Cards */}
          <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {PACKAGES.map((pkg) => {
              const isSelected = selectedPackage === pkg.id;
              const isFeatured = Boolean(pkg.featured);
              const waHref = getWhatsAppBuildHref(
                `${pkg.name} (${pkg.eventPrice})`
              );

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
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="rounded-full bg-[#28E8D0]/15 border border-[#28E8D0]/40 px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#28E8D0]">
                        {pkg.discount}
                      </span>
                      <span className="text-xs font-semibold text-[#F3E7D9]/65 line-through">
                        Original Price: {pkg.originalPrice}
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl font-extrabold text-white">
                      {pkg.name}
                    </h3>
                    <p className="mt-1.5 text-xs sm:text-sm text-[#F3E7D9]/75 leading-relaxed">
                      {pkg.tagline}
                    </p>

                    <div className="mt-4 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 flex items-baseline justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#F3E7D9]/65">
                        EVENT PRICE
                      </span>
                      <span
                        className={`text-xl sm:text-2xl font-black tracking-tight ${
                          isFeatured ? "text-amber-400" : "text-[#28E8D0]"
                        }`}
                      >
                        {pkg.eventPrice}
                      </span>
                    </div>

                    <div className="mt-4 border-t border-white/10 pt-4">
                      <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#F3E7D9]/75 mb-2.5">
                        Equipment included
                      </div>
                      <ul className="space-y-2">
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
                  </div>

                  <div className="mt-6 pt-2">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider transition cursor-pointer ${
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

          {/* YOUR BONUSES ARE ON US! Block */}
          <div
            id="bonuses"
            className="mt-8 rounded-2xl sm:rounded-3xl border border-[#28E8D0]/35 bg-[#071113]/90 p-5 sm:p-7 shadow-[0_14px_34px_rgba(0,0,0,0.4)]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-white/10">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#28E8D0]/15 text-[#28E8D0]">
                  <Gift className="h-5 w-5" />
                </span>
                <h3 className="text-lg sm:text-2xl font-black tracking-tight text-white">
                  YOUR BONUSES ARE ON US!
                </h3>
              </div>

              <span className="inline-flex items-center self-start sm:self-auto rounded-full bg-amber-400/15 border border-amber-400/40 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                TOTAL BONUS VALUE: PKR 30,000
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {BONUSES.map((bonus) => {
                const isAmber = bonus.accent === "amber";
                return (
                  <div
                    key={bonus.code}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex flex-col justify-between gap-2.5"
                  >
                    <div>
                      <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#28E8D0]">
                        {bonus.code}
                      </div>
                      <h4 className="mt-1 text-sm sm:text-base font-extrabold text-white">
                        {bonus.title}
                      </h4>
                      <p className="mt-1 text-xs text-[#F3E7D9]/75 leading-relaxed">
                        {bonus.desc}
                      </p>
                    </div>
                    <div
                      className={`text-xs font-extrabold ${
                        isAmber ? "text-amber-400" : "text-[#28E8D0]"
                      }`}
                    >
                      {bonus.valueLabel}
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-5 text-center text-xs sm:text-sm font-black uppercase tracking-[0.14em] text-[#28E8D0]">
              SETUP HUM KARENGE. AUR CONTENT AAP BANAYENGE!
            </p>
          </div>
        </div>
      </section>

      {/* ==================== 5. FAQS (WARM CREAM PLASTER) ==================== */}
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
              <span>FAQ&apos;S</span>
              <span className="h-[2px] w-4 bg-[#139A8B]" />
            </div>

            <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-[1.1] text-[#091315]">
              Frequently Asked{" "}
              <span className="text-[#139A8B]">Questions.</span>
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
                    <span className="flex items-center gap-2.5">
                      <span className="text-[#139A8B] font-black">
                        {faq.num}.
                      </span>
                      <span>{faq.question}</span>
                    </span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#139A8B]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[#091315]/70" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-4 pb-3.5 pt-2 text-xs sm:text-[13px] leading-relaxed text-[#091315]/80 border-t border-[#091315]/10">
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
              className="inline-flex items-center gap-2 rounded-full bg-[#139A8B] px-6 py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-white hover:bg-[#108275] transition cursor-pointer"
            >
              <span>BUILD MY STUDIO</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ==================== 6. READY TO BUILD YOUR OWN STUDIO? (DARK STUDIO) ==================== */}
      <section
        id="consultation"
        className="relative w-full bg-[#091315] text-[#F3E7D9] py-7 sm:py-9 overflow-hidden"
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
              READY TO BUILD YOUR{" "}
              <span className="text-[#28E8D0]">OWN STUDIO?</span>
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#F3E7D9]/75">
              Your stories deserve more than just a camera roll. Give them a
              space to come to life.
            </p>
            <p className="mt-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.16em] text-amber-400">
              APNA STUDIO. APNI STORY. APNA BRAND.
            </p>
          </div>

          <a
            href={getWhatsAppBuildHref("READY TO BUILD YOUR OWN STUDIO?")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#28E8D0] px-6 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#091315] shadow-[0_0_24px_rgba(40,232,208,0.28)] hover:bg-[#3df2db] transition cursor-pointer"
          >
            <span>BUILD MY STUDIO</span>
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
                KREATIV by founderstudio — Video Preview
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
                src={publicAsset("Cinematic Creator Studio Setup.png")}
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