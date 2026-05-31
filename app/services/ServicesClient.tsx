"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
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
    title: "LED TV Repair",
    desc: "Complete LED panel repair and backlight driver calibration. Fixes for flickering screens, dark spots, and uniform light decay.",
    features: ["Panel Backlight Repair", "Light Strip Calibration", "Power Board Matching", "High Color Uniformity"],
    // Pricing removed; benefits will be displayed instead
    color: "from-blue-500 to-blue-600",
    popular: true,
    image: "/images/led_tv_repair.png"
  },
  {
    icon: Monitor,
    title: "OLED TV Repair",
    desc: "Specialized diagnostics and pixel calibration for high-end OLED and QLED screens. Fixing burn-in issues and subpixel failures.",
    features: ["OLED Pixel Calibration", "Burn-in Prevention Scan", "High Contrast Tuner", "Gamma Profile Matching"],
    // Pricing removed; benefits will be displayed instead
    color: "from-purple-500 to-purple-600",
    popular: false,
    image: "/images/oled_tv_repair.png"
  },
  {
    icon: Cpu,
    title: "Motherboard Repair",
    desc: "Advanced chip-level PCB diagnostics, micro-soldering, IC controller refitting, and trace splicing under magnification.",
    features: ["SMT Chip Soldering", "Logic board Refitting", "Trace Rebuilding", "EEPROM Firmware Flash"],
    // Pricing removed; benefits will be displayed instead
    color: "from-cyan-500 to-cyan-600",
    popular: false,
    image: "/images/motherboard_repair.png"
  },
  {
    icon: Tv,
    title: "Screen Replacement",
    desc: "Safe replacement of shattered, cracked, or completely dead display assemblies with factory-certified OEM modules.",
    features: ["OEM Screen Assemblies", "Dust-free Splicing", "Polarizer Re-alignment", "Color Calibration"],
    // Pricing removed; benefits will be displayed instead
    color: "from-emerald-500 to-emerald-600",
    popular: false,
    image: "/images/display_replacement.png"
  },
  {
    icon: Wrench,
    title: "Wall Mount Installation",
    desc: "Heavy-duty wall bracket mounting for flat screen Smart TVs. Includes secure calibrating, alignment, and hidden wiring routing.",
    features: ["Heavy Wall Brackets", "Level Alignment Check", "Concrete & Drywall Setup", "HDMI Cable Routing"],
    // Pricing removed; benefits will be displayed instead
    color: "from-amber-500 to-amber-600",
    popular: false,
    image: "/images/tv_wall_mount.png"
  },
  {
    icon: Shield,
    title: "Smart TV Software",
    desc: "Resolving Android TV boot loops, webOS/Tizen app crashes, and operating system reinstallations to resolve software locks.",
    features: ["Firmware Flashing", "OS Version Upgrade", "App Optimization", "WiFi Config & Setup"],
    // Pricing removed; benefits will be displayed instead
    color: "from-rose-500 to-rose-600",
    popular: false,
    image: "/images/smart_tv_repair.png"
  },
];

const addons = [
  { icon: Settings, title: "TV Calibration", desc: "Color, brightness, contrast optimization", benefit: "Included with repair" },
  { icon: Wifi, title: "Network Setup", desc: "WiFi, Ethernet, streaming device config", benefit: "Doorstep assistance" },
  { icon: Battery, title: "UPS Installation", desc: "Surge protector & UPS setup for TVs", benefit: "Genuine parts used" },
  { icon: HardDrive, title: "Data Recovery", desc: "USB recording & PVR data recovery", benefit: "Expert handling" },
];

export default function ServicesPage() {
  return (
    <div className="bg-premium-layered min-h-screen">
      <div className="floating-particles" />
      <div className="blur-blob blob-blue -top-64 -right-64" />
      <div className="blur-blob blob-purple bottom-0 -left-48" />

      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 bg-gray-900 text-white">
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
            Free inspection by Dinesh. Genuine spare parts. 90-day warranty on every repair. Contact us for a custom quote after diagnosis.
          </motion.p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding !pt-8 relative z-10" id="services-grid">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-2xl p-6 relative overflow-hidden group flex flex-col justify-between"
                id={`svc-${i}`}
              >
                <div>
                  {svc.popular && (
                    <div className="absolute top-4 right-4 z-20">
                      <span className="badge badge-amber text-[10px]">Most Popular</span>
                    </div>
                  )}

                  {/* Card Visual Image */}
                  <div className="relative w-full h-44 rounded-2xl overflow-hidden mb-4 border border-gray-700">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent" />
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${svc.color} flex items-center justify-center shrink-0`}>
                      <svc.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{svc.title}</h3>
                  </div>

                  <p className="text-sm text-gray-400 leading-relaxed mb-5">{svc.desc}</p>

                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {svc.features.map((feat, j) => (
                      <div key={j} className="flex items-center gap-1.5 text-xs text-gray-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-green-400 flex-shrink-0" />
                        {feat}
                      </div>
                    ))}
                  </div>
                  <ul className="list-disc list-inside text-sm text-gray-300 space-y-1">
                    <li>Free Inspection Available</li>
                    <li>Diagnosis After Inspection</li>
                    <li>Genuine Spare Parts</li>
                    <li>Same Day Service</li>
                    <li>Doorstep Support</li>
                    <li>Chip Level Repair</li>
                    <li>Warranty Available</li>
                    <li>Expert Consultation</li>
                  </ul>
                </div>

                <div className="border-t border-white/5 pt-4 flex items-end justify-between mt-auto">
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
      <section className="section-padding border-t border-white/5 relative z-10" id="addons">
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
                <span className="text-xs font-semibold text-green-400 bg-green-400/10 px-3 py-1 rounded-full">{addon.benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative z-10" id="services-cta">
        <div className="container-narrow text-center">
          <h2
            className="text-3xl font-extrabold text-white mb-4"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Not sure what you need?
          </h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            Book a free diagnostic and Dinesh will identify the issue and provide a
            transparent quote — no obligation.
          </p>
          <Link href="/book" className="btn-primary text-base inline-flex" id="services-book-btn">
            <span className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Get Free Diagnostic
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
