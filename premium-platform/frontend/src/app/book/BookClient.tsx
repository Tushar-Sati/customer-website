"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  Tv,
  Monitor,
  Cpu,
  Volume2,
  Wrench,
  Shield,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  Mail,
  FileText,
  Upload,
  Sparkles,
  Info,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─── Types ─── */
interface BookingData {
  service: string;
  brand: string;
  model: string;
  issue: string;
  issueDetail: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  notes: string;
}

/* ─── Data ─── */
const serviceOptions = [
  { id: "led-lcd", label: "LED/LCD TV Repair", icon: Tv, price: "From ₹499" },
  { id: "oled-qled", label: "OLED/QLED Repair", icon: Monitor, price: "From ₹999" },
  { id: "smart-tv", label: "Smart TV Software", icon: Cpu, price: "From ₹299" },
  { id: "sound", label: "Sound System", icon: Volume2, price: "From ₹399" },
  { id: "hardware", label: "Hardware & Ports", icon: Wrench, price: "From ₹249" },
  { id: "amc", label: "Annual Maintenance", icon: Shield, price: "₹1,999/yr" },
];

const brands = [
  "Samsung", "LG", "Sony", "OnePlus", "Mi/Xiaomi", "TCL",
  "Panasonic", "Philips", "Toshiba", "Hisense", "Vu", "Realme", "Other",
];

const issues = [
  "No Display / Black Screen",
  "Broken / Cracked Screen",
  "No Sound",
  "Color Distortion",
  "Power Issue / Won't Turn On",
  "Remote Not Working",
  "Smart TV / App Issues",
  "HDMI / Port Issue",
  "Lines on Screen",
  "Backlight Problem",
  "Other",
];

const timeSlots = [
  "9:00 AM – 11:00 AM",
  "11:00 AM – 1:00 PM",
  "1:00 PM – 3:00 PM",
  "3:00 PM – 5:00 PM",
  "5:00 PM – 7:00 PM",
  "7:00 PM – 9:00 PM",
];

const cities = ["Noida", "Delhi", "Gurugram", "Ghaziabad", "Faridabad", "Greater Noida"];

const steps = [
  { label: "Service", icon: Tv },
  { label: "Schedule", icon: Calendar },
  { label: "Details", icon: User },
  { label: "Confirm", icon: CheckCircle2 },
];

export default function BookPage() {
  const [step, setStep] = useState(0);
  const [booked, setBooked] = useState(false);
  const [data, setData] = useState<BookingData>({
    service: "",
    brand: "",
    model: "",
    issue: "",
    issueDetail: "",
    date: "",
    time: "",
    name: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    pincode: "",
    notes: "",
  });

  const update = (field: keyof BookingData, value: string) =>
    setData((d) => ({ ...d, [field]: value }));

  const canNext = () => {
    if (step === 0) return data.service && data.brand && data.issue;
    if (step === 1) return data.date && data.time;
    if (step === 2) return data.name && data.phone && data.address && data.city;
    return true;
  };

  const handleSubmit = () => {
    setBooked(true);
  };

  // Generate next 14 days
  const dates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d;
  });

  return (
    <>
      <Navbar />

      <section className="relative min-h-screen pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="orb orb-blue w-[500px] h-[500px] -top-64 -right-64" />
        <div className="orb orb-purple w-[400px] h-[400px] bottom-0 -left-48" />

        <div className="container-narrow relative z-10 px-6">
          {booked ? (
            /* ═══ Success State ═══ */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-xl mx-auto text-center py-20"
            >
              <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-400" />
              </div>
              <h1
                className="text-3xl sm:text-4xl font-extrabold text-white mb-4"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Booking Confirmed! 🎉
              </h1>
              <p className="text-gray-400 mb-2">Your repair has been scheduled.</p>
              <div className="glass-card rounded-2xl p-6 text-left mt-8 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Ticket ID</span>
                  <span className="text-white font-mono font-bold">TFP-{Date.now().toString(36).toUpperCase()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Service</span>
                  <span className="text-white">{serviceOptions.find((s) => s.id === data.service)?.label}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Brand / Model</span>
                  <span className="text-white">{data.brand} {data.model}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Date & Time</span>
                  <span className="text-white">{data.date} • {data.time}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Location</span>
                  <span className="text-white">{data.city}</span>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-6">
                A confirmation has been sent to <span className="text-blue-400">{data.email || data.phone}</span>.
                You can track your repair status anytime.
              </p>
            </motion.div>
          ) : (
            <>
              {/* Header */}
              <div className="text-center mb-10">
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="badge badge-blue mb-4 inline-flex"
                >
                  <Sparkles className="w-3 h-3" /> Book a Repair
                </motion.span>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-3xl sm:text-4xl font-extrabold text-white"
                  style={{ fontFamily: "'Syne', sans-serif" }}
                >
                  Schedule Your{" "}
                  <span className="gradient-text">Repair</span>
                </motion.h1>
              </div>

              {/* Step Indicator */}
              <div className="max-w-2xl mx-auto mb-12">
                <div className="flex items-center justify-between relative">
                  {/* Line */}
                  <div className="absolute top-5 left-0 right-0 h-px bg-surface-300" />
                  <div
                    className="absolute top-5 left-0 h-px bg-blue-500 transition-all duration-500"
                    style={{ width: `${(step / (steps.length - 1)) * 100}%` }}
                  />

                  {steps.map((s, i) => (
                    <div key={i} className="relative z-10 flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                          i <= step
                            ? "bg-blue-500 text-white"
                            : "bg-surface-200 text-gray-500"
                        }`}
                      >
                        {i < step ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <s.icon className="w-5 h-5" />
                        )}
                      </div>
                      <span
                        className={`text-xs mt-2 font-medium ${
                          i <= step ? "text-blue-400" : "text-gray-600"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step Content */}
              <div className="max-w-3xl mx-auto">
                <AnimatePresence mode="wait">
                  {step === 0 && (
                    <motion.div
                      key="step-0"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      {/* Service Selection */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4">Select Service Type</h3>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {serviceOptions.map((svc) => (
                            <button
                              key={svc.id}
                              onClick={() => update("service", svc.id)}
                              className={`glass-card rounded-xl p-4 text-left transition-all ${
                                data.service === svc.id
                                  ? "!border-blue-500 !bg-blue-500/10"
                                  : ""
                              }`}
                              id={`book-svc-${svc.id}`}
                            >
                              <svc.icon className="w-6 h-6 text-blue-400 mb-2" />
                              <p className="text-sm font-semibold text-white">{svc.label}</p>
                              <p className="text-xs text-gray-500 mt-1">{svc.price}</p>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Brand */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4">Select Brand</h3>
                        <div className="flex flex-wrap gap-2">
                          {brands.map((brand) => (
                            <button
                              key={brand}
                              onClick={() => update("brand", brand)}
                              className={`px-4 py-2 rounded-lg text-sm transition-all duration-300 border ${
                                data.brand === brand
                                  ? "border-blue-500 bg-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.5)] text-white scale-105"
                                  : "border-gray-700 bg-neutral-900 text-gray-400 hover:border-blue-500/50 hover:text-white"
                              }`}
                            >
                              {brand}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Model */}
                      <div>
                        <label className="block text-sm text-gray-400 mb-1.5">TV Model (optional)</label>
                        <input
                          type="text"
                          value={data.model}
                          onChange={(e) => update("model", e.target.value)}
                          placeholder="e.g. Samsung QN85A 65-inch"
                          className="input-field max-w-md"
                          id="book-model"
                        />
                      </div>

                      {/* Issue */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4">What&apos;s the Issue?</h3>
                        <div className="flex flex-wrap gap-2">
                          {issues.map((issue) => (
                            <button
                              key={issue}
                              onClick={() => update("issue", issue)}
                              className={`px-4 py-2 rounded-lg text-sm transition-all border ${
                                data.issue === issue
                                  ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                                  : "text-gray-400 border-white/5 hover:border-white/10 hover:text-white"
                              }`}
                            >
                              {issue}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <label className="block text-sm text-gray-400 mb-1.5">
                          Describe the issue (optional)
                        </label>
                        <textarea
                          value={data.issueDetail}
                          onChange={(e) => update("issueDetail", e.target.value)}
                          placeholder="Tell us more about the problem..."
                          className="input-field"
                          rows={3}
                          id="book-issue-detail"
                        />
                      </div>
                    </motion.div>
                  )}

                  {step === 1 && (
                    <motion.div
                      key="step-1"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-8"
                    >
                      {/* Date */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4">
                          <Calendar className="w-5 h-5 inline mr-2 text-blue-400" />
                          Pick a Date
                        </h3>
                        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
                          {dates.map((d, i) => {
                            const label = d.toLocaleDateString("en-IN", {
                              day: "numeric",
                              month: "short",
                            });
                            const weekday = d.toLocaleDateString("en-IN", { weekday: "short" });
                            const val = d.toISOString().split("T")[0];
                            return (
                              <button
                                key={i}
                                onClick={() => update("date", label)}
                                className={`rounded-xl p-3 text-center transition-all border ${
                                  data.date === label
                                    ? "bg-blue-500/20 border-blue-500/30 text-blue-400"
                                    : "border-white/5 text-gray-400 hover:border-white/10 hover:text-white"
                                }`}
                              >
                                <p className="text-xs opacity-60">{weekday}</p>
                                <p className="text-sm font-semibold mt-0.5">{label}</p>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Time */}
                      <div>
                        <h3 className="text-lg font-bold text-white mb-4">
                          <Clock className="w-5 h-5 inline mr-2 text-blue-400" />
                          Pick a Time Slot
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {timeSlots.map((slot) => (
                            <button
                              key={slot}
                              onClick={() => update("time", slot)}
                              className={`rounded-xl p-3 text-sm text-center transition-all border ${
                                data.time === slot
                                  ? "bg-blue-500/20 border-blue-500/30 text-blue-400 font-semibold"
                                  : "border-white/5 text-gray-400 hover:border-white/10 hover:text-white"
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="glass-card rounded-xl p-4 flex items-start gap-3">
                        <Info className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-400">
                          Our technician will arrive within the selected 2-hour window. You&apos;ll
                          receive a 30-minute heads-up via WhatsApp before arrival.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      key="step-2"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <h3 className="text-lg font-bold text-white mb-2">Your Details</h3>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-gray-400 mb-1.5">Full Name *</label>
                          <input
                            type="text"
                            required
                            value={data.name}
                            onChange={(e) => update("name", e.target.value)}
                            placeholder="Your name"
                            className="input-field"
                            id="book-name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm text-gray-400 mb-1.5">Phone *</label>
                          <input
                            type="tel"
                            required
                            value={data.phone}
                            onChange={(e) => update("phone", e.target.value)}
                            placeholder="+91 XXXXX XXXXX"
                            className="input-field"
                            id="book-phone"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm text-gray-400 mb-1.5">Email (for invoice)</label>
                        <input
                          type="email"
                          value={data.email}
                          onChange={(e) => update("email", e.target.value)}
                          placeholder="you@email.com"
                          className="input-field max-w-md"
                          id="book-email"
                        />
                      </div>

                      <div>
                        <label className="block text-sm text-gray-400 mb-1.5">Service Address *</label>
                        <textarea
                          required
                          value={data.address}
                          onChange={(e) => update("address", e.target.value)}
                          placeholder="Full address (flat/house, street, landmark)"
                          className="input-field"
                          rows={3}
                          id="book-address"
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm text-gray-400 mb-1.5">City *</label>
                          <select
                            required
                            value={data.city}
                            onChange={(e) => update("city", e.target.value)}
                            className="input-field"
                            id="book-city"
                          >
                            <option value="">Select city</option>
                            {cities.map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm text-gray-400 mb-1.5">Pincode</label>
                          <input
                            type="text"
                            value={data.pincode}
                            onChange={(e) => update("pincode", e.target.value)}
                            placeholder="201301"
                            className="input-field"
                            id="book-pincode"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm text-gray-400 mb-1.5">Special Instructions</label>
                        <textarea
                          value={data.notes}
                          onChange={(e) => update("notes", e.target.value)}
                          placeholder="Any access codes, parking info, or additional notes..."
                          className="input-field"
                          rows={2}
                          id="book-notes"
                        />
                      </div>
                    </motion.div>
                  )}

                  {step === 3 && (
                    <motion.div
                      key="step-3"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <h3 className="text-lg font-bold text-white mb-6">Review & Confirm</h3>

                      <div className="glass-card rounded-2xl p-6 space-y-4">
                        {[
                          { label: "Service", value: serviceOptions.find((s) => s.id === data.service)?.label || "—" },
                          { label: "Brand & Model", value: `${data.brand} ${data.model}`.trim() || "—" },
                          { label: "Issue", value: data.issue || "—" },
                          { label: "Date & Time", value: data.date && data.time ? `${data.date} • ${data.time}` : "—" },
                          { label: "Name", value: data.name || "—" },
                          { label: "Phone", value: data.phone || "—" },
                          { label: "Email", value: data.email || "—" },
                          { label: "Address", value: `${data.address}, ${data.city} ${data.pincode}`.trim() },
                        ].map((item, i) => (
                          <div key={i} className="flex justify-between text-sm py-1 border-b border-white/5 last:border-0">
                            <span className="text-gray-500">{item.label}</span>
                            <span className="text-white text-right max-w-[60%]">{item.value}</span>
                          </div>
                        ))}
                      </div>

                      <div className="glass-card rounded-xl p-4 mt-6 flex items-start gap-3">
                        <Shield className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="text-sm text-white font-medium">No upfront payment required</p>
                          <p className="text-xs text-gray-500 mt-0.5">
                            Diagnostic fee of ₹199 is waived if you proceed with the repair. Payment is
                            collected after the work is completed and verified by you.
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-10">
                  <button
                    onClick={() => setStep((s) => s - 1)}
                    disabled={step === 0}
                    className={`btn-secondary ${step === 0 ? "opacity-30 pointer-events-none" : ""}`}
                    id="book-back"
                  >
                    <span className="flex items-center gap-2">
                      <ArrowLeft className="w-4 h-4" />
                      Back
                    </span>
                  </button>

                  {step < 3 ? (
                    <button
                      onClick={() => setStep((s) => s + 1)}
                      disabled={!canNext()}
                      className={`btn-primary ${!canNext() ? "opacity-50 pointer-events-none" : ""}`}
                      id="book-next"
                    >
                      <span className="flex items-center gap-2">
                        Next
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </button>
                  ) : (
                    <button
                      onClick={handleSubmit}
                      className="btn-primary !bg-gradient-to-r !from-green-500 !to-emerald-600"
                      id="book-confirm"
                    >
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="w-5 h-5" />
                        Confirm Booking
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
