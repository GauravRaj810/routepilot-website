"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Send, Handshake, ShieldCheck, CheckCircle2, Loader2 } from "lucide-react";

const WHATSAPP_NUMBER = "916203728269";

export default function QuoteAndPartnerPage() {
  const [quoteLoading, setQuoteLoading] = useState(false);
  const [quoteSuccess, setQuoteSuccess] = useState(false);

  const [partnerLoading, setPartnerLoading] = useState(false);
  const [partnerSuccess, setPartnerSuccess] = useState(false);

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

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteLoading(true);
    setQuoteSuccess(false);

    const { error } = await supabase.from("quotes").insert([
      {
        shipment_type: quote.shipmentType,
        origin_country: quote.originCountry,
        origin_city: quote.originCity,
        dest_country: quote.destCountry,
        dest_city: quote.destCity,
        method: quote.method,
        cargo_type: quote.cargoType,
        weight: quote.weight,
        dimensions: quote.dimensions,
        packages: quote.packages,
        shipment_date: quote.shipmentDate,
        company_name: quote.companyName,
        contact_person: quote.contactPerson,
        email: quote.email,
        phone: quote.phone,
        gst: quote.gst,
        notes: quote.notes,
      },
    ]);

    setQuoteLoading(false);

    if (error) {
      alert("Submission error: " + error.message);
      return;
    }

    setQuoteSuccess(true);
    setQuote({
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
  };

  const handlePartnerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPartnerLoading(true);
    setPartnerSuccess(false);

    const { error } = await supabase.from("partners").insert([
      {
        company_name: partner.companyName,
        contact_person: partner.contactPerson,
        email: partner.email,
        phone: partner.phone,
        country: partner.country,
        city: partner.city,
        services: partner.services,
        operating_countries: partner.operatingCountries,
        website: partner.website,
        reg_details: partner.regDetails,
        message: partner.message,
      },
    ]);

    setPartnerLoading(false);

    if (error) {
      alert("Partner registration error: " + error.message);
      return;
    }

    setPartnerSuccess(true);
    setPartner({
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
  };

  return (
    <div className="bg-slate-100">
      {/* Header */}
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
        {/* Form 1: Request a Quote / Proposal */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/60 overflow-hidden">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-6 sm:px-10 py-6 text-white">
            <h2 className="text-xl sm:text-2xl font-bold">Request a Quote / Proposal</h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Fill in your shipping or outsourcing details to receive tailored global solutions.
            </p>
          </div>

          <form onSubmit={handleQuoteSubmit} className="p-6 sm:p-10 space-y-7">
            {quoteSuccess && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-2xl flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  <div>
                    <p className="font-bold text-sm">Enquiry Submitted Successfully!</p>
                    <p className="text-xs text-emerald-700">Our global coordination team has received your request and will contact you shortly.</p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi%20RoutePilot,%20I%20just%20submitted%20an%20enquiry%20on%20your%20website.`}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3.5 py-2 rounded-lg"
                >
                  Chat on WhatsApp
                </a>
              </div>
            )}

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
              disabled={quoteLoading}
              className="w-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 disabled:opacity-60 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 transition"
            >
              {quoteLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-4 h-4" />}
              {quoteLoading ? "Submitting..." : "Submit Enquiry"}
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
            {partnerSuccess && (
              <div className="sm:col-span-2 bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-2xl flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <p className="font-bold text-sm">Partner Application Received!</p>
                  <p className="text-xs text-emerald-700">Thank you for registering with RoutePilot. Our partnership team will review your profile.</p>
                </div>
              </div>
            )}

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
              disabled={partnerLoading}
              className="sm:col-span-2 bg-slate-950 hover:bg-slate-800 disabled:opacity-60 text-white font-bold py-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2"
            >
              {partnerLoading && <Loader2 className="w-5 h-5 animate-spin" />}
              {partnerLoading ? "Registering..." : "Submit Partner Registration"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
