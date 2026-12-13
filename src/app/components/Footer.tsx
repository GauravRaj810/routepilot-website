import Link from "next/link";
import { Ship } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="bg-sky-600 text-white p-2 rounded-lg">
                <Ship className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold text-white">
                Route<span className="text-sky-400">Pilot</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              India’s Export, Import & International Shipping Partner. Connecting Indian manufacturers, traders, and SMEs with reliable global logistics networks.
            </p>
          </div>

          {/* Column 1: Company */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/about" className="hover:text-sky-400 transition">About Us</Link></li>
              <li><Link href="/about#vision" className="hover:text-sky-400 transition">Our Vision</Link></li>
              <li><Link href="/contact" className="hover:text-sky-400 transition">Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 2: Services */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/services#export" className="hover:text-sky-400 transition">Export Services</Link></li>
              <li><Link href="/services#import" className="hover:text-sky-400 transition">Import Services</Link></li>
              <li><Link href="/services#freight" className="hover:text-sky-400 transition">Air & Sea Freight</Link></li>
              <li><Link href="/services#freight" className="hover:text-sky-400 transition">Land & Courier</Link></li>
            </ul>
          </div>

          {/* Column 3: Partners & Trade */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Partners & Guides</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/quote#partner" className="hover:text-sky-400 transition">Become a Partner</Link></li>
              <li><Link href="/quote" className="hover:text-sky-400 transition">Request a Quote</Link></li>
              <li><a href="https://www.dgft.gov.in" target="_blank" rel="noreferrer" className="hover:text-sky-400 transition">DGFT India Portal</a></li>
              <li><a href="https://www.icegate.gov.in" target="_blank" rel="noreferrer" className="hover:text-sky-400 transition">ICEGATE Customs</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 gap-4">
          <p>© 2026 RoutePilot. All Rights Reserved.</p>
          <div className="flex gap-5">
            <Link href="/contact" className="hover:text-white">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-white">Terms & Conditions</Link>
            <Link href="/contact" className="hover:text-white">Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}