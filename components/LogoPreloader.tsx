"use client";

import React, { useEffect, useState } from "react";

export default function LogoPreloader() {
  const [visible, setVisible] = useState(true);
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFadingOut(true);
    }, 1250);

    const hideTimer = setTimeout(() => {
      setVisible(false);
    }, 1750);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#091315] text-[#F3E7D9] transition-opacity duration-500 ${
        fadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <style jsx>{`
        @keyframes splashLogoEntrance {
          0% {
            opacity: 0;
            transform: scale(0.78) translateY(10px);
            filter: drop-shadow(0 0 0 rgba(40, 232, 208, 0));
          }
          55% {
            opacity: 1;
            transform: scale(1.05) translateY(0);
            filter: drop-shadow(0 0 24px rgba(40, 232, 208, 0.45));
          }
          100% {
            opacity: 1;
            transform: scale(1) translateY(0);
            filter: drop-shadow(0 0 14px rgba(40, 232, 208, 0.28));
          }
        }
        @keyframes splashRingPulse {
          0%,
          100% {
            transform: scale(0.92);
            opacity: 0.25;
          }
          50% {
            transform: scale(1.12);
            opacity: 0.65;
          }
        }
        @keyframes splashProgressBar {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(0%);
          }
        }
        .animate-splash-logo {
          animation: splashLogoEntrance 1.05s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
        .animate-splash-ring {
          animation: splashRingPulse 1.6s ease-in-out infinite;
        }
        .animate-splash-bar {
          animation: splashProgressBar 1.25s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }
      `}</style>

      {/* Subtle Studio Texture & Teal/Amber Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(40, 232, 208, 0.16) 0%, transparent 52%), radial-gradient(circle at 50% 70%, rgba(245, 158, 11, 0.08) 0%, transparent 45%)",
        }}
      />

      {/* Animated Logo + Glowing Aura */}
      <div className="relative flex items-center justify-center">
        <div className="animate-splash-ring absolute h-32 w-32 sm:h-40 sm:w-40 rounded-full border border-[#28E8D0]/30 bg-[#1DB9A5]/10 blur-md" />

        <img
          src="/logo.png"
          alt="Studio Founders"
          className="animate-splash-logo relative z-10 h-20 sm:h-28 w-auto object-contain select-none"
        />
      </div>

      {/* Slim Loading Progress Line */}
      <div className="relative z-10 mt-6 h-[2.5px] w-36 overflow-hidden rounded-full bg-white/10">
        <div className="animate-splash-bar h-full w-full bg-gradient-to-r from-[#1DB9A5] via-[#28E8D0] to-amber-400" />
      </div>
    </div>
  );
}