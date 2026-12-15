import Link from "next/link";
import { Ship, Headphones, Laptop, ArrowRight, Globe2, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero Banner */}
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

            {/* Bottom Three Highlights (Equal importance to all 3 verticals) */}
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

          {/* Right Column: 3-Service Banner Card */}
          <div className="lg:col-span-6">
            <div className="bg-white text-slate-900 rounded-3xl p-7 sm:p-9 shadow-2xl border border-slate-200">
              <div className="border-b border-slate-100 pb-4">
                <p className="text-lg font-extrabold tracking-tight text-slate-950">ROUTEPILOT</p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mt-0.5">
                  GLOBAL BUSINESS SOLUTIONS
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-b border-slate-100">
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                    <Ship className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-extrabold tracking-wide text-slate-950">LOGISTICS</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Export, Import & Freight</p>
                </div>

                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-extrabold tracking-wide text-slate-950">BPO</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Back Office & Support</p>
                </div>

                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                    <Laptop className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-extrabold tracking-wide text-slate-950">IT SERVICES</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">Software & Digital Solutions</p>
                </div>
              </div>

              <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="text-sm sm:text-base font-bold text-slate-900">
                    India-Based Operations → Global Business Support
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Serving businesses across international markets.
                  </p>
                </div>
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-1 text-xs font-bold text-sky-600 hover:text-sky-700 shrink-0"
                >
                  Enquire Now <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Overview */}
      <section className="py-16 sm:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-sky-600 text-xs font-bold uppercase tracking-widest">What We Deliver</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-950">
              Three Integrated Global Divisions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
              <Ship className="w-8 h-8 text-sky-600 mb-4" />
              <h3 className="text-xl font-bold text-slate-900">International Logistics</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Sea freight (FCL/LCL), air cargo, land transport, and export-import customs coordination across major global ports.
              </p>
              <Link href="/services" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-sky-600">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
              <Headphones className="w-8 h-8 text-sky-600 mb-4" />
              <h3 className="text-xl font-bold text-slate-900">BPO & Back-Office Support</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                24/7 inbound/outbound customer support, order processing, data management, and scalable offshore operations.
              </p>
              <Link href="/services" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-sky-600">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xs">
              <Laptop className="w-8 h-8 text-sky-600 mb-4" />
              <h3 className="text-xl font-bold text-slate-900">IT & Software Services</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Custom web and software development, dedicated remote tech teams, cloud support, and digital transformation.
              </p>
              <Link href="/services" className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-sky-600">
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#060D1F] text-white rounded-3xl p-8 sm:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> Ready to Get Started?
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold">
                Partner with RoutePilot for Seamless Global Execution
              </h2>
              <p className="text-slate-300 text-sm sm:text-base">
                Request a tailored freight quote or offshore BPO/IT outsourcing proposal today.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/quote"
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-7 py-3.5 rounded-xl transition"
              >
                Enquire Now
              </Link>
              <Link
                href="/contact"
                className="bg-slate-800 hover:bg-slate-700 text-white font-semibold px-7 py-3.5 rounded-xl transition"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
