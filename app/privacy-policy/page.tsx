"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ShieldCheck, MessageCircle } from "lucide-react";

const WHATSAPP_DISPLAY = "+92 323 9869805";
const WHATSAPP_NUMBER = "923239869805";
const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Studio Founders, I have a question regarding your Privacy Policy."
)}`;

const PRIVACY_SECTIONS = [
  {
    id: "information-we-collect",
    num: "01",
    title: "Information We Collect",
    summary:
      "We only collect details needed to plan shoots, deliver content, and communicate smoothly.",
    points: [
      "Contact & inquiry details you share directly (such as your name, brand name, email, and WhatsApp number) when booking a call or shoot.",
      "Project & creative briefs, script notes, shoot schedules, brand guidelines, and raw or edited media assets provided for production.",
      "Basic technical and usage diagnostics (such as browser type, device viewport, and page performance metrics) to keep our site fast and reliable.",
    ],
  },
  {
    id: "how-we-use-data",
    num: "02",
    title: "How We Use Your Information",
    summary:
      "Every piece of information goes toward producing high-retention content and supporting your brand.",
    points: [
      "Scoping creative concepts, scripting, scheduling iPhone-first shoots, editing vertical/horizontal assets, and delivering final files.",
      "Responding to inquiries, sharing revisions, coordinating feedback, and providing ongoing monthly retainer support.",
      "Improving website speed, mobile responsiveness, and user experience without selling personal data to third parties.",
    ],
  },
  {
    id: "media-assets-privacy",
    num: "03",
    title: "Footage, Client Assets & Confidentiality",
    summary:
      "Your raw footage, founder clips, and unpublished brand campaigns are treated with studio-grade care.",
    points: [
      "Client raw footage, unreleased campaigns, and proprietary brand materials remain confidential and are accessed only by assigned production team members.",
      "We do not publish or showcase client reels or behind-the-scenes clips publicly unless agreed upon or permitted under project terms.",
      "Upon request after project completion, we can confirm asset delivery status and handle archival or removal preferences.",
    ],
  },
  {
    id: "cookies-storage",
    num: "04",
    title: "Cookies, Local Storage & Third-Party Links",
    summary:
      "Lightweight browser tools help keep interactions smooth while external platforms follow their own policies.",
    points: [
      "Essential browser storage or session state may be used for smooth UI interactions and navigation.",
      "Our website may include links to external platforms such as WhatsApp, YouTube, Instagram, LinkedIn, TikTok, or Facebook, each governed by its own privacy policy.",
    ],
  },
  {
    id: "your-rights-contact",
    num: "05",
    title: "Your Rights & Contact",
    summary:
      "Reach out anytime to review, update, or request deletion of your contact information.",
    points: [
      "You may request access to, correction of, or deletion of contact details you submitted to Studio Founders.",
      "For privacy questions or data requests, reach us directly via WhatsApp or check our Terms and Conditions.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = pageRef.current;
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
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <main
      ref={pageRef}
      id="privacy-policy"
      className="relative min-h-screen w-full bg-[#091315] text-[#F3E7D9] py-12 sm:py-16 lg:py-20 overflow-hidden"
    >
      <style jsx>{`
        @keyframes legalReveal {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.99);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        .animate-legal-reveal {
          animation: legalReveal 580ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Full-Bleed Dark Studio Background Image */}
      <img
        src="/dark-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 h-full w-full object-cover object-center scale-125 sm:scale-100 origin-center select-none"
      />

      {/* Dark Atmospheric Vignette */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            "radial-gradient(circle at 82% 16%, rgba(40, 232, 208, 0.14) 0%, transparent 48%), radial-gradient(circle at 16% 85%, rgba(245, 158, 11, 0.09) 0%, transparent 45%), linear-gradient(180deg, rgba(6, 15, 17, 0.62) 0%, rgba(9, 19, 21, 0.84) 100%)",
        }}
      />

      {/* Top Accent Rim */}
      <div className="pointer-events-none fixed top-0 left-[6%] right-[6%] z-20 h-[1.5px] bg-gradient-to-r from-transparent via-[#28E8D0]/65 to-transparent" />

      <div
        className={`relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 ${
          isVisible ? "animate-legal-reveal" : "opacity-0"
        }`}
      >
        {/* Top Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#F3E7D9]/20 bg-[#071113]/85 px-4 py-2 text-xs font-bold text-[#F3E7D9] hover:scale-[1.03] hover:border-[#28E8D0] hover:text-[#28E8D0] transition-all duration-200"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/terms-and-conditions"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#28E8D0]/30 bg-[#1DB9A5]/10 px-4 py-2 text-xs font-bold text-[#28E8D0] hover:scale-[1.03] hover:bg-[#1DB9A5]/20 transition-all duration-200"
          >
            <span>Terms &amp; Conditions</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Hero Header Card */}
        <div
          className="group relative mt-6 rounded-[24px] p-6 sm:p-8 lg:p-10 overflow-hidden transition-all duration-300 hover:scale-[1.01]"
          style={{
            background:
              "radial-gradient(circle at 90% 15%, rgba(40, 232, 208, 0.14) 0%, transparent 45%), linear-gradient(155deg, rgba(10, 28, 32, 0.92) 0%, rgba(6, 15, 17, 0.96) 100%)",
            border: "1px solid rgba(40, 232, 208, 0.28)",
            boxShadow: "0 18px 42px rgba(0, 0, 0, 0.45)",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#28E8D0]/10 to-transparent transition-transform duration-700 group-hover:translate-x-full"
          />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-extrabold tracking-[0.22em] uppercase text-[#28E8D0] mb-2.5">
              <span className="h-[2px] w-4 bg-[#28E8D0]" />
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>LEGAL &amp; DATA PROTECTION</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-extrabold tracking-tight leading-[1.08] text-white">
              Privacy <span className="text-[#28E8D0]">Policy.</span>
            </h1>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#F3E7D9]/75 max-w-2xl">
              Studio Founders respects your privacy across our website, discovery
              calls, and iPhone-first creative production workflows—spanning
              storytelling, shooting, and editing.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1 text-[11px] font-semibold text-[#F3E7D9]/65">
              <span>Brand: Studio Founders</span>
              <span className="text-white/25">•</span>
              <span>Effective: November 2026</span>
            </div>
          </div>
        </div>

        {/* Policy Clauses */}
        <div className="mt-6 space-y-4 sm:space-y-5">
          {PRIVACY_SECTIONS.map((sec, idx) => (
            <section
              key={sec.id}
              style={{
                animationDelay: `${idx * 70}ms`,
                background:
                  "linear-gradient(155deg, rgba(11, 24, 27, 0.88) 0%, rgba(6, 14, 16, 0.95) 100%)",
                border: "1px solid rgba(243, 231, 217, 0.14)",
              }}
              className="group relative rounded-[22px] p-5 sm:p-7 overflow-hidden transition-all duration-300 hover:scale-[1.015] hover:border-[#28E8D0]/55 hover:shadow-[0_14px_34px_rgba(40,232,208,0.14)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent transition-transform duration-700 group-hover:translate-x-full"
              />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <span className="text-[11px] font-extrabold tracking-[0.2em] uppercase text-[#28E8D0]">
                    SECTION {sec.num}
                  </span>
                  <h2 className="mt-1 text-lg sm:text-2xl font-extrabold text-white tracking-tight group-hover:text-[#28E8D0] transition-colors">
                    {sec.title}
                  </h2>
                </div>
                <span className="text-2xl sm:text-3xl font-black text-white/15 select-none">
                  {sec.num}
                </span>
              </div>

              <p className="relative z-10 mt-2 text-xs sm:text-sm text-[#F3E7D9]/75">
                {sec.summary}
              </p>

              <ul className="relative z-10 mt-4 space-y-2.5 text-xs sm:text-[13.5px] leading-relaxed text-[#F3E7D9]/88">
                {sec.points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#28E8D0]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        {/* Bottom Direct Contact Card */}
        <div
          className="mt-7 rounded-[22px] p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          style={{
            background:
              "radial-gradient(circle at 90% 20%, rgba(245, 158, 11, 0.16) 0%, transparent 45%), linear-gradient(135deg, rgba(10, 28, 32, 0.92) 0%, rgba(6, 16, 19, 0.96) 100%)",
            border: "1px solid rgba(40, 232, 208, 0.28)",
          }}
        >
          <div>
            <h3 className="text-base sm:text-lg font-extrabold text-white">
              Questions About Privacy or Your Assets?
            </h3>
            <p className="mt-1 text-xs sm:text-[13px] text-[#F3E7D9]/75">
              Message us directly on WhatsApp ({WHATSAPP_DISPLAY}) for quick
              assistance.
            </p>
          </div>

          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#22D3EE] via-[#28E8D0] to-[#2DD4BF] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#051214] shadow-[0_0_22px_rgba(40,232,208,0.45)] hover:scale-[1.04] transition-all duration-200 shrink-0"
          >
            <MessageCircle className="h-4 w-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </main>
  );
}