"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Calendar, MessageCircle } from "lucide-react";

const WHATSAPP_DISPLAY = "+92 323 9869805";
const WHATSAPP_NUMBER = "923239869805";
const SHOOT_WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Founder Studio, I would like to book my shoot."
)}`;
const STUDIO_WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Founder Studio, I would like to build my own content studio with KREATIV."
)}`;

export default function ConsultationCta() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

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
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="consultation"
      className="relative w-full bg-[#091315] text-[#F3E7D9] py-6 sm:py-10 lg:py-12 overflow-hidden"
    >
      {/* CTA Reveal & Sheen Keyframes */}
      <style jsx>{`
        @keyframes ctaBannerReveal {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-cta-banner {
          animation: ctaBannerReveal 600ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Full-Bleed Dark Studio Background Image (Mobile Zoomed, Desktop Full Fit) */}
      <img
        src="/dark-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-125 sm:scale-100 origin-center select-none"
      />

      {/* Dark Atmospheric Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 85% 30%, rgba(245, 158, 11, 0.08) 0%, transparent 45%), radial-gradient(circle at 18% 75%, rgba(40, 232, 208, 0.1) 0%, transparent 45%), linear-gradient(180deg, rgba(6, 15, 17, 0.58) 0%, rgba(7, 17, 19, 0.78) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main Rounded Consultation Banner */}
        <div
          className={`group relative overflow-hidden rounded-[22px] sm:rounded-[26px] px-5 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-9 transition-all duration-300 md:hover:scale-[1.015] hover:shadow-[0_0_38px_rgba(40,232,208,0.22),0_22px_48px_rgba(0,0,0,0.58)] ${
            isVisible ? "animate-cta-banner" : "opacity-0"
          }`}
          style={{
            background:
              "radial-gradient(circle at 92% 15%, rgba(245, 158, 11, 0.22) 0%, transparent 42%), radial-gradient(circle at 12% 85%, rgba(40, 232, 208, 0.14) 0%, transparent 48%), linear-gradient(135deg, rgba(10, 28, 32, 0.92) 0%, rgba(6, 16, 19, 0.96) 65%, rgba(14, 15, 16, 0.96) 100%)",
            border: "1px solid rgba(40, 232, 208, 0.28)",
            boxShadow:
              "0 0 28px rgba(40, 232, 208, 0.12), 0 18px 40px rgba(0, 0, 0, 0.5)",
          }}
        >
          {/* Hover Sheen Sweep */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 -translate-x-full bg-gradient-to-r from-transparent via-[#28E8D0]/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />

          {/* Top & Bottom Subtle Rim Glows */}
          <div
            className="pointer-events-none absolute top-0 left-[12%] right-[12%] h-[1.5px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(40, 232, 208, 0.75) 50%, transparent 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute bottom-0 left-[22%] right-[22%] h-[1.5px]"
            style={{
              background:
                "linear-gradient(90deg, transparent 0%, rgba(40, 232, 208, 0.55) 50%, transparent 100%)",
            }}
          />

          {/* Top-Right Amber Studio Window Light Accent (Matching Reference Image) */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute -top-2 right-4 lg:right-8 h-24 w-28 lg:h-28 lg:w-32 opacity-80 transition-transform duration-500 group-hover:scale-105"
            style={{
              transform: "rotate(-16deg) skewX(10deg)",
              background:
                "linear-gradient(135deg, rgba(251, 191, 36, 0.95) 0%, rgba(245, 158, 11, 0.72) 60%, rgba(217, 119, 6, 0.4) 100%)",
              backgroundImage: `
                linear-gradient(to right, rgba(6, 16, 19, 0.55) 3px, transparent 3px),
                linear-gradient(to bottom, rgba(6, 16, 19, 0.55) 3px, transparent 3px),
                linear-gradient(135deg, rgba(253, 224, 71, 0.92) 0%, rgba(245, 158, 11, 0.78) 65%, rgba(180, 83, 9, 0.45) 100%)
              `,
              backgroundSize: "18px 18px, 18px 18px, 100% 100%",
              boxShadow: "0 0 36px rgba(245, 158, 11, 0.45)",
              borderRadius: "6px",
            }}
          />

          {/* Banner Content Layout */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            {/* Left Side: Cyan Calendar Icon + Vertical Divider + Text */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
              {/* Glowing Cyan Calendar Badge */}
              <div
                className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-2xl border border-[#28E8D0]/35 bg-[#07191C]/90 text-[#28E8D0] transition-transform duration-300 group-hover:scale-105"
                style={{
                  boxShadow:
                    "0 0 18px rgba(40, 232, 208, 0.25), inset 0 0 12px rgba(40, 232, 208, 0.12)",
                }}
              >
                <Calendar
                  className="h-7 w-7 sm:h-8 sm:w-8 stroke-[1.8]"
                  style={{
                    filter: "drop-shadow(0 0 8px rgba(40, 232, 208, 0.7))",
                  }}
                />
              </div>

              {/* Vertical Divider (Desktop/Tablet) */}
              <span
                aria-hidden="true"
                className="hidden sm:block h-20 w-[1px] bg-white/15 shrink-0"
              />

              {/* Heading + Subtext + WhatsApp */}
              <div className="max-w-2xl">
                <h2 className="text-xl sm:text-2xl lg:text-[28px] font-extrabold tracking-tight leading-[1.18] text-white">
                  Your brand has a story worth sharing.{" "}
                  <span className="text-[#28E8D0]">You deserve to be found.</span>
                </h2>

                <p className="mt-2 text-xs sm:text-[13.5px] leading-[1.55] text-[#F3E7D9]/80">
                  Whether you want to create professional videos, shoot at our
                  studio or build a content studio of your own, we&apos;re ready
                  to help.
                </p>

                <p className="mt-1.5 text-xs font-bold tracking-wide text-[#28E8D0]">
                  BAS AB SOCHNA BAND KARO. SHOOT BOOK KARO! LET&apos;S MAKE
                  YOUR NEXT VIDEO HAPPEN.
                </p>

                <a
                  href={SHOOT_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#28E8D0]/30 bg-[#07191C]/80 px-3.5 py-1.5 text-xs font-semibold text-[#28E8D0] hover:border-[#28E8D0] hover:bg-[#1DB9A5]/15 hover:scale-[1.03] transition"
                >
                  <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </div>

            {/* Right Side: Direct WhatsApp CTA Buttons */}
            <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
              <a
                href={SHOOT_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#22D3EE] via-[#28E8D0] to-[#2DD4BF] px-6 py-3 sm:px-7 sm:py-3.5 text-xs sm:text-sm font-extrabold text-[#051214] shadow-[0_0_26px_rgba(40,232,208,0.55)] hover:scale-[1.04] hover:brightness-105 active:scale-[0.99] transition cursor-pointer"
              >
                <span>BOOK YOUR SHOOT</span>
                <ArrowRight className="h-4 w-4 stroke-[2.4]" />
              </a>

              <a
                href="/creativeStudio"
                onClick={() => {
                  if (typeof window !== "undefined") {
                    window.open(STUDIO_WHATSAPP_HREF, "_blank", "noopener,noreferrer");
                  }
                }}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#28E8D0]/45 bg-[#07191C]/85 px-6 py-2.5 sm:px-7 sm:py-3 text-xs font-extrabold text-white hover:border-[#28E8D0] hover:bg-[#1DB9A5]/15 hover:scale-[1.03] active:scale-[0.99] transition cursor-pointer"
              >
                <span>BUILD YOUR OWN STUDIO</span>
                <ArrowRight className="h-3.5 w-3.5 stroke-[2.2]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}