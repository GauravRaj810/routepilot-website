"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Ship,
  Plane,
  Truck,
  Headphones,
  Laptop,
  ArrowUpRight,
  PackageCheck,
  ArrowUpFromLine,
  ArrowDownToLine,
} from "lucide-react";

type PillarKey = "logistics" | "bpo" | "it";
type LogisticsModeKey = "sea" | "air" | "land";

export default function HeroShowcase() {
  const [active, setActive] = useState<PillarKey>("logistics");
  const [logisticsMode, setLogisticsMode] = useState<LogisticsModeKey>("sea");

  const logisticsModes: Record<
    LogisticsModeKey,
    {
      label: string;
      icon: typeof Ship;
      statusBadge: string;
      rightBadge: string;
      corridorTag: string;
      headline: string;
      subtext: string;
      bgImage: string;
    }
  > = {
    sea: {
      label: "Sea Freight",
      icon: Ship,
      statusBadge: "Export • Import • Ocean Freight",
      rightBadge: "FCL • LCL • CUSTOMS",
      corridorTag: "SEA EXPORT, IMPORT & FREIGHT",
      headline: "India Ports ↔ Global Ports (US, UK, EU, ME, APAC)",
      subtext: "Export Shipments, Import Clearance, FCL/LCL Containers & Freight Forwarding",
      bgImage:
        "https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80",
    },
    air: {
      label: "Air Cargo",
      icon: Plane,
      statusBadge: "Air Export • Import • Freight",
      rightBadge: "EXPRESS • PRIORITY",
      corridorTag: "AIR EXPORT, IMPORT & FREIGHT",
      headline: "DEL / BOM / BLR ↔ Worldwide Air Hubs",
      subtext: "Fast International Air Export-Import, Customs & Door-to-Airport Freight",
      bgImage:
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    },
    land: {
      label: "Land Transport",
      icon: Truck,
      statusBadge: "Port-to-Door • Cross-Border",
      rightBadge: "FTL • LTL • ICD",
      corridorTag: "INLAND & CROSS-BORDER FREIGHT",
      headline: "Factories & ICDs ↔ Seaports & Border Checkpoints",
      subtext: "Export-Import Container Haulage, Warehousing & Domestic Freight",
      bgImage:
        "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80",
    },
  };

  const otherPillars: Record<
    "bpo" | "it",
    {
      statusBadge: string;
      rightBadge: string;
      corridorTag: string;
      headline: string;
      subtext: string;
      bgImage: string;
    }
  > = {
    bpo: {
      statusBadge: "Dedicated Teams Ready",
      rightBadge: "24/7 GLOBAL DELIVERY",
      corridorTag: "BPO • BACK OFFICE & SUPPORT",
      headline: "India Delivery Centers → US / UK / EU / Middle East",
      subtext: "Voice & Non-Voice Support, Back-Office Processing & Managed Teams",
      bgImage:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    },
    it: {
      statusBadge: "Engineering Pods Active",
      rightBadge: "SOFTWARE • CLOUD • DIGITAL",
      corridorTag: "IT SERVICES • DIGITAL SOLUTIONS",
      headline: "Offshore Tech Hubs → Worldwide Enterprises",
      subtext: "Custom Software, Web Applications, Cloud Ops & Digital Solutions",
      bgImage:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80",
    },
  };

  const current =
    active === "logistics" ? logisticsModes[logisticsMode] : otherPillars[active];

  const topTabs: {
    key: PillarKey;
    label: string;
    subtitle: string;
    icon: typeof Ship;
  }[] = [
    {
      key: "logistics",
      label: "Logistics",
      subtitle: "Export • Import • Freight",
      icon: Ship,
    },
    {
      key: "bpo",
      label: "BPO",
      subtitle: "Back Office & Support",
      icon: Headphones,
    },
    {
      key: "it",
      label: "IT Services",
      subtitle: "Software & Digital",
      icon: Laptop,
    },
  ];

  return (
    <div className="bg-[#0B162C]/95 border border-slate-800 rounded-3xl p-4 sm:p-5 shadow-2xl">
      {/* Main 3 Verticals Tabs with Clear Subtitles */}
      <div className="grid grid-cols-3 gap-2 bg-[#060D1F] p-1.5 rounded-2xl border border-slate-800/80">
        {topTabs.map((tab) => {
          const Icon = tab.icon;
          const isSelected = active === tab.key;

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActive(tab.key)}
              className={`flex flex-col items-center justify-center text-center py-2.5 px-2 rounded-xl transition-all duration-300 cursor-pointer ${
                isSelected
                  ? "bg-sky-500 text-slate-950 shadow-md shadow-sky-500/25"
                  : "text-slate-300 hover:text-white hover:bg-slate-800/60"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isSelected ? "text-slate-950" : "text-sky-400"
                  }`}
                />
                <span className="text-xs sm:text-sm font-extrabold">
                  {tab.label}
                </span>
              </div>
              <span
                className={`text-[10px] mt-0.5 line-clamp-1 ${
                  isSelected
                    ? "text-slate-900 font-bold"
                    : "text-slate-400 font-medium"
                }`}
              >
                {tab.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Logistics Scope Strip (Export / Import / Freight) + Sea / Air / Land Selector */}
      {active === "logistics" && (
        <div className="mt-3 space-y-2">
          {/* Explicit Export, Import & Freight Badges */}
          <div className="grid grid-cols-3 gap-2">
            <div className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-[11px] font-bold">
              <ArrowUpFromLine className="w-3.5 h-3.5 shrink-0" />
              <span>Export</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-300 text-[11px] font-bold">
              <ArrowDownToLine className="w-3.5 h-3.5 shrink-0" />
              <span>Import</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg bg-sky-500/10 border border-sky-500/25 text-sky-300 text-[11px] font-bold">
              <PackageCheck className="w-3.5 h-3.5 shrink-0" />
              <span>Freight</span>
            </div>
          </div>

          {/* Sea / Air / Land Mode Pills */}
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(logisticsModes) as LogisticsModeKey[]).map((modeKey) => {
              const mode = logisticsModes[modeKey];
              const ModeIcon = mode.icon;
              const isModeActive = logisticsMode === modeKey;

              return (
                <button
                  key={modeKey}
                  type="button"
                  onClick={() => setLogisticsMode(modeKey)}
                  className={`flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-xl text-xs font-semibold border transition-all duration-200 cursor-pointer ${
                    isModeActive
                      ? "bg-sky-500/20 text-sky-300 border-sky-400/60 shadow-xs"
                      : "bg-slate-950/60 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700"
                  }`}
                >
                  <ModeIcon
                    className={`w-3.5 h-3.5 ${
                      isModeActive ? "text-sky-400" : "text-slate-500"
                    }`}
                  />
                  <span>{mode.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main Photo Showcase Frame */}
      <div
        key={`${active}-${logisticsMode}`}
        className="relative mt-3 h-60 sm:h-64 rounded-2xl overflow-hidden border border-slate-800 transition-all duration-500"
      >
        <img
          src={current.bgImage}
          alt={current.corridorTag}
          className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050B18] via-[#060D1F]/65 to-[#060D1F]/30" />

        {/* Top Status Badges */}
        <div className="relative z-10 p-3.5 sm:p-4 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white bg-slate-950/75 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            {current.statusBadge}
          </span>
          <span className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-sky-300 bg-sky-950/80 backdrop-blur-md border border-sky-400/30 px-3 py-1 rounded-full">
            {current.rightBadge}
          </span>
        </div>

        {/* Bottom Corridor Overlay */}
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

      {/* Bottom Footer Strip inside Card */}
      <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs px-1">
        <span className="font-semibold text-slate-200">
          India-Based Operations → Global Business Support
        </span>
        <span className="text-slate-400">Serving international markets</span>
      </div>
    </div>
  );
}
