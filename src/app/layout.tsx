import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RoutePilotMascot from "./components/RoutePilotMascot";
import GlobalMotionLayer from "./components/GlobalMotionLayer";

export const metadata: Metadata = {
  title: "RoutePilot | Global Logistics, BPO & IT Outsourcing",
  description:
    "India-based global business solutions partner for International Logistics (Sea, Air & Land), BPO Operations, and IT Software Services.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-slate-900 antialiased">
        <GlobalMotionLayer />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <RoutePilotMascot />
      </body>
    </html>
  );
}
