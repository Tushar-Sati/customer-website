"use client";

import Link from "next/link";
import { motion } from "framer-motion";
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
  Volume2,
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
    desc: "Panel replacement, backlight repair, motherboard fixes for all brands",
    price: "From ₹499",
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: Monitor,
    title: "OLED/QLED Repair",
    desc: "Premium display technology experts — Samsung, LG, Sony certified",
    price: "From ₹999",
    color: "from-purple-500 to-purple-600",
  },
  {
    icon: Cpu,
    title: "Smart TV Software",
    desc: "OS updates, app crashes, WiFi issues, factory reset & setup",
    price: "From ₹299",
    color: "from-cyan-500 to-cyan-600",
  },
  {
    icon: Volume2,
    title: "Sound System",
    desc: "Soundbar, home theatre, speaker repair and calibration",
    price: "From ₹399",
    color: "From emerald-500 to-emerald-600",
  },
  {
    icon: Wrench,
    title: "Hardware Repair",
    desc: "HDMI port, power supply, remote control, mounting solutions",
    price: "From ₹249",
    color: "from-amber-500 to-amber-600",
  },
  {
    icon: Shield,
    title: "Annual Maintenance",
    desc: "Preventive care plans with priority scheduling and discounts",
    price: "From ₹1,999/yr",
    color: "from-rose-500 to-rose-600",
  },
];

const brands = [
  "Samsung", "LG", "Sony", "OnePlus", "Mi/Xiaomi", "TCL",
  "Panasonic", "Philips", "Toshiba", "Hisense", "Vu", "Realme",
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
    location: "Sadarpur, Ghaziabad",
    rating: 5,
    text: "The booking was seamless, Dinesh arrived on time, and my LG OLED looks brand new. Worth every rupee.",
    avatar: "RV",
  },
  {
    name: "Ananya Gupta",
    location: "Indirapuram, Ghaziabad",
    rating: 5,
    text: "I was quoted ₹15K at the brand center. Dinesh did the same repair for ₹6K with the same parts. Incredible value.",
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
    a: "Yes! Every repair comes with a 90-day warranty covering parts and labor. Annual maintenance plans include extended coverage.",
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
    a: "We offer transparent, upfront pricing. Diagnostic fees start at ₹199 (waived if you proceed with repair). No hidden charges ever.",
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      {/* ═══════════════════════════════════════════════════════════
          HERO SECTION
          ═══════════════════════════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden" id="hero">
        {/* Background effects */}
        <div className="absolute inset-0 grid-pattern" />
        <div className="orb orb-blue w-[600px] h-[600px] top-[-200px] right-[-200px]" />
        <div className="orb orb-purple w-[500px] h-[500px] bottom-[-100px] left-[-200px]" />
        <div className="orb orb-cyan w-[400px] h-[400px] top-[30%] left-[50%]" />

        <div className="container-narrow relative z-10 px-6 pt-32 pb-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left — Copy */}
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.div custom={0} variants={fadeUp} className="mb-6">
                <span className="badge badge-blue">
                  <Sparkles className="w-3 h-3" />
                  #1 Rated TV Repair in Ghaziabad
                </span>
              </motion.div>

              <motion.h1
                custom={1}
                variants={fadeUp}
                className="text-5xl sm:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight mb-6"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                <span className="text-white">Your TV,</span>
                <br />
                <span className="gradient-text">Brought Back</span>
                <br />
                <span className="text-white">To Life.</span>
              </motion.h1>

              <motion.p
                custom={2}
                variants={fadeUp}
                className="text-lg text-gray-400 max-w-lg mb-8 leading-relaxed"
              >
                Expert repair for every brand. Genuine parts. 90-day warranty.
                Same-day doorstep service across Ghaziabad &amp; Delhi NCR. Because your entertainment
                shouldn&apos;t wait.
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
                  { icon: Award, text: "Certified Techs" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-500">
                    <item.icon className="w-4 h-4 text-blue-400" />
                    {item.text}
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right — Visual card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="hidden lg:block relative"
            >
              <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
                {/* Decorative gradient */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-500/20 to-transparent rounded-bl-full" />

                {/* Fake repair status card */}
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                      <Tv className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Live Repair Status</p>
                      <p className="text-xs text-gray-500">Ticket #TFP-2024-1847</p>
                    </div>
                    <span className="badge badge-green ml-auto">In Progress</span>
                  </div>

                  {/* Progress bar */}
                  <div className="mb-6">
                    <div className="flex justify-between text-xs text-gray-500 mb-2">
                      <span>Samsung 55&quot; QLED — Panel Replacement</span>
                      <span className="text-blue-400">75%</span>
                    </div>
                    <div className="h-2 bg-surface-200 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "75%" }}
                        transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="space-y-4">
                    {[
                      { status: "done", text: "Booking Confirmed", time: "10:00 AM" },
                      { status: "done", text: "Technician Assigned", time: "10:15 AM" },
                      { status: "done", text: "Diagnosis Complete", time: "11:30 AM" },
                      { status: "active", text: "Repair In Progress", time: "Now" },
                      { status: "pending", text: "Quality Check", time: "—" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <div
                          className={`w-3 h-3 rounded-full flex-shrink-0 ${
                            item.status === "done"
                              ? "bg-green-400"
                              : item.status === "active"
                              ? "bg-blue-400 animate-pulse"
                              : "bg-gray-700"
                          }`}
                        />
                        <span
                          className={`text-sm flex-1 ${
                            item.status === "pending" ? "text-gray-600" : "text-gray-300"
                          }`}
                        >
                          {item.text}
                        </span>
                        <span
                          className={`text-xs font-mono ${
                            item.status === "active" ? "text-blue-400" : "text-gray-600"
                          }`}
                        >
                          {item.time}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Tech info */}
                  <div className="mt-6 pt-6 border-t border-white/5 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold text-white">
                      D
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Dinesh</p>
                      <p className="text-xs text-gray-500">Senior TV Repair Engineer</p>
                    </div>
                    <div className="ml-auto flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      <span className="text-sm text-white font-medium">5.0</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          STATS BAR
          ═══════════════════════════════════════════════════════════ */}
      <section className="relative border-y border-white/5" id="stats">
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
                <p className="text-sm text-gray-500">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          SERVICES GRID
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
              <Wrench className="w-3 h-3" />
              Our Services
            </motion.span>
            <motion.h2
              custom={1}
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Expert Repairs for{" "}
              <span className="gradient-text">Every Screen</span>
            </motion.h2>
            <motion.p custom={2} variants={fadeUp} className="text-gray-400 max-w-2xl mx-auto">
              From a simple remote fix to complex OLED panel replacements — our certified
              technicians handle it all with precision and genuine parts.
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
                className="glass-card rounded-2xl p-6 group cursor-pointer"
                id={`service-card-${i}`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${svc.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <svc.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{svc.title}</h3>
                <p className="text-sm text-gray-400 mb-4 leading-relaxed">{svc.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-blue-400">{svc.price}</span>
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
          BRANDS
          ═══════════════════════════════════════════════════════════ */}
      <section className="py-16 border-y border-white/5" id="brands">
        <div className="container-narrow px-6">
          <p className="text-center text-sm text-gray-500 uppercase tracking-wider mb-8">
            Trusted by owners of all major brands
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {brands.map((brand, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="px-5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06] text-sm text-gray-400 hover:text-white hover:border-blue-500/30 hover:bg-blue-500/5 transition-all cursor-default"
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
              <Zap className="w-3 h-3" />
              How It Works
            </motion.span>
            <motion.h2
              custom={1}
              variants={fadeUp}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Four Steps to a{" "}
              <span className="gradient-text">Perfect Fix</span>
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
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════
          TESTIMONIALS
          ═══════════════════════════════════════════════════════════ */}
      <section className="section-padding relative border-t border-white/5" id="testimonials">
        <div className="container-narrow">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-center mb-16"
          >
            <motion.span custom={0} variants={fadeUp} className="badge badge-amber mb-4 inline-flex">
              <Star className="w-3 h-3" />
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
                <p className="text-gray-300 text-sm leading-relaxed mb-6">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-sm font-bold text-white">
                    {review.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{review.name}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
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
            <motion.h2
              custom={0}
              variants={fadeUp}
              className="text-3xl sm:text-4xl font-extrabold text-white mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Frequently Asked <span className="gradient-text">Questions</span>
            </motion.h2>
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
                <summary className="px-6 py-4 cursor-pointer list-none flex items-center justify-between text-white font-medium hover:text-blue-400 transition-colors">
                  {faq.q}
                  <ChevronRight className="w-5 h-5 text-gray-500 group-open:rotate-90 transition-transform" />
                </summary>
                <div className="px-6 pb-4 text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-4">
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
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Ready to Fix Your Screen?
              </h2>
              <p className="text-blue-100 max-w-xl mx-auto mb-8 text-lg">
                Book now and get a same-day diagnostic. No hidden fees, no surprises — just
                expert repair with a 90-day warranty.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/book"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-700 font-bold rounded-xl hover:bg-blue-50 transition-colors text-base shadow-xl"
                  id="cta-book-btn"
                >
                  <Sparkles className="w-5 h-5" />
                  Book a Repair Now
                </Link>
                <a
                  href="tel:+919899147254"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors border border-white/20 text-base"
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
    </>
  );
}
