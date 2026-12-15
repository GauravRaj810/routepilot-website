"use client";

import { useState } from "react";
import Link from "next/link";
import { Ship, Headphones, Laptop, ArrowUpRight, Globe2, CheckCircle2, Sparkles } from "lucide-react";

type PillarKey = "logistics" | "bpo" | "it";

export default function HeroShowcase() {
  const [active, setActive] = useState<PillarKey>("logistics");

  const pillars: Record<
    PillarKey,
    {
      label: string;
      shortDesc: string;
      icon: typeof Ship;
      badgeLeft: string;
      badgeRight: string;
      tag: string;
      headline: string;
      subtext: string;
      highlights: string[];
      footerLeft: string;
    }
  > = {
    logistics: {
      label: "LOGISTICS",
      shortDesc: "Export, Import & Freight",
      icon: Ship,
      badgeLeft: "Active Freight Corridors",
      badgeRight: "SEA • AIR • LAND",
      tag: "GLOBAL SUPPLY CHAIN",
      headline: "India Ports & Airports → Worldwide Trade",
      subtext: "FCL/LCL Sea Cargo, Express Air Freight, Customs Clearance & Door-to-Door Delivery",
      highlights: ["Export from India", "Import into India", "Multi-Modal Tracking"],
      footerLeft: "Export, Import & Freight Coordination",
    },
    bpo: {
      label: "BPO",
      shortDesc: "Back Office & Support",
      icon: Headphones,
      badgeLeft: "Dedicated Teams Ready",
      badgeRight: "24/7 GLOBAL DELIVERY",
      tag: "BUSINESS PROCESS OUTSOURCING",
      headline: "India Delivery Centers → US / UK / EU / ME",
      subtext: "Voice & Non-Voice Support, Order Processing, Data Management & KPO Operations",
      highlights: ["Omnichannel Support", "Back-Office Ops", "Scalable Shift Teams"],
      footerLeft: "Back Office & Customer Support",
    },
    it: {
      label: "IT SERVICES",
      shortDesc: "Software & Digital Solutions",
      icon: Laptop,
      badgeLeft: "Agile Engineering Pods",
      badgeRight: "CLOUD • WEB • AI",
      tag: "TECHNOLOGY & DIGITAL",
      headline: "Offshore Tech Teams → Global Enterprises",
      subtext: "Custom Web & App Development, Cloud Infrastructure, QA & Managed IT Support",
      highlights: ["Full-Stack Development", "Dedicated Engineers", "24/7 Tech Ops"],
      footerLeft: "Software & Digital Solutions",
    },
  };

  const current = pillars[active];
  const ActiveIcon = current.icon;

  return (
    <div className="bg-slate-900/90 backdrop-blur border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl shadow-sky-950/40">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <p className="text-sm font-extrabold tracking-wider text-white">ROUTEPILOT</p>
          <p className="text-[11px] font-bold uppercase tracking-widest text-sky-400">
            Global Business Solutions
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-300 bg-slate-800/90 border border-slate-700 px-3 py-1 rounded-full">
          <Globe2 className="w-3.5 h-3.5 text-sky-400" /> Click to Explore
        </span>
      </div>

      {/* 3 Interactive Tabs */}
      <div className="grid grid-cols-3 gap-2.5 mt-5">
        {(Object.keys(pillars) as PillarKey[]).map((key) => {
          const item = pillars[key];
          const Icon = item.icon;
          const isSelected = active === key;

          return (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={`text-left p-3 sm:p-3.5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                isSelected
                  ? "bg-sky-500 text-slate-950 border-sky-400 shadow-lg shadow-sky-500/25 -translate-y-0.5"
                  : "bg-slate-950/70 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-900"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <Icon className={`w-4 h-4 ${isSelected ? "text-slate-950" : "text-sky-400"}`} />
                {isSelected && <Sparkles className="w-3.5 h-3.5 text-slate-950 animate-pulse" />}
              </div>
              <p className={`text-xs font-extrabold tracking-wide ${isSelected ? "text-slate-950" : "text-white"}`}>
                {item.label}
              </p>
              <p className={`text-[11px] leading-snug mt-0.5 line-clamp-1 ${isSelected ? "text-slate-900 font-medium" : "text-slate-400"}`}>
                {item.shortDesc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Animated Active Content Panel */}
      <div
        key={active}
        className="mt-5 bg-gradient-to-br from-slate-950 via-[#09152E] to-slate-950 border border-slate-800 rounded-2xl p-5 sm:p-6 transition-all duration-300 animate-[fadeIn_0.35s_ease-out]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            {current.badgeLeft}
          </span>
          <span className="text-[11px] font-bold tracking-wider uppercase text-sky-300 bg-sky-500/10 border border-sky-500/25 px-2.5 py-1 rounded-full">
            {current.badgeRight}
          </span>
        </div>

        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-sky-500/15 border border-sky-500/30 text-sky-400 flex items-center justify-center shrink-0 mt-0.5">
            <ActiveIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-sky-400">{current.tag}</p>
            <h3 className="text-base sm:text-lg font-extrabold text-white mt-0.5">{current.headline}</h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1.5 leading-relaxed">{current.subtext}</p>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-wrap gap-2">
          {current.highlights.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 text-xs text-slate-300 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-lg"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> {tag}
            </span>
          ))}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
          <span className="text-xs text-slate-400">{current.footerLeft}</span>
          <Link
            href="/quote"
            className="inline-flex items-center gap-1 text-xs font-bold text-sky-400 hover:text-sky-300 transition"
          >
            Enquire Now <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Bottom Operational Line */}
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs">
        <span className="font-semibold text-slate-200">India-Based Operations → Global Business Support</span>
        <span className="text-slate-400">Serving businesses across international markets.</span>
      </div>
    </div>
  );
}
