"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Shield,
  Clock,
  Award,
  Star,
  Tv,
  Wrench,
  Zap,
  CheckCircle2,
  PhoneCall,
  Users,
  MapPin,
  Sparkles,
  Monitor,
  Cpu,
  ChevronRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─── Animation Variants ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ─── Data ─── */
const services = [
  {
    icon: Tv,
    title: "LED/LCD TV Repair",
    desc: "Complete LED panel repair and backlight fixes for all smart television models.",
    benefit: "Free Inspection",
    color: "from-blue-500 to-blue-600",
    image: "/images/led_tv_repair.png"
  },
  {
    icon: Monitor,
    title: "OLED/QLED Repair",
    desc: "Specialized burn-in fixes and panel diagnostics for high-end displays.",
    benefit: "Genuine Parts",
    color: "from-purple-500 to-purple-600",
    image: "/images/oled_tv_repair.png"
  },
  {
    icon: Cpu,
    title: "Motherboard Repair",
    desc: "Advanced chip-level PCB diagnostics, micro-soldering, circuit bridge wiring.",
    benefit: "Chip Level Repair",
    color: "from-cyan-500 to-cyan-600",
    image: "/images/motherboard_repair.png"
  },
  {
    icon: Tv,
    title: "Screen Replacement",
    desc: "Replacements of shattered and dead-pixel screen assemblies using OEM parts.",
    benefit: "OEM Parts Used",
    color: "from-emerald-500 to-emerald-600",
    image: "/images/display_replacement.png"
  },
  {
    icon: Wrench,
    title: "Wall Mount Installation",
    desc: "Secure heavy flat-screen wall bracket mounting and display calibration.",
    benefit: "Same Day Service",
    color: "from-amber-500 to-amber-600",
    image: "/images/tv_wall_mount.png"
  },
  {
    icon: Shield,
    title: "Smart TV Software",
    desc: "Operating system reinstallations, freezing application repairs, and logo freeze fixes.",
    benefit: "Doorstep Support",
    color: "from-rose-500 to-rose-600",
    image: "/images/smart_tv_repair.png"
  },
];

const brands = [
  "Samsung", "Sony", "LG", "TCL", "Panasonic", "OnePlus", "MI", "Vu", "Toshiba", "Philips"
];

const process = [
  { step: "01", title: "Book Online", desc: "Schedule via our website or call. Pick your time slot.", icon: PhoneCall },
  { step: "02", title: "Diagnosis", desc: "Certified tech inspects your device with a transparent report.", icon: Zap },
  { step: "03", title: "Expert Repair", desc: "Repair with genuine parts. Real-time status updates.", icon: Wrench },
  { step: "04", title: "Quality Check", desc: "Multi-point QC before handover. 90-day warranty activated.", icon: CheckCircle2 },
];

const stats = [
  { value: "5,000+", label: "TVs Repaired" },
  { value: "5.0★", label: "Google Rating" },
  { value: "129+", label: "Reviews" },
  { value: "Same Day", label: "Service" },
];

const testimonials = [
  {
    name: "Priya Sharma",
    location: "Ghaziabad, UP",
    rating: 5,
    text: "My Samsung QLED had a dead zone. Dinesh fixed it the same day with a genuine panel. Absolutely professional service!",
    avatar: "PS",
  },
  {
    name: "Rahul Verma",
    location: "Vaishali, Ghaziabad",
    rating: 5,
    text: "The booking was seamless, Dinesh arrived on time, and my LG OLED looks brand new. Highly recommend!",
    avatar: "RV",
  },
  {
    name: "Ananya Gupta",
    location: "Indirapuram, Ghaziabad",
    rating: 5,
    text: "The brand service center said it would take weeks. Dinesh repaired my Sony Bravia the same day with a genuine part. Incredible service!",
    avatar: "AG",
  },
];

const faqs = [
  {
    q: "What brands do you service?",
    a: "We service all major brands including Samsung, LG, Sony, OnePlus, Mi/Xiaomi, TCL, Panasonic, Philips, Toshiba, Hisense, Vu, and Realme TVs.",
  },
  {
    q: "Do you provide a warranty on repairs?",
    a: "Yes! Every repair comes with a 90-day warranty covering parts and labor. Annual maintenance plans include extended warranty coverage.",
  },
  {
    q: "How quickly can you service my TV?",
    a: "Most repairs are completed same-day. For panel replacements requiring parts, we typically complete within 2-3 business days.",
  },
  {
    q: "Do you offer doorstep service?",
    a: "Absolutely. Dinesh provides doorstep service across Ghaziabad, Noida, and Delhi NCR — fully equipped. No need to transport heavy TVs.",
  },
  {
    q: "What is your pricing model?",
    a: "We offer free inspection and provide a transparent quote after diagnosis. Pricing varies based on the TV model, issue, and parts required. No hidden charges ever.",
  },
];

export default function HomePage() {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  // Before & After slider state
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [activeComparison, setActiveComparison] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    setRotateX(-y / 15);
    setRotateY(x / 15);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const handleMove = (clientX: number, containerRect: DOMRect) => {
    const x = clientX - containerRect.left;
    const percentage = Math.max(0, Math.min(100, (x / containerRect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const container = e.currentTarget.getBoundingClientRect();
    if (e.touches[0]) {
      handleMove(e.touches[0].clientX, container);
    }
  };

  const handleMouseMoveSlider = (e: React.MouseEvent) => {
    if (e.buttons === 1 || isDragging) {
      const container = e.currentTarget.getBoundingClientRect();
      handleMove(e.clientX, container);
    }
  };

  const comparisons = [
    {
      id: "screen",
      label: "Broken Screen",
      desc: "Shattered Smart TV LED display assembly replacement",
      before: "/images/cracked_tv_before.png",
      after: "/images/repaired_tv_after.png",
      beforeLabel: "Shattered Panel",
      afterLabel: "New OEM Panel"
    },
    {
      id: "display",
      label: "No Display / Black Screen",
      desc: "Completely dark screen backlight driver board repair",
      before: "/images/display_replacement.png",
      after: "/images/oled_tv_repair.png",
      beforeLabel: "No Backlight Output",
      afterLabel: "Calibrated Screen"
    },
    {
      id: "power",
      label: "Power Board Fault",
      desc: "Blown capacitors on power supply board (SMPS) chip-level repair",
      before: "/images/service_center.png",
      after: "/images/hero_tv_repair.png",
      beforeLabel: "Dead Board Diagnostics",
      afterLabel: "Active Working Display"
    }
  ];

  const galleryItems = [
    { title: "Shattered LED Screen Replacement", category: "Screen Replacement", img: "/images/display_replacement.png", size: "col-span-1 row-span-1" },
    { title: "OLED Panel Color Calibration", category: "Display Fix", img: "/images/oled_tv_repair.png", size: "col-span-1 md:col-span-2 row-span-1" },
    { title: "Advanced PCB Chip-Level Repair", category: "Motherboard Repair", img: "/images/motherboard_repair.png", size: "col-span-1 row-span-1" },
    { title: "Samsung Backlight Strip Replacement", category: "Display Fix", img: "/images/led_tv_repair.png", size: "col-span-1 row-span-1" },
    { title: "SMPS Power Supply Diagnostics", category: "Power Supply Repair", img: "/images/service_center.png", size: "col-span-1 md:col-span-2 row-span-1" },
    { title: "Android Smart TV Bootloop Fix", category: "Smart TV Repair", img: "/images/smart_tv_repair.png", size: "col-span-1 row-span-1" }
  ];

  const galleryCategories = ["All", "Screen Replacement", "Motherboard Repair", "Power Supply Repair", "Display Fix", "Smart TV Repair"];

  const filteredGalleryItems = activeCategory === "All"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <div className="bg-premium-layered">
      <div className="floating-particles" />
      <div className="blur-blob blob-blue top-[-200px] right-[-200px]" />
      <div className="blur-blob blob-purple bottom-[-100px] left-[-200px]" />
      <div className="blur-blob blob-cyan top-[30%] left-[50%]" />

      <Navbar />

      {/* ═══════════════════════════════════════════════════════════
          HERO SECTION (COMPLETE TV REPAIR COPOSITION REPLACEMENT)
          ═══════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden" id="hero">
        <div className="container-narrow relative z-10 px-6 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left — Copy */}
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.div custom={0} variants={fadeUp} className="mb-6">
                <span className="badge badge-blue">
                  <Sparkles className="w-3 h-3 mr-1" />
                  #1 Professional TV Repair in Ghaziabad
                </span>
              </motion.div>

              <motion.h1
                custom={1}
                variants={fadeUp}
                className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                <span className="text-white">Professional</span>
                <br />
                <span className="gradient-text">TV Repair</span>
                <br />
                <span className="text-white">Experts.</span>
              </motion.h1>

              <motion.p
                custom={2}
                variants={fadeUp}
                className="text-lg text-gray-400 max-w-lg mb-8 leading-relaxed font-sans"
              >
                Ghaziabad's leading chip-level diagnostic service for Samsung, Sony, LG, and Smart TVs. Direct doorstep service by Dinesh. Genuine parts with a 90-day warranty.
              </motion.p>

              <motion.div custom={3} variants={fadeUp} className="flex flex-wrap gap-4 mb-12">
                <Link href="/book" className="btn-primary text-base" id="hero-book-btn">
                  <span className="flex items-center gap-2">
                    Book a Repair
                    <ArrowRight className="w-5 h-5" />
                  </span>
                </Link>
                <Link href="/services" className="btn-secondary text-base" id="hero-services-btn">
                  <span className="flex items-center gap-2">
                    Explore Services
                    <ChevronRight className="w-5 h-5" />
                  </span>
                </Link>
              </motion.div>

              {/* Trust indicators */}
              <motion.div custom={4} variants={fadeUp} className="flex flex-wrap gap-6">
                {[
                  { icon: Shield, text: "90-Day Warranty" },
                  { icon: Clock, text: "Same-Day Service" },
                  { icon: Award, text: "Certified Tech" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-500 font-sans">
                    <item.icon className="w-4 h-4 text-blue-400" />
                    {item.text}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — Layered TV Repair Visual Composition */}
            <div className="relative w-full h-[500px] hidden lg:flex items-center justify-center">
              {/* Decorative ambient glows */}
              <div className="absolute -left-12 -top-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse pointer-events-none" />
              <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse pointer-events-none" />

              {/* Main TV Repair Workspace Frame */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative w-[85%] h-[380px] rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,102,255,0.15)] bg-slate-900 overflow-hidden group"
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                  transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* 4K Smart TV Frame Overlay Effect */}
                <div className="absolute inset-0 border-[6px] border-slate-950 rounded-3xl z-20 pointer-events-none" />
                
                {/* Visual Image */}
                <div className="relative w-full h-full">
                  <Image
                    src="/images/hero_tv_repair.png"
                    alt="Dinesh Electronics TV repair engineer diagnostics workspace showing motherboards, panels and soldering tools"
                    fill
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-60 z-10" />
                  <div className="absolute inset-0 bg-blue-900/10 mix-blend-overlay" />
                </div>

                {/* PCB LED pixel overlay grid */}
                <div className="absolute inset-0 bg-led-pixel pointer-events-none z-10" />
              </motion.div>

              {/* FLOATING INFORMATION CARDS */}
              {/* 1. Same Day Repair */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="absolute top-12 left-0 z-30"
              >
                <motion.div
                  className="glass px-4 py-2.5 rounded-xl border border-white/15 flex items-center gap-2.5 shadow-lg shadow-black/40"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold leading-none font-syne">Same Day Repair</p>
                    <p className="text-[9px] text-gray-400 mt-0.5 font-sans">Most fixes in 2 hours</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* 2. Chip Level Repair */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6, type: 'spring' }}
                className="absolute top-6 right-0 z-30"
              >
                <motion.div
                  className="glass px-4 py-2.5 rounded-xl border border-white/15 flex items-center gap-2.5 shadow-lg shadow-black/40"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold leading-none font-syne">Chip Level Repair</p>
                    <p className="text-[9px] text-gray-400 mt-0.5 font-sans">IC & Board Micro-soldering</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* 3. Genuine Parts */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, type: 'spring' }}
                className="absolute bottom-16 left-2 z-30"
              >
                <motion.div
                  className="glass px-4 py-2.5 rounded-xl border border-white/15 flex items-center gap-2.5 shadow-lg shadow-black/40"
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-7 h-7 rounded-lg bg-green-500/20 text-green-400 flex items-center justify-center shrink-0">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold leading-none font-syne">Genuine OEM Parts</p>
                    <p className="text-[9px] text-gray-400 mt-0.5 font-sans">100% brand sourced</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* 4. 90-Day Warranty */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, type: 'spring' }}
                className="absolute bottom-10 right-4 z-30"
              >
                <motion.div
                  className="glass px-4 py-2.5 rounded-xl border border-white/15 flex items-center gap-2.5 shadow-lg shadow-black/40"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-7 h-7 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold leading-none font-syne">90-Day Warranty</p>
                    <p className="text-[9px] text-gray-400 mt-0.5 font-sans">Full parts & labor coverage</p>
                  </div>
                </motion.div>
              </motion.div>

              {/* 5. Doorstep Service */}
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, type: 'spring' }}
                className="absolute right-[-10px] top-[40%] z-30"
              >
                <motion.div
                  className="glass px-4 py-2.5 rounded-xl border border-white/15 flex items-center gap-2.5 shadow-lg shadow-black/40"
                  animate={{ x: [0, -4, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-white text-xs font-bold leading-none font-syne">Doorstep Service</p>
                    <p className="text-[9px] text-gray-400 mt-0.5 font-sans">Ghaziabad & Delhi NCR</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          STATS BAR
          ═══════════════════════════════════════════════════════════ */}
      <section className="relative border-y border-white/5 bg-black/25" id="stats">
        <div className="container-narrow px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl sm:text-4xl font-extrabold gradient-text-brand mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                  {stat.value}
                </p>
                <p className="text-sm text-gray-500 font-sans">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SERVICES GRID (ENHANCED WITH VISUAL IMAGERY ON EVERY CARD)
          ═══════════════════════════════════════════════════════════ */}
      <section className="section-padding relative" id="services-preview">
        <div className="container-narrow">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.span custom={0} variants={fadeUp} className="badge badge-blue mb-4 inline-flex">
              <Wrench className="w-3 h-3 mr-1" />
              Our Services
            </motion.span>
            <motion.h2
              custom={1}
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Expert Repairs for <span className="gradient-text">Every Screen</span>
            </motion.h2>
            <motion.p custom={2} variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto font-sans">
              From a simple remote fix to complex OLED panel replacements — Dinesh handles it all with precision and genuine parts.
            </motion.p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-2xl p-6 group cursor-pointer flex flex-col justify-between"
                id={`service-card-${i}`}
              >
                <div>
                  {/* Card Visual Image */}
                  <div className="relative w-full h-40 rounded-xl overflow-hidden mb-4 border border-white/10 bg-slate-950">
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-60" />
                  </div>

                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${svc.color} flex items-center justify-center shrink-0`}>
                      <svc.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-base font-bold text-white font-syne">{svc.title}</h3>
                  </div>
                  <p className="text-xs text-gray-400 mb-4 leading-relaxed font-sans">{svc.desc}</p>
                </div>
                <div className="flex items-center justify-between mt-auto pt-2 border-t border-white/5">
                  <span className="text-xs font-semibold text-green-400 bg-green-400/10 px-2 py-1 rounded-full">{svc.benefit}</span>
                  <ArrowRight className="w-4 h-4 text-gray-600 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/services" className="btn-secondary" id="services-view-all">
              <span className="flex items-center gap-2">
                View All Services
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          ADVANCED CHIP LEVEL REPAIR SECTION (NEW SECTION)
          ═══════════════════════════════════════════════════════════ */}
      <section className="section-padding relative border-t border-white/5 bg-slate-950/20 overflow-hidden" id="chip-level-repair">
        <div className="absolute inset-0 bg-led-pixel pointer-events-none opacity-40" />
        <div className="container-narrow relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left side: Motherboard Diagnostics Image */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden border border-white/10 group aspect-video bg-slate-900"
            >
              <Image 
                src="/images/motherboard_repair.png" 
                alt="Chip level motherboard circuit repair by Dinesh" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="badge badge-blue mb-2">Workbench Diagnostics</span>
                <p className="text-white text-xs font-bold font-mono">Dinesh Electronics Lab Ghaziabad</p>
              </div>
            </motion.div>

            {/* Right side: Chip-Level Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="badge badge-blue mb-4">
                <Cpu className="w-3 h-3 mr-1" /> Laboratory Precision
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6 font-syne leading-tight">
                Advanced <span className="gradient-text-brand">Chip Level</span> PCB Repair
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed font-sans">
                Unlike local mechanics who rely on expensive and unnecessary motherboard replacements, we diagnose and replace individual component failures. Dinesh uses diagnostic microscopes and micro-soldering stations to repair circuitry directly, saving you up to 60% on repair costs.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-slate-900/40 p-5 rounded-2xl border border-white/5 hover:border-blue-500/20 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <h4 className="text-white font-bold text-sm mb-1.5 font-syne">SMT & IC Solder</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">Replacing faulty logic ICs, micro-controllers, and EEPROM chips with precision.</p>
                </div>
                
                <div className="bg-slate-900/40 p-5 rounded-2xl border border-white/5 hover:border-cyan-500/20 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center mb-3">
                    <Wrench className="w-4 h-4" />
                  </div>
                  <h4 className="text-white font-bold text-sm mb-1.5 font-syne">Trace Splicing</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">Rebuilding microscopic copper PCB traces damaged due to burnouts or corrosion.</p>
                </div>

                <div className="bg-slate-900/40 p-5 rounded-2xl border border-white/5 hover:border-purple-500/20 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/20 text-purple-400 flex items-center justify-center mb-3">
                    <Zap className="w-4 h-4" />
                  </div>
                  <h4 className="text-white font-bold text-sm mb-1.5 font-syne">Voltage Impedance</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">Tracing power rail shorts and verifying resistance tolerances across capacitors.</p>
                </div>

                <div className="bg-slate-900/40 p-5 rounded-2xl border border-white/5 hover:border-amber-500/20 transition-colors">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3">
                    <Shield className="w-4 h-4" />
                  </div>
                  <h4 className="text-white font-bold text-sm mb-1.5 font-syne">EEPROM Flashing</h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans font-sans">Fixing reboot loops, brand logo freezing, and OS software bugs at storage level.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          TV REPAIR GALLERY SECTION (FILTERED MASONRY & LIGHTBOX)
          ═══════════════════════════════════════════════════════════ */}
      <section className="section-padding relative border-t border-white/5 bg-black/10" id="gallery">
        <div className="container-narrow">
          <div className="text-center mb-10">
            <span className="badge badge-blue mb-4 inline-flex">
              <Sparkles className="w-3 h-3 mr-1" /> Workshop Gallery
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
              Recent <span className="gradient-text">Repair Work</span>
            </h2>
            <p className="text-gray-400 max-w-xl mx-auto font-sans">
              Inspect actual repair jobs completed by Dinesh. Click on any card to view the high-resolution diagnostic photo.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                    : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]"
          >
            <AnimatePresence mode="popLayout">
              {filteredGalleryItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={item.title}
                  onClick={() => setLightboxImage(item.img)}
                  className={`relative rounded-2xl overflow-hidden cursor-pointer group border border-white/10 ${item.size}`}
                >
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-70 group-hover:opacity-85 transition-opacity" />
                  <div className="absolute bottom-6 left-6 right-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-blue-400">{item.category}</span>
                    <h3 className="text-base font-bold text-white mt-0.5 font-syne">{item.title}</h3>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImage(null)}
              className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            >
              <button 
                onClick={() => setLightboxImage(null)}
                className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 p-3 rounded-full backdrop-blur-md transition-colors"
              >
                ✕
              </button>
              <div className="relative max-w-4xl max-h-[85vh] aspect-video w-full">
                <Image
                  src={lightboxImage}
                  alt="Dinesh Electronics TV Repair high-resolution diagnostic photo"
                  fill
                  className="object-contain rounded-lg"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          BEFORE & AFTER SECTION (ENHANCED WITH SCENARIO TABS)
          ═══════════════════════════════════════════════════════════ */}
      <section className="section-padding relative border-t border-white/5" id="before-after">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Wording & Tabs */}
            <div>
              <span className="badge badge-amber mb-4 inline-flex">
                <Wrench className="w-3 h-3 mr-1" /> Quality Guarantee
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6" style={{ fontFamily: "'Syne', sans-serif" }}>
                Before &amp; After <span className="gradient-text-warm">Repairs</span>
              </h2>
              
              {/* Scenario Tab Selectors */}
              <div className="flex flex-wrap gap-2 mb-6">
                {comparisons.map((comp, idx) => (
                  <button
                    key={comp.id}
                    onClick={() => {
                      setActiveComparison(idx);
                      setSliderPosition(50);
                    }}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                      activeComparison === idx 
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20' 
                        : 'bg-white/5 text-gray-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {comp.label}
                  </button>
                ))}
              </div>

              <p className="text-gray-400 mb-6 leading-relaxed font-sans min-h-[48px]">
                {comparisons[activeComparison].desc}
              </p>

              <div className="space-y-4 text-sm text-gray-300 font-sans">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>Shattered and faulty screens repaired using genuine panels</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>Calibrated for original color, HDR performance &amp; contrast</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>90-day warranty coverage activated automatically</span>
                </div>
              </div>
            </div>

            {/* Right Column: Comparison Slider */}
            <div 
              className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl select-none cursor-ew-resize bg-slate-900"
              onMouseMove={handleMouseMoveSlider}
              onTouchMove={handleTouchMove}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
            >
              {/* After Image (Background) */}
              <div className="absolute inset-0">
                <Image
                  src={comparisons[activeComparison].after}
                  alt={comparisons[activeComparison].desc}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-4 right-4 bg-black/60 text-white text-[10px] px-2.5 py-1.5 rounded-md font-bold uppercase tracking-wider border border-white/10 backdrop-blur z-20 font-syne">
                  {comparisons[activeComparison].afterLabel}
                </div>
              </div>

              {/* Before Image (Overlay Width-controlled) */}
              <div 
                className="absolute inset-y-0 left-0 overflow-hidden z-10"
                style={{ width: `${sliderPosition}%` }}
              >
                {/* We render image full-size and use parent width-control to clip it */}
                <div className="absolute inset-0 w-[100vw] h-full" style={{ width: '100%', minWidth: '400px' }}>
                  <Image
                    src={comparisons[activeComparison].before}
                    alt={comparisons[activeComparison].desc}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute top-4 left-4 bg-black/60 text-white text-[10px] px-2.5 py-1.5 rounded-md font-bold uppercase tracking-wider border border-white/10 backdrop-blur z-20 font-syne">
                  {comparisons[activeComparison].beforeLabel}
                </div>
              </div>

              {/* Drag handle line */}
              <div 
                className="absolute inset-y-0 w-1 bg-white hover:bg-blue-400 cursor-ew-resize z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border border-gray-200 shadow-xl flex items-center justify-center text-gray-800 font-bold text-sm">
                  ↔
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          HOME VISIT SECTION (DOORSTEP SERVICE)
          ═══════════════════════════════════════════════════════════ */}
      <section className="section-padding relative border-t border-white/5 overflow-hidden bg-black/10" id="doorstep-service">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column: Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="badge badge-amber mb-4">
                <MapPin className="w-3 h-3 mr-1" /> Hassle-Free Process
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6 font-syne leading-tight">
                Professional <span className="gradient-text-warm">Doorstep TV Service</span>
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed font-sans">
                No need to take down, pack, and transport your heavy television. Dinesh brings all required diagnostic tools, testing cards, and spare components directly to your living room. 90% of backlight issues, sound issues, and software updates are diagnosed and completed on-site.
              </p>

              <div className="space-y-4 font-sans">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                    1
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base font-syne">On-Site Diagnosis</h4>
                    <p className="text-sm text-gray-400">Dinesh inspects motherboard circuits, panel inputs, and backlight voltages in your presence.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                    2
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base font-syne">Instant Quotes & Spares</h4>
                    <p className="text-sm text-gray-400">Receive a transparent cost estimate based on genuine manufacturer OEM components.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0 mt-1 font-bold text-sm">
                    3
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base font-syne">Safe Repair & Setup</h4>
                    <p className="text-sm text-gray-400">Repairs are performed with protective screen mats. Clean re-installation and color testing included.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Home Service Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative rounded-3xl overflow-hidden border border-white/10 group aspect-video bg-slate-900"
            >
              <Image 
                src="/images/home_service_visit.png" 
                alt="Doorstep TV diagnosis and screen repair by Dinesh" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="badge badge-amber mb-2">Same-day Home Visit</span>
                <p className="text-white text-xs font-bold font-mono">Professional TV service engineer at Ghaziabad home</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          WORKSHOP SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="section-padding relative border-t border-white/5 overflow-hidden" id="workshop">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column: Workshop Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative rounded-3xl overflow-hidden border border-white/10 group aspect-video bg-slate-900 lg:order-first order-last"
            >
              <Image 
                src="/images/service_center.png" 
                alt="State-of-the-art TV repair bench and testing station" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="badge badge-blue mb-2">Certified Repair Lab</span>
                <p className="text-white text-xs font-bold font-mono">Dinesh Electronics Workshop, Balaji Enclave</p>
              </div>
            </motion.div>

            {/* Right Column: Details */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <span className="badge badge-blue mb-4">
                <Wrench className="w-3 h-3 mr-1" /> Controlled Environment
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6 font-syne leading-tight">
                State-of-the-Art <span className="gradient-text font-syne">TV Service Lab</span>
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed font-sans">
                For delicate chip level motherboard repairs and display panel bonding that cannot be completed in home conditions, we operate a fully equipped service station. Our workbench features professional hot air soldering stations, multi-channel oscilloscopes, dynamic backlight testing modules, and screen dust-extraction chambers to guarantee factory-grade results.
              </p>

              <div className="grid grid-cols-2 gap-6 font-sans">
                <div>
                  <h4 className="text-white font-bold text-base mb-1 font-syne">Dust-Free Workbench</h4>
                  <p className="text-xs text-gray-500">Specially ventilated assembly benches to ensure absolutely zero dust layers behind panel replacements.</p>
                </div>
                <div>
                  <h4 className="text-white font-bold text-base mb-1 font-syne">Precision Instruments</h4>
                  <p className="text-xs text-gray-500">Using logic analyzers and thermal cameras to identify hidden short-circuits instantly.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          BRANDS SECTION (WE REPAIR ALL MAJOR BRANDS)
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-20 border-y border-white/5 bg-black/30" id="brands">
        <div className="container-narrow px-6">
          <p className="text-center text-xs font-bold text-blue-400 uppercase tracking-widest mb-4 font-mono">
            Direct Service &amp; Spares
          </p>
          <h2 className="text-center text-3xl font-extrabold text-white mb-10 font-syne">
            We Repair All <span className="gradient-text">Major Brands</span>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {brands.map((brand, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="px-6 py-5 rounded-2xl bg-slate-900/40 border border-white/10 hover:border-blue-500/30 hover:bg-blue-500/5 hover:scale-105 transition-all duration-300 flex items-center justify-center font-syne font-bold text-white tracking-widest shadow-lg shadow-black/20 text-xs sm:text-sm"
              >
                {brand}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          HOW IT WORKS
          ═══════════════════════════════════════════════════════════ */}
      <section className="section-padding relative" id="process">
        <div className="container-narrow">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.span custom={0} variants={fadeUp} className="badge badge-green mb-4 inline-flex">
              <Zap className="w-3 h-3 mr-1" />
              How It Works
            </motion.span>
            <motion.h2
              custom={1}
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Four Steps to a <span className="gradient-text">Perfect Fix</span>
            </motion.h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative text-center"
              >
                {/* Connector line */}
                {i < process.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[60%] w-[80%] h-px bg-gradient-to-r from-white/10 to-transparent" />
                )}
                <div className="w-20 h-20 rounded-2xl glass-card flex items-center justify-center mx-auto mb-5">
                  <step.icon className="w-8 h-8 text-blue-400" />
                </div>
                <span className="text-xs font-mono text-blue-400/50 mb-2 block">{step.step}</span>
                <h3 className="text-lg font-bold text-white mb-2 font-syne">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed font-sans">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          TESTIMONIALS
          ═══════════════════════════════════════════════════════════ */}
      <section className="section-padding relative border-t border-white/5 bg-black/10" id="testimonials">
        <div className="container-narrow">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.span custom={0} variants={fadeUp} className="badge badge-amber mb-4 inline-flex">
              <Star className="w-3 h-3 mr-1" />
              Reviews
            </motion.span>
            <motion.h2
              custom={1}
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              What Our <span className="gradient-text-warm">Customers Say</span>
            </motion.h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6"
                id={`testimonial-${i}`}
              >
                <div className="flex items-center gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 font-sans">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-sm font-bold text-white font-syne">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white font-syne">{review.name}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1 font-sans">
                      <MapPin className="w-3 h-3" />
                      {review.location}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          FAQ
          ═══════════════════════════════════════════════════════════ */}
      <section className="section-padding relative" id="faq">
        <div className="container-narrow max-w-3xl">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-white mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </motion.div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.details
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-card rounded-xl group"
                id={`faq-${i}`}
              >
                <summary className="px-6 py-4 cursor-pointer list-none flex items-center justify-between text-white font-medium hover:text-blue-400 transition-colors font-syne">
                  {faq.q}
                  <ChevronRight className="w-5 h-5 text-gray-500 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="px-6 pb-4 text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4 font-sans">
                  {faq.a}
                </div>
              </motion.details>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          CTA SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="section-padding relative" id="cta">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800" />
            <div className="absolute inset-0 grid-pattern opacity-20" />
            <div className="orb orb-cyan w-80 h-80 -top-40 -right-40 !opacity-30" />

            <div className="relative z-10 text-center py-16 px-6 sm:py-20">
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 font-syne"
              >
                Ready to Fix Your Screen?
              </h2>
              <p className="text-blue-100 max-w-xl mx-auto mb-8 text-lg font-sans">
                Book now and get a same-day diagnostic. No hidden fees, no surprises — just expert repair with a 90-day warranty by Dinesh.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-colors text-base shadow-xl font-syne"
                  id="cta-book-btn"
                >
                  <Sparkles className="w-5 h-5" />
                  Book a Repair Now
                </Link>
                <a
                  href="tel:+919899147254"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20 text-base font-syne"
                  id="cta-call-btn"
                >
                  <PhoneCall className="w-5 h-5" />
                  Call Us Now
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
