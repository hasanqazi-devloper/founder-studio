"use client";

import React, { useEffect, useRef, useState } from "react";

type SocialPlatform = "youtube" | "instagram" | "linkedin" | "tiktok" | "facebook";

const QUICK_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
];

const SUPPORT_LINKS = [
  { label: "Pricing", href: "#pricing" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#consultation" },
];

const SOCIAL_LINKS: { name: string; href: string; platform: SocialPlatform }[] = [
  { name: "YouTube", href: "#youtube", platform: "youtube" },
  { name: "Instagram", href: "#instagram", platform: "instagram" },
  // { name: "LinkedIn", href: "#linkedin", platform: "linkedin" },
  // { name: "TikTok", href: "#tiktok", platform: "tiktok" },
  { name: "Facebook", href: "#facebook", platform: "facebook" },
];

function SocialBrandIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
        </svg>
      );
    case "instagram":
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3.5 w-3.5"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      );
    // case "linkedin":
    //   return (
    //     <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
    //       <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.99 1.99 0 1 0 5.27 7.48 1.99 1.99 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    //     </svg>
    //   );
    // case "tiktok":
    //   return (
    //     <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
    //       <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
    //     </svg>
    //   );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
          <path d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v7h3v-7h2.2l.8-3H13V9.5c0-.28.22-.5.5-.5Z" />
        </svg>
      );
  }
}

export default function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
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
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer
      ref={footerRef}
      id="footer"
      className="relative w-full bg-[#050C0E] text-[#F3E7D9] pt-11 pb-6 sm:pt-14 sm:pb-8 overflow-hidden"
    >
      <style jsx>{`
        @keyframes footerReveal {
          0% {
            opacity: 0;
            transform: translateY(16px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-footer-grid {
          animation: footerReveal 580ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      {/* Full-Bleed Dark Studio Background Image (Mobile Zoomed, Desktop Full Fit) */}
      <img
        src="/dark-bg.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center scale-125 sm:scale-100 origin-center opacity-50 select-none"
      />

      {/* Deep Dark Studio Vignette & Subtle Teal/Amber Edge Accents */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 82% 18%, rgba(40, 232, 208, 0.1) 0%, transparent 45%), radial-gradient(circle at 12% 88%, rgba(245, 158, 11, 0.06) 0%, transparent 42%), linear-gradient(180deg, rgba(5, 12, 14, 0.72) 0%, rgba(4, 9, 11, 0.92) 100%)",
        }}
      />

      {/* Subtle Top Border Line */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-[1px] bg-white/10" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Main 4-Column Footer Grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.9fr_0.9fr_1.15fr] gap-8 lg:gap-6 pb-8 sm:pb-10 ${
            isVisible ? "animate-footer-grid" : "opacity-0"
          }`}
        >
          {/* Column 1: Brand Mark + Studio Description */}
          <div className="group lg:pr-6 lg:border-r lg:border-white/10 transition-transform duration-300 hover:scale-[1.02]">
            <a
              href="#home"
              className="inline-flex items-center select-none"
            >
              <img
                src="/logo.png"
                alt="Founders Studio"
                className="h-11 sm:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105 group-hover:opacity-95"
              />
            </a>

            <p className="mt-3 text-xs sm:text-[13px] leading-[1.55] text-[#F3E7D9]/75 max-w-[260px]">
              Founder-led Mobile Content Creation Studio — Build. Create. Scale.
              We help founders tell their stories through founder-led content.
              You deserve to be found.
            </p>

            <p className="mt-2 text-[11px] font-bold tracking-wider uppercase text-[#28E8D0]">
              BAS AB SOCHNA BAND KARO.
            </p>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <a
                href="#consultation"
                className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#22D3EE] to-[#28E8D0] px-3 py-1.5 text-[11px] font-bold text-[#051214] hover:brightness-105 transition"
              >
                BOOK YOUR SHOOT
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[11px] font-bold text-white hover:border-[#28E8D0]/60 hover:text-[#28E8D0] transition"
              >
                BUILD YOUR OWN STUDIO
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:px-5 lg:border-r lg:border-white/10 transition-transform duration-300 hover:scale-[1.02]">
            <h3 className="text-xs sm:text-sm font-extrabold text-white tracking-tight">
              Quick Links
            </h3>
            <ul className="mt-3 space-y-2 text-xs sm:text-[13px] text-[#F3E7D9]/65">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-block hover:text-[#28E8D0] hover:translate-x-1 transition-all duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="lg:px-5 lg:border-r lg:border-white/10 transition-transform duration-300 hover:scale-[1.02]">
            <h3 className="text-xs sm:text-sm font-extrabold text-white tracking-tight">
              Support
            </h3>
            <ul className="mt-3 space-y-2 text-xs sm:text-[13px] text-[#F3E7D9]/65">
              {SUPPORT_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-block hover:text-[#28E8D0] hover:translate-x-1 transition-all duration-200"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect With Us */}
          <div className="lg:pl-5 transition-transform duration-300 hover:scale-[1.02]">
            <h3 className="text-xs sm:text-sm font-extrabold text-white tracking-tight">
              Connect With Us
            </h3>
            <div className="mt-3.5 flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-white/85 hover:scale-110 hover:border-[#28E8D0]/65 hover:text-[#28E8D0] hover:bg-white/[0.08] hover:shadow-[0_0_14px_rgba(40,232,208,0.25)] transition-all duration-200"
                >
                  <SocialBrandIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Horizontal Divider */}
        <div className="h-[1px] w-full bg-white/10" />

        {/* Copyright & Legal Links Row */}
        <div className="pt-4 sm:pt-5 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[11px] sm:text-xs text-[#F3E7D9]/55">
          <p>© 2026 Founders Studio. All Rights Reserved.</p>

          <div className="flex items-center gap-3">
            <a
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <span className="text-white/25">|</span>
            <a
              href="/terms"
              className="hover:text-white transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}