"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronDown } from "lucide-react";

const WHATSAPP_NUMBER = "923239869805";

function getWhatsAppStudioHref(planName: string, planPrice: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi Founder Studio, I would like to build my studio with ${planName} (${planPrice}).`
  )}`;
}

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
    id: "standard",
    name: "STANDARD PACKAGE",
    tagline:
      "Your First Step Towards Better Content. Everything you need to get your own content studio up and running. (Was PKR 75,000)",
    price: "PKR 60,000",
    period: "FLAT 20% OFF",
    features: [
      "1 x Key Light",
      "1 x Fill Light",
      "1 x Ambient Light",
      "1 x Rim Light",
      "4 x Light Stands",
      "1 x Three-in-One Tripod Stand",
    ],
  },
  {
    id: "premium",
    name: "PREMIUM PACKAGE",
    tagline:
      "More Setup. More Creative Freedom. An upgraded studio setup for creators who want more flexibility and control over their content. (Was PKR 120,000)",
    price: "PKR 96,000",
    period: "FLAT 20% OFF",
    popular: true,
    features: [
      "1 x Key Light",
      "1 x Fill Light",
      "1 x Ambient Light",
      "1 x Rim Light",
      "1 x Torch Light",
      "5 x Light Stands / Accessories",
      "1 x Three-in-One Tripod Stand",
    ],
  },
  {
    id: "bonuses",
    name: "PKR 30,000 FREE BONUSES",
    tagline:
      "AND WE'RE ADDING MORE VALUE! SETUP HUM KARENGE. AUR CONTENT AAP BANAYENGE!",
    price: "PKR 30,000",
    period: "WORTH OF FREE BONUSES",
    features: [
      "01-FREE STUDIO SETUP — We'll set up your content studio in your own space. (Worth PKR 15,000)",
      "02-FREE STUDIO CONSULTATION — Get professional guidance on studio setup, lighting, and positioning. (Worth PKR 15,000)",
      "Your ideas deserve more than just a camera roll. Give them a space to come to life.",
      "APNA STUDIO. APNI STORY. APNA BRAND.",
    ],
  },
];

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openMobilePlan, setOpenMobilePlan] = useState<string | null>(
    "premium"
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
            <span>KREATIV BY FOUNDERSTUDIO — CHOOSE YOUR SETUP</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.12] text-white">
            Apna Studio Hoga, Toh Content Banana{" "}
            <span className="text-[#28E8D0]">Aur Bhi Aasaan Hoga!</span>
          </h2>

          <p className="mt-2.5 max-w-2xl text-xs sm:text-sm text-[#F3E7D9]/75 leading-relaxed">
            KREATIV helps you build a professional content studio at your own
            space. Get the equipment, the setup, and the guidance you need to
            start creating content consistently.
          </p>
        </div>

        {/* ==================== MOBILE ACCORDION PILLS (Below md) ==================== */}
        <div className="mt-6 flex flex-col gap-3.5 md:hidden">
          {PRICING_PLANS.map((plan, idx) => {
            const isOpen = openMobilePlan === plan.id;
            const isPopular = Boolean(plan.popular);
            const whatsappHref = getWhatsAppStudioHref(plan.name, plan.price);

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
                  className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-base font-extrabold text-white tracking-tight truncate">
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
                  <div className="px-5 pb-5 pt-3 border-t border-white/10">
                    <p className="text-xs leading-[1.55] text-[#F3E7D9]/75">
                      {plan.tagline}
                    </p>

                    <div className="mt-3.5 flex flex-wrap items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-white tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-xs font-semibold text-[#28E8D0]">
                        {plan.period}
                      </span>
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
                      <span>BUILD MY STUDIO</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* ==================== DESKTOP 3-COLUMN CARDS (md and up) ==================== */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 lg:gap-6 mt-10 lg:mt-11 items-stretch">
          {PRICING_PLANS.map((plan, idx) => {
            const isPopular = Boolean(plan.popular);
            const whatsappHref = getWhatsAppStudioHref(plan.name, plan.price);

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
                className={`group relative flex flex-col justify-between rounded-[22px] p-5 lg:p-6 overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:border-[#28E8D0]/75 hover:shadow-[0_22px_48px_rgba(40,232,208,0.2)] ${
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
                  <h3 className="text-lg lg:text-xl font-extrabold text-white tracking-tight leading-snug transition-colors duration-200 group-hover:text-[#28E8D0]">
                    {plan.name}
                  </h3>

                  <p className="mt-2 text-xs leading-[1.52] text-[#F3E7D9]/70 min-h-[60px]">
                    {plan.tagline}
                  </p>

                  <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-2xl lg:text-[26px] font-black text-white tracking-tight transition-transform duration-300 group-hover:scale-[1.03]">
                      {plan.price}
                    </span>
                    <span className="text-[11px] font-bold tracking-wider uppercase text-[#28E8D0]">
                      {plan.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs leading-[1.45] text-[#F3E7D9]/88"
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
                  className={`relative z-10 mt-6 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 px-4 text-xs lg:text-[13px] font-bold transition-all duration-200 hover:scale-[1.03] active:scale-[0.98] cursor-pointer ${
                    isPopular
                      ? "bg-gradient-to-r from-[#22D3EE] to-[#28E8D0] text-[#051214] shadow-[0_0_24px_rgba(40,232,208,0.5)] hover:brightness-105"
                      : "border border-white/15 bg-white/[0.04] text-white hover:border-[#28E8D0]/55 hover:bg-white/[0.08]"
                  }`}
                >
                  <span>BUILD MY STUDIO</span>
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