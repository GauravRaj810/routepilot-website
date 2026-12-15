import Link from "next/link";
import { Factory, ShoppingBag, Cpu, Building2, Car, ArrowRight } from "lucide-react";

export default function IndustriesPage() {
  const industries = [
    {
      icon: Factory,
      title: "Manufacturing & Industrial",
      desc: "End-to-end raw material imports, finished machinery exports, customs clearance, and vendor supply-chain coordination.",
    },
    {
      icon: ShoppingBag,
      title: "E-Commerce, Retail & Textiles",
      desc: "Cross-border fulfilment, international courier shipments, catalog management, and 24/7 customer support teams.",
    },
    {
      icon: Cpu,
      title: "Technology, SaaS & Startups",
      desc: "Dedicated offshore software developers, QA engineers, cloud operations, and technical helpdesk outsourcing.",
    },
    {
      icon: Building2,
      title: "BFSI, Healthcare & Enterprise",
      desc: "Secure back-office data processing, KPO analytics, billing support, and compliance-ready digital workflows.",
    },
    {
      icon: Car,
      title: "Automotive & Engineering",
      desc: "Time-critical air freight, FCL/LCL sea cargo, and spare-parts distribution across global trade corridors.",
    },
  ];

  return (
    <div className="bg-slate-100">
      <section className="bg-[#060D1F] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sky-400 text-xs font-bold uppercase tracking-widest">Sectors We Serve</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold">Industries</h1>
          <p className="mt-3 text-slate-300 max-w-2xl text-sm sm:text-base">
            Tailored global logistics, BPO operations, and IT solutions engineered for high-growth industries worldwide.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {industries.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="bg-white p-7 rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-[#060D1F] text-white rounded-3xl p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-extrabold">Need an Industry-Specific Solution?</h2>
            <p className="text-sm text-slate-300 mt-1">Talk to our logistics and outsourcing specialists today.</p>
          </div>
          <Link
            href="/quote"
            className="inline-flex items-center gap-2 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold px-6 py-3.5 rounded-xl transition"
          >
            Enquire Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
