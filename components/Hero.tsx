"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  ArrowUpRight,
  ArrowRight,
  Calendar,
  Clapperboard,
  Users,
  Trophy,
} from "lucide-react";

interface AnimatedStatValueProps {
  target: number;
  suffix?: string;
  startAnimation: boolean;
  duration?: number;
  className?: string;
}

function AnimatedStatValue({
  target,
  suffix = "+",
  startAnimation,
  duration = 1400,
  className = "",
}: AnimatedStatValueProps) {
  const [count, setCount] = useState(0);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!startAnimation) return;

    let frameId: number;
    let startTime: number | null = null;
    setSettled(false);

    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic for crisp deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(eased * target);
      setCount(currentValue);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setCount(target);
        setSettled(true);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [startAnimation, target, duration]);

  return (
    <span
      className={`inline-block transition-transform duration-300 ${
        settled ? "scale-100" : "scale-[1.03]"
      } ${className}`}
    >
      {count}
      {suffix}
    </span>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const desktopStats = [
    { icon: Clapperboard, target: 120, suffix: "+", label: "Projects Delivered" },
    { icon: Users, target: 50, suffix: "+", label: "Happy Clients" },
    { icon: Trophy, target: 3, suffix: "+", label: "Years of Excellence" },
  ];

  const mobileStats = [
    { target: 120, suffix: "+", label: "Projects" },
    { target: 50, suffix: "+", label: "Clients" },
    { target: 3, suffix: "+", label: "Years" },
  ];

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative w-full min-h-[84vh] lg:min-h-[90vh] flex flex-col justify-between bg-[#091315] text-[#F3E7D9] overflow-hidden pt-4 pb-6 sm:pt-10 sm:pb-10 lg:py-12"
    >
      {/* Subtle Studio Texture & Ambient Motion Keyframes */}
      <style jsx>{`
        @keyframes heroAmbientPulse {
          0%,
          100% {
            opacity: 0.45;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.06);
          }
        }
        @keyframes mobileLightSweep {
          0%,
          100% {
            transform: translateX(-8%) rotate(-14deg);
            opacity: 0.35;
          }
          50% {
            transform: translateX(10%) rotate(-14deg);
            opacity: 0.65;
          }
        }
        .hero-ambient-glow {
          animation: heroAmbientPulse 6s ease-in-out infinite;
        }
        .mobile-light-sweep {
          animation: mobileLightSweep 7s ease-in-out infinite;
        }
      `}</style>

      {/* Desktop Background Image (md and up) */}
      <div
        className="pointer-events-none hidden md:block absolute inset-0 z-0 bg-cover bg-no-repeat bg-[78%_center] lg:bg-right opacity-95"
        style={{
          backgroundImage:
            "url('/Cinematic Smartphone Filming Rig Studio.png')",
        }}
      />

      {/* Mobile Background Image (Below md — clean framing so rig & studio lights stay clear) */}
      <div
        className="pointer-events-none block md:hidden absolute inset-0 z-0 bg-cover bg-no-repeat bg-[center_78%] scale-105 origin-center opacity-100"
        style={{
          backgroundImage:
            "url('/Cinematic iPhone Filming Rig in Teal Smoke.png')",
        }}
      />

      {/* Mobile Image Texture + Effects Layer (Grid + Grain + Teal/Amber Glow + Animated Light Beam) */}
      <div
        aria-hidden="true"
        className="pointer-events-none block md:hidden absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(circle at 20% 16%, rgba(40, 232, 208, 0.24) 0%, transparent 48%), radial-gradient(circle at 85% 32%, rgba(245, 158, 11, 0.18) 0%, transparent 46%), radial-gradient(circle at 50% 72%, rgba(29, 185, 165, 0.12) 0%, transparent 55%)",
        }}
      />
      <div
        aria-hidden="true"
        className="mobile-light-sweep pointer-events-none block md:hidden absolute -top-16 -left-10 z-[1] h-80 w-44 bg-gradient-to-b from-[#28E8D0]/20 via-[#1DB9A5]/8 to-transparent blur-xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none block md:hidden absolute top-20 right-2 z-[1] h-56 w-28 rotate-12 bg-gradient-to-b from-amber-400/16 via-amber-500/6 to-transparent blur-xl"
      />

      {/* Textured Studio Overlay: Fine Grid + Micro Grain + Teal/Amber Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(243,231,217,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(243,231,217,0.12) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.28] mix-blend-overlay"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.34) 0.7px, transparent 0.7px)",
          backgroundSize: "4px 4px",
        }}
      />

      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none absolute -top-24 -right-20 z-[1] h-72 w-72 sm:h-96 sm:w-96 rounded-full bg-[#1DB9A5]/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="hero-ambient-glow pointer-events-none absolute bottom-10 -left-20 z-[1] h-64 w-64 rounded-full bg-amber-500/10 blur-3xl"
      />

      {/* Top-Left Diagonal Dark Panel + Glowing Teal Slice (Desktop) */}
      <div
        className="pointer-events-none hidden md:block absolute -top-2 -left-2 z-[2] h-[350px] w-[58%] lg:w-[52%] bg-gradient-to-br from-[#060C0E] via-[#0A1517] to-[#091315]/95 opacity-95"
        style={{
          clipPath: "polygon(0 0, 100% 0, 82% 100%, 0% 100%)",
        }}
      />
      <div
        className="pointer-events-none hidden md:block absolute top-0 left-[46%] lg:left-[43%] z-[2] h-44 w-24 bg-gradient-to-b from-[#1DB9A5]/75 via-[#1DB9A5]/25 to-transparent blur-[1px]"
        style={{
          clipPath: "polygon(65% 0, 100% 0, 22% 100%, 0 100%)",
        }}
      />

      {/* Mobile Overlay over Image + Texture */}
      <div
        className="pointer-events-none block md:hidden absolute inset-0 z-[2]"
        style={{
          background:
            "linear-gradient(180deg, rgba(6,19,22,0.88) 0%, rgba(9,25,28,0.52) 42%, rgba(9,19,21,0.12) 100%)",
        }}
      />
      <div className="pointer-events-none block md:hidden absolute inset-x-0 bottom-0 h-32 z-[2] bg-gradient-to-t from-[#091315]/90 via-[#091315]/65 to-transparent" />

      {/* Desktop Overlays */}
      <div className="pointer-events-none hidden md:block absolute inset-0 z-[2] bg-gradient-to-r from-[#091315] via-[#091315]/80 to-transparent lg:via-[#091315]/58" />
      <div className="pointer-events-none hidden md:block absolute inset-0 z-[2] bg-gradient-to-t from-[#091315]/85 via-transparent to-[#091315]/35" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex-grow flex flex-col justify-between">
        {/* Upper / Main Content Area */}
        <div className="relative px-0.5 py-1 sm:px-7 sm:py-4 my-auto">
          {/* Desktop Top Corner Brackets */}
          <span className="pointer-events-none hidden md:block absolute top-0 left-0 h-6 w-6 border-t-[1.5px] border-l-[1.5px] border-[#F3E7D9]/45" />
          <span className="pointer-events-none hidden md:block absolute top-0 right-0 h-6 w-6 border-t-[1.5px] border-r-[1.5px] border-[#F3E7D9]/45" />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8 py-1 sm:py-4">
            {/* Left / Mobile Top Content Column */}
            <div className="lg:col-span-7 space-y-3.5 sm:space-y-5 max-w-xl">
              {/* Eyebrow Label */}
              <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#F3E7D9]/90">
                <span className="h-2 w-2 rounded-full bg-[#E50914] animate-pulse" />
                <span>CREATIVE IPHONE PRODUCTION STUDIO</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-[38px] sm:text-5xl lg:text-[62px] font-extrabold tracking-tight leading-[1.03] text-[#F3E7D9] drop-shadow-[0_2px_12px_rgba(0,0,0,0.65)]">
                Build. Create.
                <span className="mt-1 flex flex-wrap items-center gap-x-4">
                  <span className="text-[#1DB9A5]">Scale.</span>
                  <svg
                    viewBox="0 0 180 24"
                    fill="none"
                    className="hidden sm:block w-44 h-5 text-amber-400"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 11C52 5 124 4 176 9"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M22 18C68 14 118 13 158 16"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                  </svg>
                </span>
              </h1>

              {/* Subheadline */}
              <p className="text-sm sm:text-base lg:text-[17px] leading-[1.52] text-[#F3E7D9]/85 font-normal max-w-[340px] sm:max-w-md drop-shadow-[0_1px_8px_rgba(0,0,0,0.65)]">
                From idea to final production — we create high-impact iPhone
                content, stories and studio setups for camera-shy founders and
                growing brands.
              </p>

              {/* CTA Buttons — Compact on Mobile so Rig & Camera Lens Stay Visible */}
              <div className="flex flex-wrap sm:flex-row items-center gap-2 sm:gap-3 pt-0.5 sm:pt-1">
                <a
                  href="#consultation"
                  className="inline-flex flex-1 sm:flex-initial items-center justify-center gap-1.5 sm:gap-2.5 rounded-full bg-[#F3E7D9] md:bg-gradient-to-r md:from-[#24d8c1] md:to-[#1DB9A5] px-4 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold text-[#091315] hover:brightness-105 active:scale-[0.99] transition shadow-[0_6px_24px_rgba(0,0,0,0.45)] md:shadow-[0_0_28px_rgba(29,185,165,0.35)] whitespace-nowrap"
                >
                  <Calendar className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:hidden text-[#091315]" />
                  <span>Book Consultation</span>
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 md:hidden text-[#091315]" />
                  <ArrowRight className="hidden md:inline-block h-4 w-4 text-[#091315]" />
                </a>

                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 rounded-full border border-[#F3E7D9]/25 md:border-[#F3E7D9]/35 bg-[#091315]/80 backdrop-blur-xs px-3.5 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-semibold text-[#F3E7D9] hover:text-[#1DB9A5] hover:border-[#1DB9A5] transition whitespace-nowrap"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[#F3E7D9]/60 md:border-none md:bg-[#F3E7D9] text-[#F3E7D9] md:text-[#091315]">
                    <Play className="h-2.5 w-2.5 fill-current ml-0.5" />
                  </span>
                  <span>Showreel</span>
                </a>
              </div>
            </div>

            {/* Right Column Space on Desktop */}
            <div className="hidden lg:block lg:col-span-5 min-h-[240px]" />
          </div>

          {/* Mobile Spacer so iPhone Rig & Amber Lights Have Clear Breathing Space */}
          <div className="h-44 sm:h-52 md:hidden" />
        </div>

        {/* Bottom Stats Bar */}
        <div className="relative mt-1 sm:mt-6 md:border-t md:border-[#F3E7D9]/15 pt-3 pb-0 md:pt-6 md:pb-2 px-1 sm:px-8">
          <span className="pointer-events-none hidden md:block absolute top-3 left-0 h-5 w-5 border-t-[1.5px] border-l-[1.5px] border-[#F3E7D9]/45" />
          <span className="pointer-events-none hidden md:block absolute top-3 right-0 h-5 w-5 border-t-[1.5px] border-r-[1.5px] border-[#F3E7D9]/45" />
          <span className="pointer-events-none hidden md:block absolute bottom-0 left-0 h-5 w-5 border-b-[1.5px] border-l-[1.5px] border-[#F3E7D9]/45" />
          <span className="pointer-events-none hidden md:block absolute bottom-0 right-0 h-5 w-5 border-b-[1.5px] border-r-[1.5px] border-[#F3E7D9]/45" />

          {/* Mobile 3-Column Stats */}
          <div className="grid grid-cols-3 md:hidden divide-x divide-[#F3E7D9]/25 text-center">
            {mobileStats.map((item, idx) => (
              <div
                key={idx}
                className="px-2 flex flex-col items-center justify-center"
              >
                <div className="text-[26px] font-extrabold text-[#F3E7D9] tracking-tight leading-none drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                  <AnimatedStatValue
                    target={item.target}
                    suffix={item.suffix}
                    startAnimation={statsVisible}
                    duration={1300 + idx * 180}
                  />
                </div>
                <div className="mt-1 text-xs font-medium text-[#F3E7D9]/85 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>

          {/* Desktop 3-Column Stats with Icons */}
          <div className="hidden md:grid grid-cols-3 divide-x divide-[#F3E7D9]/20 text-center">
            {desktopStats.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="px-4 lg:px-6 flex flex-col items-center justify-center"
                >
                  <Icon className="mb-2 h-6 w-6 text-[#F3E7D9]/85 stroke-[1.75]" />
                  <div className="text-3xl font-extrabold text-[#F3E7D9] tracking-tight">
                    <AnimatedStatValue
                      target={item.target}
                      suffix={item.suffix}
                      startAnimation={statsVisible}
                      duration={1400 + idx * 200}
                    />
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[#F3E7D9]/75">
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}