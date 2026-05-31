"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  Heart,
  Target,
  Shield,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  MapPin,
  Phone,
  Wrench,
  Cpu,
  Monitor,
  Zap,
  Award,
  Clock,
  Users,
  Star,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const values = [
  {
    icon: Heart,
    title: "Customer First",
    desc: "Every decision starts with the customer. Transparent pricing, honest diagnostics, and no unnecessary repairs — ever.",
  },
  {
    icon: Target,
    title: "Precision Engineering",
    desc: "Chip-level expertise with years of hands-on experience. Every repair is executed with surgical precision using professional-grade tools.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    desc: "Staying updated with the latest display technologies — from standard LED to advanced QLED and OLED panels.",
  },
  {
    icon: Shield,
    title: "Trust & Transparency",
    desc: "Real-time updates, clear explanations of every repair, and genuine OEM parts — you always know what's happening with your TV.",
  },
];

const expertise = [
  { icon: Monitor, title: "LED/LCD Panel Repair", desc: "Backlight issues, dead pixels, panel replacement" },
  { icon: Cpu, title: "Chip Level Repair", desc: "Motherboard, T-CON board, power supply IC repair" },
  { icon: Zap, title: "Power Supply Repair", desc: "No power, intermittent power, voltage regulation" },
  { icon: Wrench, title: "OLED/QLED Specialist", desc: "Burn-in fixes, color calibration, premium panel work" },
];

const milestones = [
  { icon: Wrench, val: "5,000+", label: "TVs Repaired" },
  { icon: Star, val: "5.0", label: "Google Rating (129 reviews)" },
  { icon: Clock, val: "Same Day", label: "Service Available" },
  { icon: Users, val: "4,500+", label: "Happy Customers" },
];

export default function AboutPage() {
  return (
    <div className="bg-premium-layered min-h-screen">
      <div className="floating-particles" />
      <div className="blur-blob blob-purple -top-64 -left-64" />
      <div className="blur-blob blob-blue bottom-0 -right-48" />

      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="container-narrow relative z-10 px-6">
          <div className="max-w-3xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="badge badge-blue mb-4 inline-flex"
            >
              <Sparkles className="w-3 h-3" /> About Dinesh Electronics
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Expert TV Repair,
              <br />
              <span className="gradient-text">Delivered with Care.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-gray-400 leading-relaxed max-w-2xl"
            >
              I&apos;m Dinesh — a professional TV repair engineer specializing in LED, LCD, OLED,
              and QLED repairs at the chip level. With years of hands-on experience and thousands
              of successful repairs, I bring expert service directly to your doorstep in
              Ghaziabad and surrounding areas.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-white/5 py-12 bg-black/20 relative z-10">
        <div className="container-narrow px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {milestones.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-blue-400" />
                </div>
                <p className="text-3xl sm:text-4xl font-extrabold gradient-text-brand mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                  {stat.val}
                </p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Dinesh & Visual Gallery */}
      <section className="section-padding relative z-10" id="about-dinesh">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="glass-card rounded-3xl p-8 sm:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-blue-500/10 to-transparent rounded-bl-full" />
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center mb-6 text-3xl font-bold text-white shadow-lg shadow-blue-500/20" style={{ fontFamily: "'Syne', sans-serif" }}>
                  D
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">Dinesh</h3>
                <p className="text-blue-400 font-medium mb-4">Senior TV Repair Engineer</p>
                <div className="space-y-3">
                  {[
                    "Chip-level repair specialist for all TV brands",
                    "Expert in LED, LCD, OLED & QLED panel technologies",
                    "Doorstep repair service across Ghaziabad & Delhi NCR",
                    "Genuine OEM parts with warranty on every repair",
                    "5.0★ Google rating with 129+ verified reviews",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      <p className="text-gray-300 text-sm">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2
                className="text-3xl sm:text-4xl font-extrabold text-white mb-4"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Why Choose <span className="gradient-text">Dinesh Electronics?</span>
              </h2>
              <p className="text-gray-400 leading-relaxed">
                When your TV breaks down, you don&apos;t need a faceless corporation — you need
                a skilled professional who cares about getting it right. I personally handle
                every diagnosis and repair, ensuring top-quality workmanship every time.
              </p>
              <p className="text-gray-400 leading-relaxed">
                From a simple backlight replacement to complex chip-level motherboard repair,
                I&apos;ve seen and fixed it all. My workshop at Balaji Enclave, Sadarpur is
                fully equipped with professional-grade tools and diagnostic equipment.
              </p>
              <div className="flex items-center gap-4 pt-2">
                <a href="tel:+919899147254" className="btn-primary text-sm inline-flex">
                  <Phone className="w-4 h-4" /> Call Now
                </a>
                <a href="https://wa.me/919899147254" target="_blank" className="btn-secondary text-sm inline-flex">
                  WhatsApp Me
                </a>
              </div>
            </motion.div>
          </div>

          {/* Dinesh At Work Image Grid */}
          <div className="mt-16">
            <div className="text-center mb-12">
              <h3 className="text-2xl font-bold text-white mb-3" style={{ fontFamily: "'Syne', sans-serif" }}>Dinesh At Work</h3>
              <p className="text-gray-400 text-sm">Photos from actual home diagnostics and workbench repairs</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="glass-card rounded-2xl p-4 flex flex-col group">
                <div className="relative w-full h-64 rounded-xl overflow-hidden mb-4 border border-white/10">
                  <Image 
                    src="/images/motherboard_repair.png" 
                    alt="Dinesh testing a TV motherboard circuit board with probes"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Chip-Level Board Diagnostic</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  Every circuit board is tested under magnification. We trace circuit shorts, calibrate voltage ICs, and solder micro-components with surgical precision.
                </p>
              </div>

              <div className="glass-card rounded-2xl p-4 flex flex-col group">
                <div className="relative w-full h-64 rounded-xl overflow-hidden mb-4 border border-white/10">
                  <Image 
                    src="/images/home_service_visit.png" 
                    alt="Dinesh diagnosing a wall mounted Smart TV in Ghaziabad home"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Doorstep Home Visit Service</h4>
                <p className="text-sm text-gray-400 leading-relaxed">
                  We bring advanced testing modules directly to your living room. Dinesh checks screen symptoms, measures local inputs, and fixes backlight panels on-site.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="section-padding border-t border-white/5 relative z-10" id="expertise">
        <div className="container-narrow">
          <div className="text-center mb-16">
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-white mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Areas of <span className="gradient-text">Expertise</span>
            </h2>
            <p className="text-gray-400">Specialized skills built over years of hands-on repair work</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {expertise.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 flex gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding border-t border-white/5 relative z-10" id="values">
        <div className="container-narrow">
          <div className="text-center mb-16">
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-white mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              My <span className="gradient-text">Core Values</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((val, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-2xl p-6 flex gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <val.icon className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{val.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{val.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="section-padding border-t border-white/5 relative z-10" id="service-area">
        <div className="container-narrow">
          <div className="glass-card rounded-3xl p-8 sm:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center">
                <MapPin className="w-7 h-7 text-blue-400" />
              </div>
              <div>
                <h2
                  className="text-2xl sm:text-3xl font-extrabold text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Service Coverage Area
                </h2>
                <p className="text-sm text-gray-500">Doorstep repair available in these areas</p>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Ghaziabad",
                "Raj Nagar Extension",
                "Vaishali",
                "Indirapuram",
                "Govindpuram",
                "Kailash Puram",
                "Wave City",
                "Noida",
                "Noida Extension",
                "Greater Noida",
                "Crossings Republik",
                "Delhi NCR",
              ].map((area, i) => (
                <div key={i} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                  <span className="text-sm text-gray-300">{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Warranty Policy */}
      <section className="section-padding border-t border-white/5 relative z-10" id="warranty">
        <div className="container-narrow max-w-3xl">
          <div className="glass-card rounded-3xl p-8 sm:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center">
                <Shield className="w-7 h-7 text-green-400" />
              </div>
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-white"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                My Warranty Promise
              </h2>
            </div>
            <div className="space-y-4">
              {[
                "90-day warranty on all repairs (parts + labor)",
                "120-day warranty on premium OLED/QLED panel replacements",
                "Free re-inspection if the same issue recurs within warranty",
                "Genuine OEM parts used — verified with serial numbers",
                "Digital warranty card sent via WhatsApp",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <p className="text-gray-300 text-sm">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding relative z-10">
        <div className="container-narrow text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
            Ready to Get Your TV Fixed?
          </h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            Call Dinesh directly or book an appointment online. Same-day service available.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link href="/book" className="btn-primary text-base inline-flex">
              <span className="flex items-center gap-2">
                Book Your Repair <ArrowRight className="w-5 h-5" />
              </span>
            </Link>
            <a href="tel:+919899147254" className="btn-secondary text-base inline-flex">
              <span className="flex items-center gap-2">
                <Phone className="w-5 h-5" /> +91 98991 47254
              </span>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
