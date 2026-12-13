import Link from "next/link";
import { Plane, Ship, Truck, CheckCircle2, ArrowUpRight, ArrowDownLeft } from "lucide-react";

export default function ServicesPage() {
  const exportServices = [
    "International Export Shipping",
    "Air Export Cargo",
    "Sea Export Cargo",
    "Land Freight Coordination",
    "International Courier",
    "Commercial Cargo Transportation",
    "Export Documentation Coordination",
    "Door-to-Door Shipping Options (where available)",
  ];

  const importServices = [
    "International Import Shipping",
    "Air Import Cargo",
    "Sea Import Cargo",
    "Land Freight Coordination",
    "Commercial Cargo Transportation",
    "International Courier",
    "Import Shipment Coordination",
    "Documentation Support Coordination",
  ];

  const industries = [
    { name: "Agriculture", detail: "Agricultural export shipping" },
    { name: "Textile", detail: "Fabric and garment shipping" },
    { name: "Manufacturing", detail: "Industrial cargo" },
    { name: "Engineering", detail: "Machinery and equipment" },
    { name: "FMCG", detail: "Commercial product transportation" },
    { name: "Electronics", detail: "Electronics cargo" },
    { name: "Handicrafts", detail: "International parcel and cargo" },
    { name: "E-commerce", detail: "International parcel shipping" },
    { name: "Wholesale", detail: "Bulk commercial cargo" },
  ];

  return (
    <div className="bg-slate-50">
      {/* Header */}
      <section className="bg-[#060D1F] text-white py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sky-400 text-sm font-semibold uppercase tracking-wider">lauda mera</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold">Export, Import & Shipping Solutions</h1>
          <p className="mt-4 max-w-3xl text-slate-300 text-lg">
            Comprehensive air, sea, and land cargo coordination tailored for Indian exporters, importers, and growing enterprises.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
        {/* Export & Import Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Export Card */}
          <div id="export" className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center gap-3 text-sky-600 font-semibold text-sm uppercase">
              <ArrowUpRight className="w-5 h-5" /> Export Services
            </div>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              Take Your Indian Business to Global Markets
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Connecting Indian manufacturers, agricultural, textile, engineering, and handicraft exporters with international shipping partners.
            </p>
            <ul className="mt-6 space-y-2.5">
              {exportServices.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> {item}
                </li>
              ))}
            </ul>
            <Link
              href="/quote"
              className="mt-6 inline-block bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
            >
              Get Export Quote
            </Link>
          </div>

          {/* Import Card */}
          <div id="import" className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center gap-3 text-sky-600 font-semibold text-sm uppercase">
              <ArrowDownLeft className="w-5 h-5" /> Import Services
            </div>
            <h2 className="mt-2 text-2xl font-bold text-slate-900">
              Simplifying International Imports into India
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Supporting Indian wholesalers, retailers, manufacturers, and e-commerce brands with smooth inbound cargo coordination.
            </p>
            <ul className="mt-6 space-y-2.5">
              {importServices.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0" /> {item}
                </li>
              ))}
            </ul>
            <Link
              href="/quote"
              className="mt-6 inline-block bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition"
            >
              Get Import Quote
            </Link>
          </div>
        </div>

        {/* Transportation Modes */}
        <div id="freight">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">
            International Transportation Modes
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <Plane className="w-8 h-8 text-sky-600 mb-3" />
              <h3 className="text-lg font-bold text-slate-900">Air Freight</h3>
              <p className="mt-2 text-sm text-slate-600">
                Best for urgent shipments, small commercial cargo, high-value goods, and time-sensitive deliveries.
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <Ship className="w-8 h-8 text-sky-600 mb-3" />
              <h3 className="text-lg font-bold text-slate-900">Sea Freight (FCL & LCL)</h3>
              <p className="mt-2 text-sm text-slate-600">
                Cost-effective ocean freight for bulk trade, supporting both Full Container Load (FCL) and Less than Container Load (LCL).
              </p>
            </div>
            <div className="bg-white p-6 rounded-xl border border-slate-200">
              <Truck className="w-8 h-8 text-sky-600 mb-3" />
              <h3 className="text-lg font-bold text-slate-900">Land Freight & Courier</h3>
              <p className="mt-2 text-sm text-slate-600">
                Domestic port-to-warehouse transport, cross-border road cargo, and global express parcel courier.
              </p>
            </div>
          </div>
        </div>

        {/* Industries We Serve (9 Industries - Clean 3x3 Grid) */}
        <div>
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Industries We Serve</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {industries.map((ind) => (
              <div key={ind.name} className="bg-white p-5 rounded-xl border border-slate-200 hover:border-sky-400 transition">
                <h4 className="font-bold text-slate-900 text-base">{ind.name}</h4>
                <p className="text-xs text-slate-500 mt-1">{ind.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}