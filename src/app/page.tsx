import Link from "next/link";
import {
  Ship,
  Headphones,
  Laptop,
  ArrowRight,
  Globe2,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Layers,
  Award,
  BarChart3,
  MessageCircle,
  Factory,
  ShoppingBag,
  Cpu,
  Building2,
} from "lucide-react";
import HeroShowcase from "./components/HeroShowcase";
import TypewriterHeadline from "./components/TypewriterHeadline";
import Reveal from "./components/Reveal";

export default function HomePage() {
  const divisions = [
    {
      icon: Ship,
      badge: "Division 01",
      title: "International Logistics",
      desc: "End-to-end export and import freight forwarding across sea, air, and land corridors with full customs clearance.",
      points: [
        "FCL & LCL Ocean Freight Forwarding",
        "Express International Air Cargo",
        "Custom Clearance, Documentation & Port Handling",
        "Pan-India Container & Inland Transportation",
      ],
      href: "/services",
    },
    {
      icon: Headphones,
      badge: "Division 02",
      title: "BPO & Back-Office Support",
      desc: "Dedicated, trained offshore operations teams in India delivering 24/7 customer experience and back-office execution.",
      points: [
        "Inbound & Outbound Voice Customer Support",
        "Non-Voice Chat, Email & Ticket Management",
        "Order Processing, Billing & Data Entry Ops",
        "KPO Research & Workflow Administration",
      ],
      href: "/services",
    },
    {
      icon: Laptop,
      badge: "Division 03",
      title: "IT & Software Services",
      desc: "Scalable software engineering, web platforms, and managed technical teams tailored for global businesses.",
      points: [
        "Custom Web & Enterprise Software Development",
        "Dedicated Offshore Developers & QA Pods",
        "Cloud Operations, Maintenance & Tech Helpdesk",
        "Digital Automation & System Integration",
      ],
      href: "/services",
    },
  ];

  const advantages = [
    {
      icon: Layers,
      title: "Unified Multi-Vertical Partner",
      desc: "Manage global supply chains, customer support operations, and software delivery under one accountable partner.",
    },
    {
      icon: ShieldCheck,
      title: "Verified Global Network",
      desc: "Direct partnerships with leading shipping lines, air cargo carriers, customs brokers, and ISO-aligned delivery teams.",
    },
    {
      icon: Clock,
      title: "24/7 Cross-Timezone Execution",
      desc: "Round-the-clock operational coverage aligned with US, UK, European, Middle Eastern, and APAC business hours.",
    },
    {
      icon: BarChart3,
      title: "Transparent Pricing & SLAs",
      desc: "Clear freight quotations, milestone-based IT delivery, and measurable BPO performance metrics with zero hidden costs.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Share Your Requirement",
      desc: "Submit your cargo route details or BPO/IT team specifications through our quick enquiry form.",
    },
    {
      step: "02",
      title: "Tailored Proposal & Quote",
      desc: "Receive competitive freight rates or a customized offshore team plan within 24 business hours.",
    },
    {
      step: "03",
      title: "Dispatch or Team Onboarding",
      desc: "We execute customs & cargo booking or deploy your trained BPO/IT specialists seamlessly.",
    },
    {
      step: "04",
      title: "Live Tracking & Reporting",
      desc: "Stay updated with real-time shipment milestones, SLA dashboards, and dedicated account management.",
    },
  ];

  const sectors = [
    { icon: Factory, name: "Manufacturing & Industrial" },
    { icon: ShoppingBag, name: "E-Commerce, Retail & Textiles" },
    { icon: Cpu, name: "Technology, SaaS & Startups" },
    { icon: Building2, name: "BFSI, Healthcare & Enterprise" },
  ];

  return (
    <div className="bg-white overflow-x-hidden">
      {/* 1. HERO SECTION WITH AMBIENT GLOW & LIVE TYPEWRITER */}
      <section className="relative bg-[#060D1F] text-white py-16 sm:py-24 border-b border-slate-800 overflow-hidden">
        {/* Subtle Enterprise Radial Glow & Grid */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 right-0 w-[28rem] h-[28rem] rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <span
              className="inline-flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-widest bg-sky-500/10 border border-sky-500/30 px-3.5 py-1.5 rounded-full"
              style={{ animation: "fadeIn 0.5s ease-out" }}
            >
              <Globe2 className="w-3.5 h-3.5" /> Global Logistics, Export-Import & Outsourcing Partner
            </span>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight"
              style={{ animation: "fadeIn 0.7s ease-out" }}
            >
              Scale Your Business{" "}
              <br className="hidden sm:inline" />
              <TypewriterHeadline />
            </h1>

            <p
              className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl"
              style={{ animation: "fadeIn 0.85s ease-out" }}
            >
              RoutePilot connects businesses with trusted international shipping lines, air cargo operators, and offshore BPO & IT outsourcing teams to simplify global growth.
            </p>

            <div
              className="flex flex-wrap gap-4 pt-2"
              style={{ animation: "fadeIn 1s ease-out" }}
            >
              <Link
                href="/quote"
                className="group inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-sky-500/25 hover:-translate-y-0.5 transition-all duration-300"
              >
                Enquire Now{" "}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-slate-900/90 hover:bg-slate-800 border border-slate-700 hover:border-sky-500/50 text-white font-semibold px-7 py-3.5 rounded-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                Explore Solutions
              </Link>
            </div>

            {/* Bottom Three Highlights */}
            <div className="pt-8 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="group">
                <p className="text-base font-extrabold text-white group-hover:text-sky-400 transition-colors">
                  Global Logistics
                </p>
                <p className="text-xs text-slate-400 mt-0.5">Air, Sea & Land Freight</p>
              </div>
              <div className="group">
                <p className="text-base font-extrabold text-sky-400">
                  Business Outsourcing
                </p>
                <p className="text-xs text-slate-400 mt-0.5">BPO & Back-Office Support</p>
              </div>
              <div className="group">
                <p className="text-base font-extrabold text-white group-hover:text-sky-400 transition-colors">
                  IT Solutions
                </p>
                <p className="text-xs text-slate-400 mt-0.5">Software & Digital Services</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Photo Showcase */}
          <div className="lg:col-span-6" style={{ animation: "fadeIn 0.9s ease-out" }}>
            <HeroShowcase />
          </div>
        </div>
      </section>

      {/* 2. CORE DIVISIONS */}
      <section className="py-18 sm:py-24 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-3xl">
            <p className="text-sky-600 text-xs font-bold uppercase tracking-widest">
              Core Business Verticals
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950">
              Three Integrated Pillars Powering International Growth
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Whether you are moving commercial cargo across continents or building high-efficiency offshore BPO and engineering teams in India, RoutePilot delivers end-to-end operational reliability.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {divisions.map((div, idx) => {
              const Icon = div.icon;
              return (
                <Reveal
                  key={div.title}
                  delay={idx * 120}
                  className="group bg-white rounded-3xl p-8 border border-slate-200 shadow-xs hover:shadow-xl hover:-translate-y-1.5 hover:border-sky-400 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-sky-50 group-hover:bg-sky-500 text-sky-600 group-hover:text-slate-950 flex items-center justify-center transition-colors duration-300">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        {div.badge}
                      </span>
                    </div>

                    <h3 className="text-xl font-extrabold text-slate-950">{div.title}</h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">{div.desc}</p>

                    <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5">
                      {div.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={div.href}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-600 hover:text-sky-700"
                    >
                      Explore Division <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      href="/quote"
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                    >
                      Enquire →
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE ROUTEPILOT */}
      <section className="py-18 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto">
            <p className="text-sky-600 text-xs font-bold uppercase tracking-widest">
              The RoutePilot Advantage
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950">
              Built for Speed, Compliance & Global Scale
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              We combine India-based operational efficiency with international service standards across every shipment and outsourcing engagement.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv, idx) => {
              const Icon = adv.icon;
              return (
                <Reveal
                  key={adv.title}
                  delay={idx * 100}
                  className="group p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-sky-400 hover:bg-white hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-slate-950 group-hover:bg-sky-500 text-sky-400 group-hover:text-slate-950 flex items-center justify-center mb-4 transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-950">{adv.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{adv.desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="py-18 sm:py-24 bg-[#060D1F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-sky-400 text-xs font-bold uppercase tracking-widest">
                Streamlined Execution
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold">
                How RoutePilot Works
              </h2>
            </div>
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 text-sm font-bold text-sky-400 hover:text-sky-300"
            >
              Start Your Enquiry <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item, idx) => (
              <Reveal
                key={item.step}
                delay={idx * 110}
                className="bg-slate-900/80 border border-slate-800 hover:border-sky-400/60 rounded-2xl p-6 space-y-3 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="inline-block text-xs font-extrabold tracking-widest text-sky-400 bg-sky-500/10 border border-sky-500/25 px-3 py-1 rounded-full">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES & GLOBAL REACH */}
      <section className="py-18 sm:py-24 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-sky-600 text-xs font-bold uppercase tracking-widest">
              <Award className="w-4 h-4" /> Industries & Global Corridors
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950">
              Serving High-Growth Sectors Across Global Markets
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              From Indian export hubs to North America, Europe, the Middle East, and Asia-Pacific—our logistics and outsourcing solutions adapt to your industry compliance and speed requirements.
            </p>
            <div className="pt-2">
              <Link
                href="/industries"
                className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-800 text-white text-sm font-bold px-6 py-3 rounded-xl transition"
              >
                View All Industries <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sectors.map((sec, idx) => {
              const Icon = sec.icon;
              return (
                <Reveal key={sec.name} delay={idx * 90}>
                  <Link
                    href="/industries"
                    className="group bg-white p-6 rounded-2xl border border-slate-200 hover:border-sky-400 hover:shadow-md hover:-translate-y-0.5 shadow-xs transition-all duration-300 flex items-center gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl bg-sky-50 group-hover:bg-sky-500 text-sky-600 group-hover:text-slate-950 flex items-center justify-center shrink-0 transition-colors duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-950 text-sm sm:text-base">{sec.name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">Logistics • BPO • IT Solutions</p>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA SECTION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="bg-[#060D1F] text-white rounded-3xl p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 shadow-2xl">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> Ready to Scale Globally?
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold">
                Partner with RoutePilot for Seamless Global Execution
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">
                Get a customized international freight quote or dedicated offshore BPO & IT outsourcing proposal today.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-7 py-3.5 rounded-xl transition"
              >
                Enquire Now <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="https://wa.me/916203728269"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold px-6 py-3.5 rounded-xl transition"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
