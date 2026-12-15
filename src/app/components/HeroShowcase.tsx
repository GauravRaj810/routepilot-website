"use client";

import { useState } from "react";
import Link from "next/link";
import { Ship, Headphones, Laptop, ArrowUpRight } from "lucide-react";

type PillarKey = "logistics" | "bpo" | "it";

export default function HeroShowcase() {
  const [active, setActive] = useState<PillarKey>("logistics");

  const pillars: Record<
    PillarKey,
    {
      label: string;
      subtitle: string;
      icon: typeof Ship;
      statusBadge: string;
      rightBadge: string;
      corridorTag: string;
      headline: string;
      subtext: string;
      bgImage: string;
    }
  > = {
    logistics: {
      label: "Logistics",
      subtitle: "Export, Import & Freight",
      icon: Ship,
      statusBadge: "Active Freight Corridors",
      rightBadge: "SEA • AIR • LAND",
      corridorTag: "GLOBAL SUPPLY CHAIN",
      headline: "India Ports & Airports → Global Markets",
      subtext: "Export, Import & Multi-Modal Freight Forwarding",
      bgImage:
        "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80",
    },
    bpo: {
      label: "BPO",
      subtitle: "Back Office & Support",
      icon: Headphones,
      statusBadge: "Dedicated Teams Ready",
      rightBadge: "24/7 GLOBAL DELIVERY",
      corridorTag: "ACTIVE GLOBAL CORRIDOR",
      headline: "India Delivery Centers → US / UK / EU / Middle East",
      subtext: "Voice, Non-Voice, Back-Office & Managed Teams",
      bgImage:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    },
    it: {
      label: "IT Services",
      subtitle: "Software & Digital Solutions",
      icon: Laptop,
      statusBadge: "Engineering Pods Active",
      rightBadge: "SOFTWARE • CLOUD • DIGITAL",
      corridorTag: "TECHNOLOGY OUTSOURCING",
      headline: "Offshore Tech Hubs → Worldwide Enterprises",
      subtext: "Custom Software, Web Platforms & Digital Solutions",
      bgImage:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    },
  };

  const current = pillars[active];

  return (
    <div className="bg-[#0B162C]/95 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-2xl">
      {/* Clean 3 Verticals Tabs */}
      <div className="grid grid-cols-3 gap-2 bg-[#060D1F] p-1.5 rounded-2xl border border-slate-800/80">
        {(Object.keys(pillars) as PillarKey[]).map((key) => {
          const item = pillars[key];
          const Icon = item.icon;
          const isSelected = active === key;

          return (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={`flex flex-col items-center justify-center text-center py-2.5 px-2 rounded-xl transition-all duration-300 cursor-pointer ${
                isSelected
                  ? "bg-sky-500 text-slate-950 shadow-md shadow-sky-500/25"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Icon className={`w-4 h-4 shrink-0 ${isSelected ? "text-slate-950" : "text-sky-400"}`} />
                <span className="text-xs sm:text-sm font-extrabold">{item.label}</span>
              </div>
              <span
                className={`text-[10px] mt-0.5 line-clamp-1 ${
                  isSelected ? "text-slate-900 font-bold" : "text-slate-400"
                }`}
              >
                {item.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Photo Showcase Frame */}
      <div
        key={active}
        className="relative mt-4 h-64 sm:h-72 rounded-2xl overflow-hidden border border-slate-800"
        style={{ animation: "fadeIn 0.4s ease-out" }}
      >
        <img
          src={current.bgImage}
          alt={current.label}
          className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-[#060D1F]/65 to-[#060D1F]/30" />

        {/* Top Badges */}
        <div className="relative z-10 p-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white bg-slate-950/75 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {current.statusBadge}
          </span>
          <span className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-sky-300 bg-sky-950/80 backdrop-blur-md border border-sky-400/30 px-3 py-1 rounded-full">
            {current.rightBadge}
          </span>
        </div>

        {/* Bottom Overlay */}
        <div className="absolute bottom-0 inset-x-0 z-10 p-4 sm:p-5">
          <p className="text-[11px] font-bold uppercase tracking-widest text-sky-400 flex items-center gap-1.5">
            <span>↗</span> {current.corridorTag}
          </p>
          <h3 className="text-base sm:text-lg font-extrabold text-white mt-1 leading-snug">
            {current.headline}
          </h3>
          <div className="mt-1.5 flex items-center justify-between gap-3">
            <p className="text-xs text-slate-300 line-clamp-1">{current.subtext}</p>
            <Link
              href="/quote"
              className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-sky-300 shrink-0"
            >
              Enquire Now <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Footer Strip */}
      <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs px-1">
        <span className="font-semibold text-slate-200">
          India-Based Operations → Global Business Support
        </span>
        <span className="text-slate-400">Serving international markets</span>
      </div>
    </div>
  );
}
