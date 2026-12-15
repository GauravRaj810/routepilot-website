"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, ArrowRight, MessageCircle, Sparkles } from "lucide-react";

export default function RoutePilotMascot() {
  const pathname = usePathname();
  const [minimized, setMinimized] = useState(false);
  const [tipIndex, setTipIndex] = useState(0);

  const pageTips: Record<string, string[]> = {
    "/": [
      "Hi! I'm Captain Pilot 👋 Ready to scale your Logistics, BPO, or IT operations?",
      "Scroll down & watch our Cargo Ship sail & Aeroplane fly across the globe!",
      "Need an instant freight quote or dedicated offshore team? Click Enquire Now!",
    ],
    "/services": [
      "From Sea & Air Freight to 24/7 BPO & IT Pods—everything under one roof!",
      "Want a tailored solution for your company? Let's talk!",
    ],
    "/industries": [
      "We power Manufacturing, E-Commerce, SaaS, BFSI & Automotive leaders.",
      "Click Enquire Now for an industry-specific roadmap!",
    ],
    "/quote": [
      "Share your requirements here—our specialists respond within 24 hours!",
      "Need urgent help? Ping us straight on WhatsApp!",
    ],
    "/contact": [
      "Connect directly with RoutePilot India HQ via Phone, Email, or WhatsApp!",
    ],
  };

  const tips = pageTips[pathname] || [
    "Welcome to RoutePilot! Logistics • BPO • IT Services.",
    "Click Enquire Now to get started with our global team!",
  ];

  useEffect(() => {
    setTipIndex(0);
    const interval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % tips.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [pathname, tips.length]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <div className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-2.5 max-w-[300px]">
      {/* Interactive Speech Bubble */}
      {!minimized && (
        <div
          className="bg-[#081226]/95 backdrop-blur-md text-white border border-sky-400/50 rounded-2xl p-4 shadow-2xl shadow-sky-950/70 relative"
          style={{ animation: "fadeIn 0.35s ease-out" }}
        >
          <button
            type="button"
            onClick={() => setMinimized(true)}
            aria-label="Minimize mascot"
            className="absolute top-2.5 right-2.5 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-widest text-sky-400 mb-1">
            <Sparkles className="w-3 h-3" /> Captain Pilot • Live Guide
          </div>

          <p key={tipIndex} className="text-xs text-slate-100 leading-relaxed pr-4">
            {tips[tipIndex]}
          </p>

          <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between gap-2">
            <Link
              href="/quote"
              className="inline-flex items-center gap-1 text-[11px] font-bold bg-sky-500 hover:bg-sky-400 text-slate-950 px-3 py-1.5 rounded-lg transition"
            >
              Enquire Now <ArrowRight className="w-3 h-3" />
            </Link>
            <a
              href="https://wa.me/916203728269"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 hover:text-emerald-300 px-2 py-1"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </a>
          </div>
        </div>
      )}

      {/* Floating Captain Pilot Character with Waving Hand */}
      <button
        type="button"
        onClick={() => setMinimized(!minimized)}
        title="Captain Pilot — Click to toggle message"
        className="group relative w-18 h-18 rounded-full bg-gradient-to-br from-[#0E2247] to-[#040916] border-2 border-sky-400 shadow-2xl shadow-sky-500/40 flex items-center justify-center hover:scale-105 transition cursor-pointer"
        style={{ animation: "floatSlow 3s ease-in-out infinite" }}
      >
        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#060D1F] animate-ping" />
        <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-[#060D1F]" />

        <svg viewBox="0 0 72 72" className="w-14 h-14" fill="none">
          {/* Waving Left Hand */}
          <g style={{ transformOrigin: "16px 48px", animation: "waveHand 1.8s ease-in-out infinite" }}>
            <rect x="8" y="34" width="6" height="14" rx="3" fill="#38BDF8" />
            <circle cx="11" cy="33" r="4" fill="#F8FAFC" />
          </g>

          {/* Captain Cap */}
          <path d="M20 22C20 13 52 13 52 22L48 26H24L20 22Z" fill="#0EA5E9" />
          <path d="M18 25H54L51 28H21L18 25Z" fill="#0284C7" />
          <circle cx="36" cy="18.5" r="2.5" fill="#FACC15" />

          {/* Head */}
          <rect x="22" y="27" width="28" height="22" rx="9" fill="#F8FAFC" />
          <rect x="25" y="30" width="22" height="14" rx="6" fill="#0F172A" />

          {/* Blinking Glowing Eyes */}
          <g style={{ transformOrigin: "36px 37px", animation: "blinkEyes 4s infinite" }}>
            <circle cx="31.5" cy="37" r="2.6" fill="#38BDF8" />
            <circle cx="40.5" cy="37" r="2.6" fill="#38BDF8" />
          </g>

          {/* Smile */}
          <path
            d="M33 41.5Q36 44 39 41.5"
            stroke="#38BDF8"
            strokeWidth="1.9"
            strokeLinecap="round"
          />

          {/* Headset & Mic */}
          <rect x="18" y="32" width="4" height="10" rx="2" fill="#38BDF8" />
          <rect x="50" y="32" width="4" height="10" rx="2" fill="#38BDF8" />
          <path d="M52 40C52 45 47 47 41 47" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="40" cy="47" r="2" fill="#34D399" />

          {/* Body */}
          <path d="M23 53C23 49 49 49 49 53V58H23V53Z" fill="#0EA5E9" />
        </svg>
      </button>
    </div>
  );
}
