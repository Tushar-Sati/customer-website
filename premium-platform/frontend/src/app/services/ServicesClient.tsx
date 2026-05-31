"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Tv,
  Monitor,
  Cpu,
  Volume2,
  Wrench,
  Shield,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
  Settings,
  Wifi,
  Battery,
  HardDrive,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const services = [
  {
    icon: Tv,
    title: "LED/LCD TV Repair",
    desc: "Complete LED/LCD panel repair and replacement. Backlight fixing, T-Con board repair, motherboard diagnostics, power supply replacement.",
    features: ["Panel Replacement", "Backlight Repair", "Motherboard Fix", "Power Supply"],
    price: "₹499",
    priceNote: "Starting price • Diagnosis ₹199 (waived on repair)",
    color: "from-blue-500 to-blue-600",
    popular: true,
  },
  {
    icon: Monitor,
    title: "OLED/QLED Premium Repair",
    desc: "Specialized repair for premium displays. Samsung QLED, LG OLED, Sony BRAVIA XR — handled by factory-trained technicians only.",
    features: ["OLED Burn-In Fix", "Quantum Dot Panel", "HDR Calibration", "Color Profiling"],
    price: "₹999",
    priceNote: "Starting price • Premium parts warranty 120 days",
    color: "from-purple-500 to-purple-600",
    popular: false,
  },
  {
    icon: Cpu,
    title: "Smart TV Software",
    desc: "Android TV, Tizen, webOS, Google TV — we handle all platforms. App crashes, OS updates, factory resets, account setup.",
    features: ["OS Update/Reinstall", "App Fix", "WiFi Setup", "Account Recovery"],
    price: "₹299",
    priceNote: "Starting price • Remote support available",
    color: "from-cyan-500 to-cyan-600",
    popular: false,
  },
  {
    icon: Volume2,
    title: "Sound System Repair",
    desc: "Soundbar repair, home theatre calibration, speaker cone replacement. Dolby Atmos and DTS:X setup and optimization.",
    features: ["Speaker Repair", "Soundbar Fix", "Subwoofer Service", "Audio Calibration"],
    price: "₹399",
    priceNote: "Starting price • All brands supported",
    color: "from-emerald-500 to-emerald-600",
    popular: false,
  },
  {
    icon: Wrench,
    title: "Hardware & Ports",
    desc: "HDMI port repair, USB port replacement, IR sensor fix, remote control pairing, wall mount installation and adjustments.",
    features: ["HDMI Port Repair", "USB Fix", "Remote Setup", "Wall Mount"],
    price: "₹249",
    priceNote: "Starting price • On-site service",
    color: "from-amber-500 to-amber-600",
    popular: false,
  },
  {
    icon: Shield,
    title: "Annual Maintenance Plan",
    desc: "Preventive care program with bi-annual inspections, priority booking, extended warranty coverage, and exclusive discounts on parts.",
    features: ["2 Free Inspections/yr", "Priority Booking", "15% Off Parts", "Extended Warranty"],
    price: "₹1,999",
    priceNote: "Per year • Cancel anytime",
    color: "from-rose-500 to-rose-600",
    popular: false,
  },
];

const addons = [
  { icon: Settings, title: "TV Calibration", price: "₹499", desc: "Color, brightness, contrast optimization" },
  { icon: Wifi, title: "Network Setup", price: "₹299", desc: "WiFi, Ethernet, streaming device config" },
  { icon: Battery, title: "UPS Installation", price: "₹799", desc: "Surge protector & UPS setup for TVs" },
  { icon: HardDrive, title: "Data Recovery", price: "₹599", desc: "USB recording & PVR data recovery" },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="orb orb-blue w-[500px] h-[500px] -top-64 -right-64" />
        <div className="orb orb-purple w-[400px] h-[400px] bottom-0 -left-48" />

        <div className="container-narrow relative z-10 px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="badge badge-blue mb-4 inline-flex"
          >
            <Sparkles className="w-3 h-3" /> Our Services
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Precision Repairs,{" "}
            <span className="gradient-text">Every Screen</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto text-lg"
          >
            Transparent pricing. Genuine parts. 90-day warranty on every repair. Select a
            service below or contact us for a custom quote.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding !pt-8" id="services-grid">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-2xl p-6 relative overflow-hidden group"
                id={`svc-${i}`}
              >
                {svc.popular && (
                  <div className="absolute top-4 right-4">
                    <span className="badge badge-amber text-[10px]">Most Popular</span>
                  </div>
                )}

                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${svc.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}
                >
                  <svc.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">{svc.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed mb-5">{svc.desc}</p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {svc.features.map((feat, j) => (
                    <div key={j} className="flex items-center gap-1.5 text-xs text-gray-400">
                      <CheckCircle2 className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                      {feat}
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/5 pt-4 flex items-end justify-between">
                  <div>
                    <p className="text-2xl font-bold text-white">{svc.price}</p>
                    <p className="text-[11px] text-gray-500 mt-0.5">{svc.priceNote}</p>
                  </div>
                  <Link
                    href="/book"
                    className="flex items-center gap-1 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    Book <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Add-ons */}
      <section className="section-padding border-t border-white/5" id="addons">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-white mb-3"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Add-On Services
            </h2>
            <p className="text-gray-400">Enhance your repair with these extras</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {addons.map((addon, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-2xl p-5 text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                  <addon.icon className="w-6 h-6 text-blue-400" />
                </div>
                <h4 className="font-bold text-white mb-1">{addon.title}</h4>
                <p className="text-xs text-gray-500 mb-3">{addon.desc}</p>
                <p className="text-lg font-bold text-blue-400">{addon.price}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding" id="services-cta">
        <div className="container-narrow text-center">
          <h2
            className="text-3xl font-extrabold text-white mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Not sure what you need?
          </h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            Book a free diagnostic and our expert will identify the issue and provide a
            transparent quote — no obligation.
          </p>
          <Link href="/book" className="btn-primary text-base" id="services-book-btn">
            <span className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Get Free Diagnostic
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
