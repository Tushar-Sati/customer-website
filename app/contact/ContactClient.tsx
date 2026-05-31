"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  CheckCircle2,
  Sparkles,
  HelpCircle,
  ChevronRight,
  Navigation,
  ExternalLink,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PHONE = "+91 98991 47254";
const PHONE_LINK = "tel:+919899147254";
const WHATSAPP_LINK = "https://wa.me/919899147254";
const MAPS_URL = "https://www.google.com/maps/place/Dinesh+Electronics+(Led+Repair%2F+Chip+level+repair)/@28.689263,77.4805864,831m/data=!3m2!1e3!4b1!4m6!3m5!1s0x390cf3ebc90d200f:0x171840e82e17e185!8m2!3d28.689263!4d77.4805864!16s%2Fg%2F11rcxjtmf6";
const ADDRESS = "Gali No. 3, Balaji Enclave, Kailash Puram, Krishna Garden Colony, Sadarpur, Ghaziabad, Uttar Pradesh 201013";

const contactMethods = [
  {
    icon: Phone,
    title: "Call Dinesh",
    value: PHONE,
    desc: "Mon-Sat, 9am-9pm",
    action: PHONE_LINK,
    color: "from-blue-500 to-blue-600",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp",
    value: PHONE,
    desc: "Instant chat support",
    action: WHATSAPP_LINK,
    color: "from-emerald-500 to-emerald-600",
  },
  {
    icon: MapPin,
    title: "Workshop",
    value: "Sadarpur, Ghaziabad",
    desc: "UP 201013",
    action: MAPS_URL,
    color: "from-amber-500 to-amber-600",
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "9 AM – 9 PM",
    desc: "Mon-Sat | Sun: Emergency",
    action: "#hours",
    color: "from-purple-500 to-purple-600",
  },
];

const faqs = [
  { q: "What are your operating hours?", a: "We're available Monday to Saturday, 9:00 AM to 9:00 PM. Emergency services available on Sundays." },
  { q: "Do you provide doorstep service?", a: "Yes! Dinesh provides doorstep repair service across Ghaziabad, Noida, and Delhi NCR. For complex repairs, the TV may need to be brought to the workshop." },
  { q: "Which areas do you serve?", a: "We serve Ghaziabad, Raj Nagar Extension, Vaishali, Indirapuram, Govindpuram, Kailash Puram, Wave City, Noida, Noida Extension, Greater Noida, Crossings Republik, and Delhi NCR." },
  { q: "What brands do you repair?", a: "All major brands including Samsung, LG, Sony, Mi/Xiaomi, OnePlus, TCL, Panasonic, Philips, VU, Hisense, and more." },
  { q: "Do you provide warranty on repairs?", a: "Yes! 90-day warranty on all repairs (parts + labor) and 120-day warranty on premium panel replacements. Genuine OEM parts used." },
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-premium-layered min-h-screen">
      <div className="floating-particles" />
      <div className="blur-blob blob-cyan -top-64 -right-64" />
      <div className="blur-blob blob-blue bottom-0 -left-48" />

      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="container-narrow relative z-10 px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="badge badge-blue mb-4 inline-flex"
          >
            <Sparkles className="w-3 h-3" /> Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Contact <span className="gradient-text">Dinesh</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 max-w-xl mx-auto text-lg"
          >
            Have a TV that needs fixing? Call directly or send a message.
            Quick response guaranteed.
          </motion.p>
        </div>
      </section>

      {/* Quick Action Buttons */}
      <section className="border-b border-white/5 py-6 relative z-10 bg-black/10">
        <div className="container-narrow px-6">
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={PHONE_LINK} className="btn-primary text-base inline-flex">
              <Phone className="w-5 h-5" /> Call Now
            </a>
            <a href={WHATSAPP_LINK} target="_blank" className="btn-secondary text-base inline-flex" style={{ borderColor: 'rgba(34,197,94,0.5)' }}>
              <MessageSquare className="w-5 h-5" /> WhatsApp
            </a>
            <a href={MAPS_URL} target="_blank" className="btn-secondary text-base inline-flex">
              <Navigation className="w-5 h-5" /> Get Directions
            </a>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="border-b border-white/5 py-12 relative z-10">
        <div className="container-narrow px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, i) => (
              <motion.a
                key={i}
                href={method.action}
                target={method.action.startsWith("http") ? "_blank" : undefined}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-2xl p-5 text-center group flex flex-col justify-between"
                id={`contact-method-${i}`}
              >
                <div>
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${method.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}
                  >
                    <method.icon className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-bold text-white mb-1">{method.title}</h4>
                  <p className="text-sm text-blue-400 font-medium">{method.value}</p>
                </div>
                <p className="text-xs text-gray-500 mt-2">{method.desc}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form + Map */}
      <section className="section-padding relative z-10" id="contact-form">
        <div className="container-narrow">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2
                className="text-2xl sm:text-3xl font-extrabold text-white mb-6"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Send a Message
              </h2>

              {submitted ? (
                <div className="glass-card rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8 text-green-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                  <p className="text-gray-400 mb-4">
                    Dinesh will get back to you shortly. For faster response, call or WhatsApp directly.
                  </p>
                  <a href={PHONE_LINK} className="btn-primary text-sm inline-flex">
                    <Phone className="w-4 h-4" /> Call {PHONE}
                  </a>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="input-field"
                        id="contact-name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5">Phone *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="input-field"
                        id="contact-phone"
                      />
                    </div>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@email.com"
                        className="input-field"
                        id="contact-email"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1.5">Subject *</label>
                      <select
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="input-field text-gray-400"
                        id="contact-subject"
                      >
                        <option value="">Select topic</option>
                        <option value="repair">TV Repair Inquiry</option>
                        <option value="quote">Get a Quote</option>
                        <option value="warranty">Warranty Claim</option>
                        <option value="feedback">Feedback</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1.5">Message *</label>
                    <textarea
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your TV issue (brand, model, problem)..."
                      className="input-field"
                      rows={5}
                      id="contact-message"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center text-base inline-flex" id="contact-submit">
                    <span className="flex items-center gap-2">
                      <Send className="w-5 h-5" />
                      Send Message
                    </span>
                  </button>
                </form>
              )}
            </motion.div>

            {/* Map + Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* Shop/Service Center Image */}
              <div className="glass-card rounded-2xl overflow-hidden group">
                <div className="relative h-48 w-full">
                  <Image
                    src="/images/service_center.png"
                    alt="Dinesh Electronics premium TV repair service center store front Ghaziabad"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-0 via-transparent to-transparent opacity-50" />
                </div>
                <div className="p-4">
                  <h4 className="font-semibold text-white text-sm">Dinesh Electronics Workshop</h4>
                  <p className="text-xs text-gray-500 mt-1">Our fully-equipped chip-level repair and testing facility.</p>
                </div>
              </div>

              {/* Google Maps Embed */}
              <div className="glass-card rounded-2xl overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3498.5!2d77.4805864!3d28.689263!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf3ebc90d200f%3A0x171840e82e17e185!2sDinesh%20Electronics%20(Led%20Repair%2F%20Chip%20level%20repair)!5e0!3m2!1sen!2sin!4v1717070400000"
                  width="100%"
                  height="250"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full"
                  title="Dinesh Electronics Location"
                />
                <div className="p-4 flex items-center justify-between">
                  <div>
                    <p className="text-white font-semibold text-sm">Dinesh Electronics</p>
                    <p className="text-xs text-gray-500">Led Repair / Chip Level Repair</p>
                  </div>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    className="inline-flex items-center gap-1 text-sm text-blue-400 hover:underline"
                  >
                    Directions <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="glass-card rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-white mb-1">Workshop Address</h3>
                    <p className="text-sm text-gray-400 leading-relaxed">{ADDRESS}</p>
                    <a href={MAPS_URL} target="_blank" className="inline-flex items-center gap-1 text-sm text-blue-400 mt-2 hover:underline">
                      Open in Google Maps <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="glass-card rounded-2xl p-6" id="hours">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <h3 className="font-bold text-white">Working Hours</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { day: "Monday – Saturday", time: "9:00 AM – 9:00 PM" },
                    { day: "Sunday", time: "Emergency Only" },
                  ].map((slot, i) => (
                    <div key={i} className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">{slot.day}</span>
                      <span className="text-white font-medium">{slot.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Coverage */}
      <section className="section-padding border-t border-white/5 relative z-10" id="coverage">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-extrabold text-white mb-3"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              <MapPin className="w-8 h-8 inline mr-2 text-blue-400" />
              Service Coverage
            </h2>
            <p className="text-gray-400">Doorstep repair available in these areas</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              "Ghaziabad", "Raj Nagar Extension", "Vaishali", "Indirapuram",
              "Govindpuram", "Kailash Puram", "Wave City", "Noida",
              "Noida Extension", "Greater Noida", "Crossings Republik", "Delhi NCR",
            ].map((area, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.03 }}
                className="glass-card rounded-xl p-3 text-center"
              >
                <span className="text-sm text-gray-300">{area}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding border-t border-white/5 relative z-10" id="contact-faq">
        <div className="container-narrow max-w-3xl">
          <div className="text-center mb-12">
            <h2
              className="text-3xl font-extrabold text-white mb-3"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              <HelpCircle className="w-8 h-8 inline mr-2 text-blue-400" />
              Common Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <motion.details
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-card rounded-xl group"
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

      <Footer />
    </div>
  );
}
