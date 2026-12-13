"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { Lock, Trash2, RefreshCw, LogOut, Package, Handshake, Mail } from "lucide-react";

const ADMIN_PASSCODE = "2026";

export default function AdminDashboard() {
  const [authorized, setAuthorized] = useState(false);
  const [pin, setPin] = useState("");
  const [activeTab, setActiveTab] = useState<"quotes" | "partners" | "contacts">("quotes");
  const [loading, setLoading] = useState(false);

  const [quotes, setQuotes] = useState<any[]>([]);
  const [partners, setPartners] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);

  const fetchAllData = async () => {
    setLoading(true);
    const [qRes, pRes, cRes] = await Promise.all([
      supabase.from("quotes").select("*").order("created_at", { ascending: false }),
      supabase.from("partners").select("*").order("created_at", { ascending: false }),
      supabase.from("contacts").select("*").order("created_at", { ascending: false }),
    ]);

    if (qRes.data) setQuotes(qRes.data);
    if (pRes.data) setPartners(pRes.data);
    if (cRes.data) setContacts(cRes.data);
    setLoading(false);
  };

  useEffect(() => {
    if (authorized) {
      fetchAllData();
    }
  }, [authorized]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === ADMIN_PASSCODE) {
      setAuthorized(true);
    } else {
      alert("Invalid Admin Passcode!");
    }
  };

  const handleDelete = async (table: "quotes" | "partners" | "contacts", id: string) => {
    if (!confirm("Delete this record permanently?")) return;
    await supabase.from(table).delete().eq("id", id);
    fetchAllData();
  };

  if (!authorized) {
    return (
      <div className="min-h-[80vh] bg-[#060D1F] flex items-center justify-center px-4">
        <form
          onSubmit={handleLogin}
          className="bg-slate-900 border border-slate-800 p-8 rounded-3xl max-w-sm w-full text-center shadow-2xl"
        >
          <div className="w-12 h-12 rounded-2xl bg-sky-500/15 text-sky-400 flex items-center justify-center mx-auto mb-4">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-white">RoutePilot Admin Portal</h1>
          <p className="text-xs text-slate-400 mt-1">Enter your admin passcode to manage leads</p>
          <input
            type="password"
            placeholder="Enter Passcode"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            className="mt-5 w-full bg-slate-950 border border-slate-700 text-white text-center tracking-widest rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-500"
          />
          <button
            type="submit"
            className="mt-4 w-full bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold py-3 rounded-xl transition"
          >
            Unlock Dashboard
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="bg-[#060D1F] text-white p-6 rounded-2xl flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-extrabold">RoutePilot Lead Management</h1>
            <p className="text-xs text-slate-400 mt-0.5">Live database records from Supabase</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={fetchAllData}
              className="inline-flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-semibold px-4 py-2.5 rounded-xl transition"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
            </button>
            <button
              onClick={() => setAuthorized(false)}
              className="inline-flex items-center gap-1.5 bg-red-500/15 text-red-300 hover:bg-red-500/25 text-xs font-semibold px-4 py-2.5 rounded-xl transition"
            >
              <LogOut className="w-3.5 h-3.5" /> Lock
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={() => setActiveTab("quotes")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition ${
              activeTab === "quotes" ? "bg-sky-600 text-white" : "bg-white text-slate-700 border border-slate-200"
            }`}
          >
            <Package className="w-4 h-4" /> Quote & Outsourcing Leads ({quotes.length})
          </button>
          <button
            onClick={() => setActiveTab("partners")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition ${
              activeTab === "partners" ? "bg-sky-600 text-white" : "bg-white text-slate-700 border border-slate-200"
            }`}
          >
            <Handshake className="w-4 h-4" /> Partner Registrations ({partners.length})
          </button>
          <button
            onClick={() => setActiveTab("contacts")}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition ${
              activeTab === "contacts" ? "bg-sky-600 text-white" : "bg-white text-slate-700 border border-slate-200"
            }`}
          >
            <Mail className="w-4 h-4" /> Contact Messages ({contacts.length})
          </button>
        </div>

        {/* Quotes List */}
        {activeTab === "quotes" && (
          <div className="space-y-4">
            {quotes.length === 0 && <p className="text-slate-500 text-sm">No quote enquiries yet.</p>}
            {quotes.map((q) => (
              <div key={q.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="bg-sky-100 text-sky-800 text-xs font-bold px-2.5 py-0.5 rounded-full">{q.shipment_type}</span>
                    <span className="bg-slate-100 text-slate-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">{q.method}</span>
                    <span className="text-xs text-slate-400">{new Date(q.created_at).toLocaleString()}</span>
                  </div>
                  <p className="font-bold text-slate-900 text-base">
                    {q.company_name} — {q.contact_person} ({q.phone})
                  </p>
                  <p className="text-slate-600">
                    <strong>Route/Region:</strong> {q.origin_city}, {q.origin_country} → {q.dest_city}, {q.dest_country}
                  </p>
                  <p className="text-slate-600">
                    <strong>Scope/Cargo:</strong> {q.cargo_type} | <strong>Weight/Team:</strong> {q.weight} | <strong>Email:</strong> {q.email}
                  </p>
                  {q.notes && <p className="text-xs text-slate-500 bg-slate-50 p-2 rounded-lg">Notes: {q.notes}</p>}
                </div>
                <button
                  onClick={() => handleDelete("quotes", q.id)}
                  className="self-start text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Partners List */}
        {activeTab === "partners" && (
          <div className="space-y-4">
            {partners.length === 0 && <p className="text-slate-500 text-sm">No partner applications yet.</p>}
            {partners.map((p) => (
              <div key={p.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-1.5 text-sm">
                  <span className="text-xs text-slate-400">{new Date(p.created_at).toLocaleString()}</span>
                  <p className="font-bold text-slate-900 text-base">
                    {p.company_name} ({p.city}, {p.country})
                  </p>
                  <p className="text-slate-600">
                    <strong>Contact:</strong> {p.contact_person} | {p.phone} | {p.email}
                  </p>
                  <p className="text-slate-600">
                    <strong>Services:</strong> {p.services} | <strong>Countries:</strong> {p.operating_countries}
                  </p>
                </div>
                <button
                  onClick={() => handleDelete("partners", p.id)}
                  className="self-start text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Contacts List */}
        {activeTab === "contacts" && (
          <div className="space-y-4">
            {contacts.length === 0 && <p className="text-slate-500 text-sm">No contact messages yet.</p>}
            {contacts.map((c) => (
              <div key={c.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="bg-amber-100 text-amber-800 text-xs font-bold px-2.5 py-0.5 rounded-full">{c.type}</span>
                    <span className="text-xs text-slate-400">{new Date(c.created_at).toLocaleString()}</span>
                  </div>
                  <p className="font-bold text-slate-900">
                    {c.name} {c.company ? `(${c.company})` : ""} — {c.phone} | {c.email}
                  </p>
                  <p className="text-slate-700 bg-slate-50 p-3 rounded-xl">{c.message}</p>
                </div>
                <button
                  onClick={() => handleDelete("contacts", c.id)}
                  className="self-start text-red-500 hover:bg-red-50 p-2 rounded-lg transition"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}