"use client";

import { useState } from "react";
import { Send, Handshake, ShieldCheck } from "lucide-react";

const WHATSAPP_NUMBER = "919999999999";

export default function QuoteAndPartnerPage() {
  const [quote, setQuote] = useState({
    shipmentType: "Export from India",
    originCountry: "India",
    originCity: "",
    destCountry: "",
    destCity: "",
    method: "Sea Freight (FCL / LCL)",
    cargoType: "",
    weight: "",
    dimensions: "",
    packages: "",
    shipmentDate: "",
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    gst: "",
    notes: "",
  });

  const [partner, setPartner] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    country: "India",
    city: "",
    services: "",
    operatingCountries: "",
    website: "",
    regDetails: "",
    message: "",
  });

  const inputClass =
    "w-full bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 rounded-xl px-4 py-3 text-sm outline-none transition";

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      `*NEW ENQUIRY - ROUTEPILOT*%0A%0A` +
      `*Type:* ${quote.shipmentType}%0A` +
      `*Route / Region:* ${quote.originCity}, ${quote.originCountry} ➡️ ${quote.destCity}, ${quote.destCountry}%0A` +
      `*Mode / Division:* ${quote.method}%0A` +
      `*Scope / Cargo:* ${quote.cargoType} | Weight/Seats: ${quote.weight} | Pkgs: ${quote.packages || "N/A"}%0A` +
      `*Dimensions:* ${quote.dimensions || "N/A"} | Target Date: ${quote.shipmentDate || "Flexible"}%0A%0A` +
      `*Company:* ${quote.companyName}%0A` +
      `*Contact:* ${quote.contactPerson} (${quote.phone})%0A` +
      `*Email:* ${quote.email}%0A` +
      `*GST:* ${quote.gst || "N/A"}%0A` +
      `*Notes:* ${quote.notes || "None"}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  const handlePartnerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text =
      `*NEW PARTNER REGISTRATION - ROUTEPILOT*%0A%0A` +
      `*Company:* ${partner.companyName}%0A` +
      `*Representative:* ${partner.contactPerson}%0A` +
      `*Phone:* ${partner.phone} | Email: ${partner.email}%0A` +
      `*Location:* ${partner.city}, ${partner.country}%0A` +
      `*Services:* ${partner.services}%0A` +
      `*Countries Served:* ${partner.operatingCountries}%0A` +
      `*Website:* ${partner.website || "N/A"}%0A` +
      `*Registration:* ${partner.regDetails || "N/A"}%0A` +
      `*Message:* ${partner.message || "None"}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  return (
    <div className="bg-slate-100">
      {/* Modern Dark Header */}
      <section className="bg-[#060D1F] text-white py-14 border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-1.5 text-sky-400 text-xs font-bold uppercase tracking-widest bg-sky-500/10 border border-sky-500/30 px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5" /> Fast & Transparent Coordination
          </span>
          <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold">
            Get a Quote or Join as a Partner
          </h1>
          <p className="mt-3 text-slate-300 text-sm sm:text-base max-w-2xl mx-auto">
            Submit your international shipment or BPO/IT outsourcing requirements, or register your company in the RoutePilot global network.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-14">
        {/* Form 1: Request a Quote / Outsourcing Proposal */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/60 overflow-hidden">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-6 sm:px-10 py-6 text-white">
            <h2 className="text-xl sm:text-2xl font-bold">Request a Quote / Proposal</h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Fill in your shipping or outsourcing details to receive tailored global solutions.
            </p>
          </div>

          <form onSubmit={handleQuoteSubmit} className="p-6 sm:p-10 space-y-7">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-sky-600 mb-2">
                Step 1: Enquiry Category
              </label>
              <select
                value={quote.shipmentType}
                onChange={(e) => setQuote({ ...quote, shipmentType: e.target.value })}
                className={inputClass}
              >
                <option>Export from India</option>
                <option>Import into India</option>
                <option>Domestic Transportation</option>
                <option>International Courier</option>
                <option>BPO, IT & Global Outsourcing</option>
              </select>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-3">
                Step 2: Shipment / Project Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input required placeholder="Origin Country *" value={quote.originCountry} onChange={(e) => setQuote({ ...quote, originCountry: e.target.value })} className={inputClass} />
                <input required placeholder="Origin City / Location *" value={quote.originCity} onChange={(e) => setQuote({ ...quote, originCity: e.target.value })} className={inputClass} />
                <input required placeholder="Destination / Client Country *" value={quote.destCountry} onChange={(e) => setQuote({ ...quote, destCountry: e.target.value })} className={inputClass} />
                <input required placeholder="Destination / Client City *" value={quote.destCity} onChange={(e) => setQuote({ ...quote, destCity: e.target.value })} className={inputClass} />
                <select value={quote.method} onChange={(e) => setQuote({ ...quote, method: e.target.value })} className={inputClass}>
                  <option>Air Freight</option>
                  <option>Sea Freight (FCL / LCL)</option>
                  <option>Land Freight</option>
                  <option>International Courier</option>
                  <option>BPO / Customer Support</option>
                  <option>IT & Software Outsourcing</option>
                  <option>Back-Office / KPO Operations</option>
                </select>
                <input required placeholder="Cargo Type / Service Scope *" value={quote.cargoType} onChange={(e) => setQuote({ ...quote, cargoType: e.target.value })} className={inputClass} />
                <input required placeholder="Total Weight (kg) / Team Size *" value={quote.weight} onChange={(e) => setQuote({ ...quote, weight: e.target.value })} className={inputClass} />
                <input placeholder="Dimensions (L x W x H) / Shift Hours" value={quote.dimensions} onChange={(e) => setQuote({ ...quote, dimensions: e.target.value })} className={inputClass} />
                <input placeholder="Number of Packages (If Cargo)" value={quote.packages} onChange={(e) => setQuote({ ...quote, packages: e.target.value })} className={inputClass} />
                <input type="date" value={quote.shipmentDate} onChange={(e) => setQuote({ ...quote, shipmentDate: e.target.value })} className={inputClass} />
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-3">
                Step 3: Customer Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input required placeholder="Company Name *" value={quote.companyName} onChange={(e) => setQuote({ ...quote, companyName: e.target.value })} className={inputClass} />
                <input required placeholder="Contact Person *" value={quote.contactPerson} onChange={(e) => setQuote({ ...quote, contactPerson: e.target.value })} className={inputClass} />
                <input required type="email" placeholder="Business Email *" value={quote.email} onChange={(e) => setQuote({ ...quote, email: e.target.value })} className={inputClass} />
                <input required placeholder="Phone / WhatsApp Number *" value={quote.phone} onChange={(e) => setQuote({ ...quote, phone: e.target.value })} className={inputClass} />
                <input placeholder="GST Number (Optional)" value={quote.gst} onChange={(e) => setQuote({ ...quote, gst: e.target.value })} className={`${inputClass} sm:col-span-2`} />
                <textarea rows={3} placeholder="Cargo Description or Outsourcing Requirements" value={quote.notes} onChange={(e) => setQuote({ ...quote, notes: e.target.value })} className={`${inputClass} sm:col-span-2`} />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 transition"
            >
              <Send className="w-4 h-4" /> Submit Enquiry
            </button>
          </form>
        </div>

        {/* Form 2: Partner Registration */}
        <div id="partner" className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/60 overflow-hidden">
          <div className="bg-gradient-to-r from-[#060D1F] to-slate-900 px-6 sm:px-10 py-6 text-white">
            <div className="flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-wider">
              <Handshake className="w-4 h-4" /> Global Partner Network
            </div>
            <h2 className="mt-1 text-xl sm:text-2xl font-bold">Partner Registration Form</h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Freight forwarders, shipping lines, air cargo operators, transporters, and BPO/IT delivery partners can register below.
            </p>
          </div>

          <form onSubmit={handlePartnerSubmit} className="p-6 sm:p-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input required placeholder="Company Name *" value={partner.companyName} onChange={(e) => setPartner({ ...partner, companyName: e.target.value })} className={inputClass} />
            <input required placeholder="Contact Person *" value={partner.contactPerson} onChange={(e) => setPartner({ ...partner, contactPerson: e.target.value })} className={inputClass} />
            <input required type="email" placeholder="Business Email *" value={partner.email} onChange={(e) => setPartner({ ...partner, email: e.target.value })} className={inputClass} />
            <input required placeholder="Phone Number *" value={partner.phone} onChange={(e) => setPartner({ ...partner, phone: e.target.value })} className={inputClass} />
            <input required placeholder="Country *" value={partner.country} onChange={(e) => setPartner({ ...partner, country: e.target.value })} className={inputClass} />
            <input required placeholder="Operating City *" value={partner.city} onChange={(e) => setPartner({ ...partner, city: e.target.value })} className={inputClass} />
            <input required placeholder="Services (Air / Sea / Land / BPO / IT) *" value={partner.services} onChange={(e) => setPartner({ ...partner, services: e.target.value })} className={inputClass} />
            <input required placeholder="Operating Countries Served *" value={partner.operatingCountries} onChange={(e) => setPartner({ ...partner, operatingCountries: e.target.value })} className={inputClass} />
            <input placeholder="Company Website" value={partner.website} onChange={(e) => setPartner({ ...partner, website: e.target.value })} className={inputClass} />
            <input placeholder="Business Registration / GST / IATA Details" value={partner.regDetails} onChange={(e) => setPartner({ ...partner, regDetails: e.target.value })} className={inputClass} />
            <textarea rows={3} placeholder="Additional Information" value={partner.message} onChange={(e) => setPartner({ ...partner, message: e.target.value })} className={`${inputClass} sm:col-span-2`} />
            <button
              type="submit"
              className="sm:col-span-2 bg-slate-950 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-lg transition"
            >
              Submit Partner Registration
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}