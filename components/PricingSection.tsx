"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";

const WHATSAPP_NUMBER = "923239869805";

function getWhatsAppStudioHref(planName: string, actionLabel: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Founders Studio, I want to ${actionLabel.toLowerCase()} — ${planName} (12 videos/month).`
  )}`;
}

interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  originalPrice: string;
  discountBadge: string;
  price: string;
  period: string;
  ctaLabel: string;
  popular?: boolean;
  features: string[];
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: "shoot-at-our-studio",
    name: "SHOOT AT OUR STUDIO",
    tagline: "Shoot at our fully-equipped studio • 12 videos/month",
    originalPrice: "PKR 60,000",
    discountBadge: "20% OFF",
    price: "47,999 PKR.",
    period: "12 VIDEOS / MONTH",
    ctaLabel: "BOOK YOUR SHOOT",
    features: [
      "12 videos/month delivered ready to post",
      "Shoot at our fully-equipped studio",
      "Gather your stories with you in weekly 1:1s and write scripts",
      "Lights, camera, action... and Ta-Da! We shoot & edit your content",
    ],
  },
  {
    id: "office-with-our-equipment",
    name: "AT YOUR OFFICE (WITH OUR EQUIPMENT)",
    tagline: "We shoot at your office with our complete setup • 12 videos/month",
    originalPrice: "PKR 50,000",
    discountBadge: "20% OFF",
    price: "39,999 PKR.",
    period: "12 VIDEOS / MONTH",
    ctaLabel: "BOOK YOUR SHOOT",
    popular: true,
    features: [
      "12 videos/month delivered ready to post",
      "We shoot at your office with our complete setup",
      "Gather your stories with you in weekly 1:1s and write scripts",
      "Lights, camera, action... and Ta-Da! We shoot & edit your content",
    ],
  },
  {
    id: "office-with-your-equipment",
    name: "AT YOUR OFFICE (WITH YOUR EQUIPMENT)",
    tagline: "We shoot at your office using your equipment • 12 videos/month",
    originalPrice: "PKR 40,000",
    discountBadge: "20% OFF",
    price: "31,999 PKR.",
    period: "12 VIDEOS / MONTH",
    ctaLabel: "BOOK YOUR SHOOT",
    features: [
      "12 videos/month delivered ready to post",
      "We shoot at your office using your equipment",
      "Gather your stories with you in weekly 1:1s and write scripts",
      "Lights, camera, action... and Ta-Da! We shoot & edit your content",
    ],
  },
];

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openMobilePlan, setOpenMobilePlan] = useState<string | null>(
    "office-with-our-equipment"
  );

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

  const toggleMobilePlan = (id: string) => {
    setOpenMobilePlan((prev) => (prev === id ? null : id));
  };

  return (
    <section
      ref={sectionRef}
      id="pricing"
      className="relative w-full bg-[#091315] text-[#F3E7D9] py-12 sm:py-16 lg:py-20 overflow-x-clip"
    >
      <style jsx>{`
        @keyframes pricingCardReveal {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.985);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-pricing-card {
          animation: pricingCardReveal 580ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Full-Bleed Dark Studio Background Image */}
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
            "radial-gradient(circle at 82% 18%, rgba(40, 232, 208, 0.14) 0%, transparent 45%), radial-gradient(circle at 15% 88%, rgba(245, 158, 11, 0.09) 0%, transparent 45%), linear-gradient(180deg, rgba(6, 15, 17, 0.52) 0%, rgba(8, 18, 20, 0.68) 55%, rgba(5, 13, 15, 0.82) 100%)",
        }}
      />

      {/* Top Subtle Cyan/Teal Rim Line */}
      <div className="pointer-events-none absolute top-0 left-[6%] right-[6%] h-[1.5px] bg-gradient-to-r from-transparent via-[#28E8D0]/65 to-transparent" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow + Section Heading */}
        <div>
          <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#F3E7D9]/85 mb-2">
            <span className="h-[2px] w-4 bg-[#28E8D0]" />
            <span>VIDEO CONTENT CREATION SERVICE PACKAGE • 12 VIDEOS/MONTH</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight leading-[1.12] text-white">
            12 Videos/Month Packages.{" "}
            <span className="text-[#28E8D0]">BAS AB SOCHNA BAND KARO.</span>
          </h2>

          <p className="mt-2.5 max-w-2xl text-xs sm:text-sm text-[#F3E7D9]/80 leading-relaxed">
            You deserve to be found. Choose between shooting at our fully-equipped
            studio or having us shoot at your office with our complete setup or
            your equipment.
          </p>
        </div>

        {/* ==================== MOBILE ACCORDION PILLS (Below md) ==================== */}
        <div className="mt-6 flex flex-col gap-3.5 md:hidden">
          {PRICING_PLANS.map((plan, idx) => {
            const isOpen = openMobilePlan === plan.id;
            const isPopular = Boolean(plan.popular);
            const whatsappHref = getWhatsAppStudioHref(
              plan.name,
              plan.ctaLabel
            );

            return (
              <div
                key={plan.id}
                style={{
                  animationDelay: `${idx * 80}ms`,
                  background: isPopular
                    ? "linear-gradient(145deg, rgba(12, 39, 43, 0.94) 0%, rgba(6, 18, 21, 0.98) 100%)"
                    : "linear-gradient(145deg, rgba(11, 24, 27, 0.9) 0%, rgba(6, 14, 16, 0.96) 100%)",
                  border: isPopular
                    ? "1.5px solid rgba(40, 232, 208, 0.7)"
                    : "1px solid rgba(243, 231, 217, 0.18)",
                  boxShadow: isPopular
                    ? "0 0 22px rgba(40, 232, 208, 0.18)"
                    : "0 8px 20px rgba(0, 0, 0, 0.35)",
                }}
                className={`group relative rounded-[24px] transition-all duration-300 active:scale-[0.99] ${
                  isVisible ? "animate-pricing-card" : "opacity-0"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleMobilePlan(plan.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-base font-bold text-white tracking-tight truncate">
                      {plan.name}
                    </span>

                    {isPopular && (
                      <span className="rounded-full bg-[#28E8D0] px-3 py-0.5 text-[11px] font-bold text-[#061315] shadow-[0_0_14px_rgba(40,232,208,0.55)] shrink-0">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-white/85 transition-transform duration-300 ${
                      isOpen ? "rotate-180 text-[#28E8D0]" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-3 border-t border-white/10">
                    <p className="text-xs leading-[1.55] text-[#F3E7D9]/80">
                      {plan.tagline}
                    </p>

                    <div className="mt-3.5 rounded-xl bg-white/[0.04] border border-white/10 p-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-medium line-through text-[#F3E7D9]/70">
                          {plan.originalPrice}
                        </span>
                        <span className="rounded-full bg-amber-400/20 border border-amber-300/40 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                          {plan.discountBadge}
                        </span>
                      </div>

                      <div className="mt-1 flex flex-wrap items-baseline gap-2">
                        <span className="text-xl font-bold text-white tracking-tight">
                          {plan.price}
                        </span>
                        <span className="text-[11px] font-bold tracking-wider uppercase text-[#28E8D0]">
                          {plan.period}
                        </span>
                      </div>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs leading-[1.45] text-[#F3E7D9]/90"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#28E8D0] stroke-[2.5]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all duration-200 active:scale-[0.98] ${
                        isPopular
                          ? "bg-gradient-to-r from-[#22D3EE] to-[#28E8D0] text-[#051214] shadow-[0_0_20px_rgba(40,232,208,0.45)]"
                          : "border border-white/15 bg-white/[0.05] text-white hover:border-[#28E8D0]/50"
                      }`}
                    >
                      <span>{plan.ctaLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ==================== DESKTOP 3-COLUMN CARDS (md and up) ==================== */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 lg:gap-6 mt-11 items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const isPopular = Boolean(plan.popular);
            const whatsappHref = getWhatsAppStudioHref(
              plan.name,
              plan.ctaLabel
            );

            return (
              <div
                key={plan.id}
                style={{
                  animationDelay: `${idx * 90}ms`,
                  background: isPopular
                    ? "radial-gradient(circle at 50% 0%, rgba(40, 232, 208, 0.16) 0%, transparent 62%), linear-gradient(160deg, rgba(10, 32, 36, 0.94) 0%, rgba(6, 16, 18, 0.98) 100%)"
                    : "linear-gradient(160deg, rgba(11, 23, 26, 0.88) 0%, rgba(6, 13, 15, 0.94) 100%)",
                  border: isPopular
                    ? "1.5px solid rgba(40, 232, 208, 0.75)"
                    : "1px solid rgba(243, 231, 217, 0.16)",
                  boxShadow: isPopular
                    ? "0 0 32px rgba(40, 232, 208, 0.2), 0 18px 40px rgba(0, 0, 0, 0.5)"
                    : "0 14px 32px rgba(0, 0, 0, 0.4)",
                }}
                className={`group relative flex flex-col justify-between rounded-[22px] p-5 lg:p-6 transition-all duration-300 hover:scale-[1.02] hover:border-[#28E8D0]/75 hover:shadow-[0_22px_48px_rgba(40,232,208,0.2)] ${
                  isVisible ? "animate-pricing-card" : "opacity-0"
                }`}
              >
                {/* Floating "Most Popular" Badge on Popular Card */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 rounded-full bg-[#28E8D0] px-4 py-1 text-[11px] font-bold tracking-wide text-[#061315] shadow-[0_0_18px_rgba(40,232,208,0.7)] whitespace-nowrap">
                    Most Popular
                  </div>
                )}

                <div className="relative z-10">
                  <h3 className="text-lg lg:text-xl font-bold text-white tracking-tight leading-snug transition-colors duration-200 group-hover:text-[#28E8D0]">
                    {plan.name}
                  </h3>

                  <p className="mt-2 text-xs leading-[1.52] text-[#F3E7D9]/75 min-h-[48px]">
                    {plan.tagline}
                  </p>

                  {/* Clear Discounted + Total Payable Price Block */}
                  <div className="mt-4 pt-3.5 border-t border-white/12">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-medium line-through text-[#F3E7D9]/70">
                        {plan.originalPrice}
                      </span>
                      <span className="rounded-full bg-amber-400/20 border border-amber-300/40 px-2 py-0.5 text-[10px] font-bold text-amber-300">
                        {plan.discountBadge}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="text-2xl lg:text-[26px] font-bold text-white tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-[11px] font-bold tracking-wider uppercase text-[#28E8D0]">
                        {plan.period}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs leading-[1.45] text-[#F3E7D9]/90"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#28E8D0] stroke-[2.5]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative z-10 mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-xs lg:text-[13px] font-bold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${
                    isPopular
                      ? "bg-gradient-to-r from-[#22D3EE] to-[#28E8D0] text-[#051214] shadow-[0_0_24px_rgba(40,232,208,0.5)] hover:brightness-105"
                      : "border border-white/15 bg-white/[0.04] text-white hover:border-[#28E8D0]/55 hover:bg-white/[0.08]"
                  }`}
                >
                  <span>{plan.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
