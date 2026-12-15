"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { Mail, Phone, MapPin, MessageCircle, Send, CheckCircle2, Loader2 } from "lucide-react";

const WHATSAPP_NUMBER = "916203728269";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    type: "Export Inquiry",
    message: "",
  });

  const inputClass =
    "w-full bg-white text-slate-900 placeholder:text-slate-400 border border-slate-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 rounded-xl px-4 py-3 text-sm outline-none transition";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    const { error } = await supabase.from("contacts").insert([
      {
        name: form.name,
        company: form.company,
        email: form.email,
        phone: form.phone,
        type: form.type,
        message: form.message,
      },
    ]);

    setLoading(false);

    if (error) {
      alert("Error sending message: " + error.message);
      return;
    }

    setSuccess(true);
    setForm({
      name: "",
      company: "",
      email: "",
      phone: "",
      type: "Export Inquiry",
      message: "",
    });
  };

  return (
    <div className="bg-slate-100">
      <section className="bg-[#060D1F] text-white py-14 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sky-400 text-xs font-bold uppercase tracking-widest">Get in Touch</p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold">Contact RoutePilot</h1>
          <p className="mt-3 text-slate-300 max-w-2xl text-sm sm:text-base">
            Have an export-import shipment, BPO/IT outsourcing requirement, or partnership inquiry? Reach out directly.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <Mail className="w-6 h-6 text-sky-600 mb-2" />
            <h3 className="font-bold text-slate-900">Email</h3>
            <p className="text-sm text-slate-600 mt-1">info@routepilotglobal.com</p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <Phone className="w-6 h-6 text-sky-600 mb-2" />
            <h3 className="font-bold text-slate-900">Phone / WhatsApp</h3>
            <p className="text-sm text-slate-600 mt-1">+91 62037 28269</p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 rounded-lg transition"
            >
              <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
            </a>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <MapPin className="w-6 h-6 text-sky-600 mb-2" />
            <h3 className="font-bold text-slate-900">Office Location</h3>
            <p className="text-sm text-slate-600 mt-1">India â€” Pan-India & Global Operations</p>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-6 sm:p-10 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/60">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Send Us a Message</h2>

          {success && (
            <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 rounded-2xl flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
              <div>
                <p className="font-bold text-sm">Message Sent Successfully!</p>
                <p className="text-xs text-emerald-700">We have received your message and will respond shortly.</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input required placeholder="Full Name *" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputClass} />
            <input placeholder="Company Name" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className={inputClass} />
            <input required type="email" placeholder="Email Address *" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className={inputClass} />
            <input required placeholder="Phone Number *" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className={inputClass} />
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className={`${inputClass} sm:col-span-2`}>
              <option>Export Inquiry</option>
              <option>Import Inquiry</option>
              <option>BPO / IT Outsourcing Inquiry</option>
              <option>Partner Inquiry</option>
              <option>General Inquiry</option>
            </select>
            <textarea required rows={4} placeholder="Your Message *" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputClass} sm:col-span-2`} />
            <button
              type="submit"
              disabled={loading}
              className="sm:col-span-2 bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 disabled:opacity-60 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-sky-500/25 transition"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
