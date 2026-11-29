"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";

interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period: string;
  popular?: boolean;
  features: string[];
}

const PRICING_PLANS: PricingPlan[] = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Essential content for individuals & small brands.",
    price: "PKR 49,000",
    period: "/month",
    features: [
      "8 Short-Form Videos",
      "Basic Editing & Color",
      "1 Shoot / Month",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "A complete package for businesses ready to scale.",
    price: "PKR 99,000",
    period: "/month",
    popular: true,
    features: [
      "16 Videos / Month",
      "Multi-Platform Formats",
      "2 Shoots / Month",
      "Content Strategy",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "End-to-end production & marketing for serious growth.",
    price: "PKR 199,000",
    period: "/month",
    features: [
      "30+ Videos / Month",
      "Full Production (Video + Photo)",
      "Marketing Campaign Support",
      "Dedicated Creative Team",
    ],
  },
];

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openMobilePlan, setOpenMobilePlan] = useState<string | null>(
    "growth"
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
      className="relative w-full bg-[#091315] text-[#F3E7D9] py-12 sm:py-16 lg:py-20 overflow-hidden"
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

      {/* Full-Bleed Dark Studio Background Image (Mobile Zoomed, Desktop Full Fit) */}
      <img
        src="/dark-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-125 sm:scale-100 origin-center select-none"
      />

      {/* Dark Atmospheric Vignette & Top/Bottom Rim Accents */}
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
          <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#F3E7D9]/85 mb-2">
            <span className="h-[2px] w-4 bg-[#28E8D0]" />
            <span>PRICING</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-white">
            Flexible Plans for{" "}
            <span className="text-[#28E8D0]">Every Need.</span>
          </h2>
        </div>

        {/* ==================== MOBILE ACCORDION PILLS (Below md) ==================== */}
        <div className="mt-6 flex flex-col gap-3 md:hidden">
          {PRICING_PLANS.map((plan, idx) => {
            const isOpen = openMobilePlan === plan.id;
            const isPopular = Boolean(plan.popular);

            return (
              <div
                key={plan.id}
                style={{
                  animationDelay: `${idx * 80}ms`,
                  background: isPopular
                    ? "linear-gradient(145deg, rgba(12, 39, 43, 0.92) 0%, rgba(6, 18, 21, 0.96) 100%)"
                    : "linear-gradient(145deg, rgba(11, 24, 27, 0.88) 0%, rgba(6, 14, 16, 0.94) 100%)",
                  border: isPopular
                    ? "1.5px solid rgba(40, 232, 208, 0.65)"
                    : "1px solid rgba(243, 231, 217, 0.16)",
                  boxShadow: isPopular
                    ? "0 0 22px rgba(40, 232, 208, 0.16)"
                    : "0 8px 20px rgba(0, 0, 0, 0.35)",
                }}
                className={`group relative rounded-[24px] overflow-hidden transition-all duration-300 active:scale-[0.99] ${
                  isVisible ? "animate-pricing-card" : "opacity-0"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleMobilePlan(plan.id)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-lg font-extrabold text-white tracking-tight">
                      {plan.name}
                    </span>

                    {isPopular && (
                      <span className="rounded-full bg-[#28E8D0] px-3 py-0.5 text-[11px] font-extrabold text-[#061315] shadow-[0_0_14px_rgba(40,232,208,0.55)] shrink-0">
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
                  <div className="px-5 pb-5 pt-1 border-t border-white/10">
                    <p className="text-xs leading-relaxed text-[#F3E7D9]/70">
                      {plan.tagline}
                    </p>

                    <div className="mt-3 flex items-baseline gap-1.5">
                      <span className="text-2xl font-extrabold text-white tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-xs font-medium text-[#F3E7D9]/60">
                        {plan.period}
                      </span>
                    </div>

                    <ul className="mt-4 space-y-2">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2.5 text-xs text-[#F3E7D9]/90"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#28E8D0] stroke-[2.5]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold transition-all duration-200 active:scale-[0.98] ${
                        isPopular
                          ? "bg-gradient-to-r from-[#22D3EE] to-[#28E8D0] text-[#051214] shadow-[0_0_20px_rgba(40,232,208,0.45)]"
                          : "border border-white/15 bg-white/[0.05] text-white hover:border-[#28E8D0]/50"
                      }`}
                    >
                      <span>Choose Plan</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ==================== DESKTOP 3-COLUMN CARDS (md and up) ==================== */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 lg:gap-7 mt-10 lg:mt-12 items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const isPopular = Boolean(plan.popular);

            return (
              <div
                key={plan.id}
                style={{
                  animationDelay: `${idx * 90}ms`,
                  background: isPopular
                    ? "radial-gradient(circle at 50% 0%, rgba(40, 232, 208, 0.16) 0%, transparent 62%), linear-gradient(160deg, rgba(10, 32, 36, 0.92) 0%, rgba(6, 16, 18, 0.96) 100%)"
                    : "linear-gradient(160deg, rgba(11, 23, 26, 0.84) 0%, rgba(6, 13, 15, 0.92) 100%)",
                  border: isPopular
                    ? "1.5px solid rgba(40, 232, 208, 0.72)"
                    : "1px solid rgba(243, 231, 217, 0.14)",
                  boxShadow: isPopular
                    ? "0 0 32px rgba(40, 232, 208, 0.18), 0 18px 40px rgba(0, 0, 0, 0.5)"
                    : "0 14px 32px rgba(0, 0, 0, 0.4)",
                }}
                className={`group relative flex flex-col justify-between rounded-[22px] p-6 lg:p-7 overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:border-[#28E8D0]/75 hover:shadow-[0_22px_48px_rgba(40,232,208,0.2)] ${
                  isVisible ? "animate-pricing-card" : "opacity-0"
                }`}
              >
                {/* Hover Light Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#28E8D0]/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                />

                {/* Floating "Most Popular" Badge on Growth Card */}
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-[#28E8D0] px-3.5 py-0.5 text-[11px] font-extrabold text-[#061315] shadow-[0_0_16px_rgba(40,232,208,0.65)] whitespace-nowrap transition-transform duration-300 group-hover:scale-105">
                    Most Popular
                  </div>
                )}

                <div className="relative z-10">
                  <h3 className="text-xl lg:text-2xl font-extrabold text-white tracking-tight transition-colors duration-200 group-hover:text-[#28E8D0]">
                    {plan.name}
                  </h3>

                  <p className="mt-1.5 text-xs lg:text-[13px] leading-[1.45] text-[#F3E7D9]/65 min-h-[38px]">
                    {plan.tagline}
                  </p>

                  <div className="mt-5 flex items-baseline gap-1.5">
                    <span className="text-2xl lg:text-[28px] font-black text-white tracking-tight transition-transform duration-300 group-hover:scale-[1.03]">
                      {plan.price}
                    </span>
                    <span className="text-xs font-medium text-[#F3E7D9]/55">
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-2.5 text-xs lg:text-[13px] text-[#F3E7D9]/88"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#28E8D0] stroke-[2.5]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#contact"
                  className={`relative z-10 mt-7 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-xs lg:text-[13px] font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer ${
                    isPopular
                      ? "bg-gradient-to-r from-[#22D3EE] to-[#28E8D0] text-[#051214] shadow-[0_0_24px_rgba(40,232,208,0.5)] hover:brightness-105"
                      : "border border-white/15 bg-white/[0.04] text-white hover:border-[#28E8D0]/55 hover:bg-white/[0.08]"
                  }`}
                >
                  <span>Choose Plan</span>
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
