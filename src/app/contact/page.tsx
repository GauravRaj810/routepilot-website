"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

const WHATSAPP_NUMBER = "919999999999";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    type: "Export / Import Enquiry",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `*CONTACT ENQUIRY - ROUTEPILOT*%0A%0A` +
      `*Name:* ${form.name}%0A` +
      `*Company:* ${form.company}%0A` +
      `*Email:* ${form.email} | Phone: ${form.phone}%0A` +
      `*Type:* ${form.type}%0A` +
      `*Message:* ${form.message}`;

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  return (
    <div className="bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">
            Let’s Connect Your Business to the World.
          </h1>
          <p className="mt-3 text-slate-600">
            Reach out to RoutePilot for export-import cargo coordination, shipping quotes, or logistics partnerships.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="bg-slate-900 text-white p-8 rounded-2xl space-y-6">
            <h2 className="text-xl font-bold">RoutePilot India</h2>
            <div className="space-y-4 text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>info@routepilotglobal.com</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>+91 99999 99999 (Phone & WhatsApp)</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>India Operations Office (Update Address)</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                <span>Mon – Sat: 9:30 AM – 6:30 PM IST</span>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-2 bg-white p-8 rounded-2xl border border-slate-200 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input required placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm" />
              <input placeholder="Company Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm" />
              <input required type="email" placeholder="Email Address *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm" />
              <input required placeholder="Phone Number *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm" />
            </div>
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm bg-white">
              <option>Export / Import Enquiry</option>
              <option>Shipping Quote Request</option>
              <option>Logistics Partnership</option>
              <option>General Support</option>
            </select>
            <textarea required rows={4} placeholder="Your Message *" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm" />
            <button type="submit" className="bg-sky-600 hover:bg-sky-700 text-white font-semibold px-6 py-3 rounded-lg inline-flex items-center gap-2 transition">
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}