"use client";

import React, { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", href: "#" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "Process", href: "#process" },
    { label: "Pricing", href: "#pricing" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#F3E7D9]/10 bg-[#091315]/90 backdrop-blur-md transition-all duration-300">
      <style jsx>{`
        @keyframes navDrawerSlide {
          0% {
            opacity: 0;
            transform: translateY(-8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-nav-drawer {
          animation: navDrawerSlide 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
        }
      `}</style>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 sm:py-3.5 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#"
          className="group flex items-center gap-3 shrink-0 transition-transform duration-200 hover:scale-[1.03]"
        >
          <img
            src="/logo.png"
            alt="Studio Founders"
            className="h-10 w-auto object-contain sm:h-15 lg:h-16 transition-opacity duration-200 group-hover:opacity-95"
          />
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#F3E7D9]/80">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="hover:text-[#1DB9A5] hover:scale-[1.04] transition-all duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right CTA & Hamburger Button (Matches UI top-right menu icon) */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#1DB9A5] px-4 py-2 text-xs font-bold text-[#091315] hover:bg-[#24d1ba] hover:scale-[1.04] hover:shadow-[0_0_18px_rgba(29,185,165,0.4)] active:scale-[0.98] transition-all duration-200"
          >
            <span>Book a Shoot</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
            className="inline-flex items-center justify-center rounded-lg border border-[#F3E7D9]/15 bg-[#0E1C1F] p-2 sm:p-2.5 text-[#F3E7D9] hover:border-[#1DB9A5] hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Slide-Down Menu Drawer */}
      {menuOpen && (
        <div className="animate-nav-drawer border-t border-[#F3E7D9]/10 bg-[#091315]/95 backdrop-blur-md px-4 py-4 sm:px-6 sm:py-5 space-y-2">
          {navLinks.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3.5 py-2.5 text-sm font-semibold text-[#F3E7D9]/90 hover:bg-[#0E1C1F] hover:text-[#1DB9A5] hover:translate-x-1 transition-all duration-200"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#1DB9A5] px-4 py-3 text-sm font-bold text-[#091315] hover:bg-[#24d1ba] transition-colors"
          >
            <span>Book a Shoot</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
