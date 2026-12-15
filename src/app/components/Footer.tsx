import Link from "next/link";
import { Compass, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#060D1F] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <div className="w-9 h-9 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <span className="text-xl font-extrabold">
              Route<span className="text-sky-400">Pilot</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-slate-400 leading-relaxed">
            Global business solutions combining international freight logistics, BPO operations, and IT outsourcing from India to global markets.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
          <ul className="space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-sky-400 transition">About Us</Link></li>
            <li><Link href="/services" className="hover:text-sky-400 transition">Services</Link></li>
            <li><Link href="/industries" className="hover:text-sky-400 transition">Industries</Link></li>
            <li><Link href="/quote" className="hover:text-sky-400 transition">Enquire Now</Link></li>
            <li><Link href="/contact" className="hover:text-sky-400 transition">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Core Divisions</h4>
          <ul className="space-y-2.5 text-sm text-slate-400">
            <li>International Logistics (Sea, Air & Land)</li>
            <li>BPO & Back-Office Support</li>
            <li>IT & Software Outsourcing</li>
            <li>Global Partner Network</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-sky-400 shrink-0" />
              <a href="tel:+916203728269" className="hover:text-white">+91 62037 28269</a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-sky-400 shrink-0" />
              <span>info@routepilotglobal.com</span>
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <span>India — Pan-India & Global Operations</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800/80 py-5 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} RoutePilot Global. All rights reserved.
      </div>
    </footer>
  );
}
