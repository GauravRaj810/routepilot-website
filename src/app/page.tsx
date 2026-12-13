"use client";

import Link from "next/link";
import { useState } from "react";
import {
  Ship,
  Plane,
  Truck,
  Package,
  Globe,
  ArrowUpRight,
  ArrowDownLeft,
  CheckCircle2,
  ShieldCheck,
  Clock,
  Headphones,
  Users,
  Sparkles,
  ArrowRight,
  Navigation,
  Anchor,
  Headset,
  Code2,
  Briefcase,
  Cpu,
} from "lucide-react";

export default function HomePage() {
  const [activeMode, setActiveMode] = useState<"sea" | "air" | "land" | "bpo">("sea");

  const freightModes = {
    sea: {
      label: "Ocean Freight",
      code: "FCL / LCL • 40FT HC",
      route: "Nhava Sheva (INNSA) → Rotterdam / Jebel Ali",
      eta: "Transit: 14–22 Days • Weekly Sailings",
      status: "Vessel Loading Active",
      image:
        "https://images.unsplash.com/photo-1494412574643-ff11b0a5c1c3?auto=format&fit=crop&w=1400&q=85",
      badgeColor: "text-amber-300 bg-amber-500/15 border-amber-400/30",
    },
    air: {
      label: "Air Cargo",
      code: "EXPRESS AIR • IATA",
      route: "Mumbai (BOM) / Delhi (DEL) → Frankfurt / JFK",
      eta: "Transit: 48–72 Hours • Priority Lift",
      status: "Direct Uplift Available",
      image:
        "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?auto=format&fit=crop&w=1400&q=85",
      badgeColor: "text-sky-300 bg-sky-500/15 border-sky-400/30",
    },
    land: {
      label: "Land & Port Drayage",
      code: "FTL / LTL • GPS FLEET",
      route: "Pan-India Industrial Hubs → Major Sea & Air Ports",
      eta: "Transit: Same-Day / 48 Hrs • Door Pickup",
      status: "Fleet Ready for Dispatch",
      image:
        "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=85",
      badgeColor: "text-emerald-300 bg-emerald-500/15 border-emerald-400/30",
    },
    bpo: {
      label: "BPO & IT Outsourcing",
      code: "24/7 GLOBAL DELIVERY",
      route: "India Delivery Centers → US / UK / EU / Middle East",
      eta: "Voice, Non-Voice, Back-Office & IT Managed Teams",
      status: "Dedicated Teams Ready",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
      badgeColor: "text-purple-300 bg-purple-500/15 border-purple-400/30",
    },
  };

  const currentMode = freightModes[activeMode];

  const coreServices = [
    {
      title: "Export Shipping Solutions",
      desc: "End-to-end coordination for Indian exporters shipping commercial goods worldwide.",
      icon: ArrowUpRight,
      tag: "Global Outbound",
    },
    {
      title: "Import Shipping Solutions",
      desc: "Seamless inbound cargo movement from global suppliers directly into Indian ports.",
      icon: ArrowDownLeft,
      tag: "India Inbound",
    },
    {
      title: "Air Freight Cargo",
      desc: "High-speed air cargo solutions for urgent, high-value, and time-critical consignments.",
      icon: Plane,
      tag: "Express Air",
    },
    {
      title: "Sea Freight (FCL & LCL)",
      desc: "Containerised ocean freight coordination for heavy industrial and bulk trade.",
      icon: Ship,
      tag: "Ocean Line",
    },
    {
      title: "Land Transportation",
      desc: "Reliable domestic port-to-factory trucking and cross-border road logistics.",
      icon: Truck,
      tag: "Surface Fleet",
    },
    {
      title: "International Courier",
      desc: "Door-to-door international parcel and sample delivery via global express networks.",
      icon: Package,
      tag: "Door-to-Door",
    },
  ];

  const outsourcingServices = [
    {
      title: "Customer Support & BPO",
      desc: "24/7 inbound/outbound voice support, omnichannel helpdesk, and customer retention operations.",
      icon: Headset,
    },
    {
      title: "IT & Software Outsourcing",
      desc: "Custom web & cloud application development, IT infrastructure support, and QA engineering.",
      icon: Code2,
    },
    {
      title: "Back-Office & KPO",
      desc: "Data processing, logistics documentation, accounting support, and CRM management.",
      icon: Briefcase,
    },
    {
      title: "Dedicated Offshore Teams",
      desc: "Scalable Indian talent pods aligned with US, UK, European, and Middle Eastern time zones.",
      icon: Cpu,
    },
  ];

  const whyChooseUs = [
    { title: "Multiple Shipping Options", desc: "Compare air, sea, land, and courier modes on one platform.", icon: Globe },
    { title: "International Partner Network", desc: "Direct access to vetted freight forwarders and shipping lines.", icon: Users },
    { title: "Small to Large Cargo", desc: "Flexible handling from 5 kg parcels to 40ft container loads.", icon: Package },
    { title: "Competitive Quotes", desc: "Transparent route pricing tailored to your cargo volume.", icon: ShieldCheck },
    { title: "Dedicated Support", desc: "Single-window human coordination from pickup to delivery.", icon: Headphones },
    { title: "Global Outsourcing Ready", desc: "Physical trade logistics plus offshore BPO & IT execution.", icon: Clock },
  ];

  const customerCategories = [
    "Manufacturers",
    "Exporters",
    "Importers",
    "SMEs & Startups",
    "Wholesale Traders",
    "E-commerce Brands",
    "Global Enterprises",
    "International Buyers",
  ];

  const steps = [
    { step: "01", title: "Share Requirement", desc: "Submit your cargo route or outsourcing scope in 60 seconds." },
    { step: "02", title: "Solution Matching", desc: "We match you with verified freight lines or dedicated delivery teams." },
    { step: "03", title: "Compare Proposals", desc: "Receive clear timelines, SLA terms, and competitive commercial rates." },
    { step: "04", title: "Execute & Scale", desc: "Launch your shipment or offshore operations smoothly with full support." },
  ];

  return (
    <div className="overflow-x-hidden">
      {/* Enterprise Dark Hero Section */}
      <section className="relative bg-[#060D1F] text-white overflow-hidden border-b border-slate-800">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 scale-105 transition-all duration-1000"
          style={{ backgroundImage: `url('${currentMode.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060D1F] via-[#060D1F]/95 to-[#060D1F]/70" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 bg-sky-500/10 border border-sky-400/30 text-sky-300 text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full mb-6">
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
                Global Logistics, Export-Import & Outsourcing Partner
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.12]">
                Scale Your Business Globally with{" "}
                <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-amber-300 bg-clip-text text-transparent">
                  Confidence.
                </span>
              </h1>

              <p className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed">
                RoutePilot connects businesses with trusted international shipping lines, air cargo operators, and offshore BPO & IT outsourcing teams to simplify global growth.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/quote"
                  className="group bg-gradient-to-r from-sky-500 to-cyan-400 hover:from-sky-400 hover:to-cyan-300 text-slate-950 font-bold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-sky-500/25 inline-flex items-center gap-2"
                >
                  Get a Free Quote
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/services"
                  className="bg-white/5 hover:bg-white/10 text-white border border-white/20 backdrop-blur-md font-semibold px-7 py-3.5 rounded-xl transition"
                >
                  Explore Solutions
                </Link>
              </div>

              {/* Clean 3-Column Metrics */}
              <div className="mt-10 pt-8 border-t border-slate-800 grid grid-cols-3 gap-6">
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-white">Multi-Modal</p>
                  <p className="text-xs text-slate-400 mt-1">Air, Sea & Land Cargo</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-sky-400">BPO & IT</p>
                  <p className="text-xs text-slate-400 mt-1">Global Outsourcing</p>
                </div>
                <div>
                  <p className="text-lg sm:text-xl font-extrabold text-amber-300">Pan-India</p>
                  <p className="text-xs text-slate-400 mt-1">Global Delivery Reach</p>
                </div>
              </div>
            </div>

            {/* Right Interactive Showcase Card */}
            <div className="lg:col-span-6">
              <div className="bg-slate-900/90 border border-slate-700/80 rounded-3xl p-4 sm:p-5 shadow-2xl backdrop-blur-xl">
                {/* 4 Interactive Mode Tabs */}
                <div className="grid grid-cols-4 gap-1.5 bg-slate-950 p-1.5 rounded-2xl border border-slate-800 mb-4">
                  <button
                    type="button"
                    onClick={() => setActiveMode("sea")}
                    className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition ${
                      activeMode === "sea"
                        ? "bg-sky-500 text-slate-950 shadow-md"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Ship className="w-3.5 h-3.5" /> Sea
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMode("air")}
                    className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition ${
                      activeMode === "air"
                        ? "bg-sky-500 text-slate-950 shadow-md"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Plane className="w-3.5 h-3.5" /> Air
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMode("land")}
                    className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition ${
                      activeMode === "land"
                        ? "bg-sky-500 text-slate-950 shadow-md"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Truck className="w-3.5 h-3.5" /> Land
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMode("bpo")}
                    className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl text-xs font-bold transition ${
                      activeMode === "bpo"
                        ? "bg-sky-500 text-slate-950 shadow-md"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    <Headset className="w-3.5 h-3.5" /> BPO & IT
                  </button>
                </div>

                {/* High-Res Visual */}
                <div className="relative h-64 sm:h-72 rounded-2xl overflow-hidden border border-slate-800 group">
                  <img
                    src={currentMode.image}
                    alt={currentMode.label}
                    className="w-full h-full object-cover scale-100 group-hover:scale-110 transition-transform duration-1000 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent" />

                  <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md border border-white/10 text-white text-[11px] font-bold px-3 py-1 rounded-full">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      {currentMode.status}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-3 py-1 rounded-full border backdrop-blur-md ${currentMode.badgeColor}`}
                    >
                      {currentMode.code}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-slate-950/85 backdrop-blur-md border border-slate-700/80 rounded-2xl p-4">
                      <div className="flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-wider">
                        <Navigation className="w-3.5 h-3.5" /> Active Global Corridor
                      </div>
                      <p className="mt-1 text-sm sm:text-base font-bold text-white">
                        {currentMode.route}
                      </p>
                      <div className="mt-2 flex items-center justify-between text-xs text-slate-300">
                        <span>{currentMode.eta}</span>
                        <Link
                          href="/quote"
                          className="text-sky-400 hover:text-sky-300 font-bold inline-flex items-center gap-1"
                        >
                          Enquire Now <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between px-2 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Anchor className="w-3.5 h-3.5 text-sky-400" /> Freight Logistics • BPO • IT Services
                  </span>
                  <span className="text-slate-300 font-semibold">Global Coverage</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="text-sky-600 font-bold text-xs uppercase tracking-widest bg-sky-50 px-3 py-1 rounded-full">
            Your Gateway to Global Trade & Outsourcing
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-extrabold text-slate-900">
            End-to-End Cargo Logistics & Global Business Outsourcing
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed text-base sm:text-lg">
            At RoutePilot, we bridge Indian enterprises with international markets—combining reliable air, sea, and land freight coordination with scalable offshore BPO, IT, and back-office outsourcing solutions.
          </p>
        </div>
      </section>

      {/* Division 1: Core Freight & Shipping Services */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-sky-600 font-bold text-xs uppercase tracking-widest">Division 01</span>
            <h2 className="mt-1 text-3xl sm:text-4xl font-extrabold text-slate-900">
              Export, Import & Freight Services
            </h2>
            <p className="mt-3 text-slate-600">
              End-to-end physical cargo coordination engineered for speed and reliability.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {coreServices.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="group bg-white p-7 rounded-2xl border border-slate-200 hover:border-sky-500 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-sky-500/10 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-slate-900 text-sky-400 group-hover:bg-sky-500 group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-full">
                      {service.tag}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{service.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{service.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Division 2: Dedicated BPO, IT & Global Outsourcing Section */}
      <section className="py-20 bg-[#060D1F] text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-purple-300 bg-purple-500/15 border border-purple-400/30 px-3 py-1 rounded-full">
                Division 02 • Service Export & Outsourcing
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-white">
                BPO, IT Services & Global Outsourcing
              </h2>
              <p className="mt-3 text-slate-300 max-w-2xl">
                Beyond physical supply chains, RoutePilot enables international businesses to scale operations through dedicated Indian BPO, IT engineering, and back-office outsourcing teams.
              </p>
            </div>
            <Link
              href="/quote"
              className="shrink-0 inline-flex items-center gap-2 bg-white text-slate-950 hover:bg-sky-400 font-bold px-6 py-3 rounded-xl transition"
            >
              Discuss Outsourcing <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {outsourcingServices.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-slate-900/90 border border-slate-800 hover:border-purple-400/60 p-6 rounded-2xl transition"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-500/15 text-purple-300 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose RoutePilot */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Why Choose RoutePilot?</h2>
            <p className="mt-3 text-slate-600">
              Modern logistics & outsourcing coordination built to save time, reduce cost, and scale globally.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {whyChooseUs.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-sky-300 transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Serve */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-extrabold text-slate-900">Who We Serve</h2>
            <p className="mt-2 text-slate-600">Empowering businesses across every segment of global commerce.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {customerCategories.map((cat) => (
              <div
                key={cat}
                className="bg-white border border-slate-200 hover:border-sky-400 rounded-xl p-4 flex items-center gap-3 shadow-xs transition"
              >
                <CheckCircle2 className="w-5 h-5 text-sky-500 shrink-0" />
                <span className="text-sm font-bold text-slate-800">{cat}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Process */}
      <section className="py-20 bg-[#060D1F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-sky-400 text-xs font-bold uppercase tracking-widest">Simple 4-Step Flow</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">How RoutePilot Works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div
                key={s.step}
                className="relative bg-slate-900/90 border border-slate-800 hover:border-sky-500/60 p-6 rounded-2xl transition"
              >
                <span className="inline-block text-xs font-extrabold tracking-widest text-slate-950 bg-gradient-to-r from-sky-400 to-cyan-300 px-3 py-1 rounded-full">
                  STEP {s.step}
                </span>
                <h3 className="mt-4 text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-700 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Ready to Take Your Business Global?
          </h2>
          <p className="mt-3 text-sky-100 text-lg">
            Share your shipping or outsourcing requirements today and get matched with reliable global partners.
          </p>
          <div className="mt-8">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-900 text-white font-bold px-8 py-4 rounded-xl transition shadow-xl"
            >
              Get Started Today <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}