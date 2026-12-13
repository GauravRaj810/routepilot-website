import Link from "next/link";
import { Shield, Eye, Award, Globe, Users, Lightbulb } from "lucide-react";

export default function AboutPage() {
  const values = [
    { name: "Trust", desc: "Building transparent and dependable trade partnerships.", icon: Shield },
    { name: "Transparency", desc: "Clear communication and honest shipping coordination.", icon: Eye },
    { name: "Reliability", desc: "Consistent execution across air, sea, and land routes.", icon: Award },
    { name: "Global Connectivity", desc: "Linking Indian businesses to international markets.", icon: Globe },
    { name: "Customer Satisfaction", desc: "Dedicated support tailored to every shipment size.", icon: Users },
    { name: "Innovation", desc: "Simplifying logistics workflows through modern digital tools.", icon: Lightbulb },
  ];

  return (
    <div className="bg-slate-50">
      {/* Page Header */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sky-400 text-sm font-semibold uppercase tracking-wider">About RoutePilot</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold">Who We Are</h1>
          <p className="mt-4 max-w-3xl text-slate-300 text-lg leading-relaxed">
            RoutePilot is an India-based export-import and international shipping solutions company dedicated to helping Indian businesses connect with global markets.
          </p>
        </div>
      </section>

      {/* Main Story + Mission & Vision */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs">
          <h2 className="text-2xl font-bold text-slate-900">Simplifying Global Trade for Indian Businesses</h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            We aim to simplify international shipping by connecting exporters, importers, and businesses with suitable freight forwarders, shipping companies, and logistics service providers. Our approach focuses on accessibility, reliable partnerships, and efficient coordination across international supply chains.
          </p>
        </div>

        <div id="vision" className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-slate-200 border-t-4 border-t-sky-600">
            <h3 className="text-xl font-bold text-slate-900">Our Mission</h3>
            <p className="mt-3 text-slate-600 leading-relaxed">
              To empower Indian businesses to participate in global trade by simplifying export, import, and international shipping.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-slate-200 border-t-4 border-t-slate-900">
            <h3 className="text-xl font-bold text-slate-900">Our Vision</h3>
            <p className="mt-3 text-slate-600 leading-relaxed">
              To build a globally connected logistics network that makes international trade easier and more accessible for businesses of every size.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.name} className="bg-white p-6 rounded-xl border border-slate-200">
                  <div className="w-10 h-10 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-slate-900">{v.name}</h4>
                  <p className="mt-1 text-sm text-slate-600">{v.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center pt-4">
          <Link
            href="/quote"
            className="inline-block bg-sky-600 hover:bg-sky-700 text-white font-semibold px-7 py-3.5 rounded-lg transition"
          >
            Request a Shipping Quote
          </Link>
        </div>
      </section>
    </div>
  );
}