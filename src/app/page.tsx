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
    <div className="bg-white">
      {/* 1. HERO SECTION */}
      <section className="bg-[#060D1F] text-white py-16 sm:py-24 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-widest bg-sky-500/10 border border-sky-500/30 px-3.5 py-1.5 rounded-full">
              <Globe2 className="w-3.5 h-3.5" /> Global Logistics, Export-Import & Outsourcing Partner
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
              Scale Your Business{" "}
              <span className="text-sky-400">Globally with Confidence.</span>
            </h1>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
              RoutePilot connects businesses with trusted international shipping lines, air cargo operators, and offshore BPO & IT outsourcing teams to simplify global growth.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/quote"
                className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-7 py-3.5 rounded-xl shadow-lg shadow-sky-500/20 transition"
              >
                Enquire Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold px-7 py-3.5 rounded-xl transition"
              >
                Explore Solutions
              </Link>
            </div>

            {/* Bottom Three Highlights (Client Approved) */}
            <div className="pt-8 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <p className="text-base font-extrabold text-white">Global Logistics</p>
                <p className="text-xs text-slate-400 mt-0.5">Air, Sea & Land Freight</p>
              </div>
              <div>
                <p className="text-base font-extrabold text-sky-400">Business Outsourcing</p>
                <p className="text-xs text-slate-400 mt-0.5">BPO & Back-Office Support</p>
              </div>
              <div>
                <p className="text-base font-extrabold text-white">IT Solutions</p>
                <p className="text-xs text-slate-400 mt-0.5">Software & Digital Services</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Photo Showcase */}
          <div className="lg:col-span-6">
            <HeroShowcase />
          </div>
        </div>
      </section>

      {/* 2. CORE DIVISIONS (DETAILED 3-PILLAR SECTION) */}
      <section className="py-18 sm:py-24 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sky-600 text-xs font-bold uppercase tracking-widest">
              Core Business Verticals
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950">
              Three Integrated Pillars Powering International Growth
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
              Whether you are moving commercial cargo across continents or building high-efficiency offshore BPO and engineering teams in India, RoutePilot delivers end-to-end operational reliability.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {divisions.map((div) => {
              const Icon = div.icon;
              return (
                <div
                  key={div.title}
                  className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xs hover:shadow-lg transition flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center">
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
                      Explore Division <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      href="/quote"
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900"
                    >
                      Enquire →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. WHY CHOOSE ROUTEPILOT */}
      <section className="py-18 sm:py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sky-600 text-xs font-bold uppercase tracking-widest">
              The RoutePilot Advantage
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950">
              Built for Speed, Compliance & Global Scale
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              We combine India-based operational efficiency with international service standards across every shipment and outsourcing engagement.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-sky-300 transition"
                >
                  <div className="w-11 h-11 rounded-xl bg-slate-950 text-sky-400 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-950">{adv.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{adv.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS (4-STEP WORKFLOW) */}
      <section className="py-18 sm:py-24 bg-[#060D1F] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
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
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((item) => (
              <div
                key={item.step}
                className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3"
              >
                <span className="inline-block text-xs font-extrabold tracking-widest text-sky-400 bg-sky-500/10 border border-sky-500/25 px-3 py-1 rounded-full">
                  STEP {item.step}
                </span>
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES & GLOBAL REACH PREVIEW */}
      <section className="py-18 sm:py-24 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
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
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sectors.map((sec) => {
              const Icon = sec.icon;
              return (
                <Link
                  key={sec.name}
                  href="/industries"
                  className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-sky-400 shadow-xs transition flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-950 text-sm sm:text-base">{sec.name}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Logistics • BPO • IT Solutions</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FINAL CTA SECTION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#060D1F] text-white rounded-3xl p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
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
          </div>
        </div>
      </section>
    </div>
  );
}
