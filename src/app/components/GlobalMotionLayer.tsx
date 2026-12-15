"use client";

import { useEffect, useState } from "react";

export default function GlobalMotionLayer() {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(1, Math.max(0, y / max)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Plane flies across full viewport width from left (-6%) to right (102%) with an arc lift
  const planeX = -6 + scrollPct * 108;
  const planeArcY = Math.sin(scrollPct * Math.PI) * 55;
  const planeTilt = Math.cos(scrollPct * Math.PI) * -12;

  // Cargo Ship sails across the bottom of the viewport from left (-10%) to right (96%)
  const shipX = -8 + scrollPct * 102;
  const shipBob = Math.sin(scrollPct * Math.PI * 8) * 3;

  return (
    <div className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      {/* 1. Top Glowing Progress Line */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-slate-900/10">
        <div
          className="h-full bg-gradient-to-r from-sky-500 via-cyan-400 to-emerald-400 shadow-[0_0_12px_#38bdf8]"
          style={{ width: `${scrollPct * 100}%` }}
        />
      </div>

      {/* 2. Flying Aeroplane across Screen on Scroll */}
      {scrollPct > 0.01 && scrollPct < 0.99 && (
        <div
          className="fixed top-28 sm:top-32 left-0 flex items-center"
          style={{
            transform: `translate3d(${planeX}vw, -${planeArcY}px, 0) rotate(${planeTilt}deg)`,
            transition: "transform 80ms linear",
          }}
        >
          {/* Glowing Contrail */}
          <div className="w-24 sm:w-36 h-[2px] bg-gradient-to-r from-transparent via-sky-400/60 to-sky-400 rounded-full mr-1" />
          {/* Custom SVG Aeroplane */}
          <div className="bg-slate-950/85 backdrop-blur-md border border-sky-400/50 p-2 rounded-full shadow-lg shadow-sky-500/30">
            <svg viewBox="0 0 32 32" className="w-6 h-6 text-sky-400" fill="currentColor">
              <path d="M29.5 14.5c1.1 0 2 .9 2 2s-.9 2-2 2h-8.2l-5.8 9.5h-3l3.2-9.5H8.5l-2.7 3.5H3.5l1.5-5.5-1.5-5.5h2.3l2.7 3.5h7.2L12.5 5h3l5.8 9.5h8.2z" />
            </svg>
          </div>
        </div>
      )}

      {/* 3. Sailing Cargo Ship along Bottom Ocean Strip on Scroll */}
      {scrollPct > 0.02 && (
        <div className="fixed bottom-0 left-0 right-0 h-10">
          {/* Subtle Ocean Wave Bar */}
          <div className="absolute bottom-0 inset-x-0 h-2 bg-gradient-to-r from-sky-500/25 via-cyan-400/40 to-emerald-400/25 border-t border-sky-400/30" />

          {/* Moving Cargo Ship SVG */}
          <div
            className="absolute bottom-1.5 left-0 flex flex-col items-center"
            style={{
              transform: `translate3d(${shipX}vw, ${shipBob}px, 0)`,
              transition: "transform 90ms linear",
            }}
          >
            <div className="bg-slate-950/90 backdrop-blur-md border border-emerald-400/40 px-2.5 py-1 rounded-xl shadow-lg shadow-emerald-500/20 flex items-center gap-1.5">
              <svg viewBox="0 0 48 24" className="w-9 h-4.5" fill="none">
                {/* Containers */}
                <rect x="10" y="5" width="7" height="5" rx="0.8" fill="#38BDF8" />
                <rect x="18" y="5" width="7" height="5" rx="0.8" fill="#34D399" />
                <rect x="26" y="5" width="7" height="5" rx="0.8" fill="#FBBF24" />
                <rect x="14" y="1" width="7" height="4" rx="0.8" fill="#0EA5E9" />
                <rect x="22" y="1" width="7" height="4" rx="0.8" fill="#F87171" />
                {/* Bridge */}
                <rect x="34" y="3" width="4" height="7" rx="0.8" fill="#F8FAFC" />
                {/* Hull */}
                <path d="M4 11H44L39 20H9L4 11Z" fill="#0284C7" />
                <path d="M7 17H41L39 20H9L7 17Z" fill="#38BDF8" />
              </svg>
              <span className="text-[9px] font-extrabold tracking-wider text-emerald-300 uppercase">
                RoutePilot Cargo
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
