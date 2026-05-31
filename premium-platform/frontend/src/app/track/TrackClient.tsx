"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Search,
  CheckCircle2,
  Clock,
  Wrench,
  Shield,
  Package,
  User,
  Phone,
  Calendar,
  ArrowRight,
  Sparkles,
  Tv,
  Star,
  FileText,
  Download,
  MapPin,
  AlertCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/* ─── Mock Ticket Data ─── */
const mockTicket = {
  id: "TFP-2024-1847",
  status: "in_progress",
  statusLabel: "Repair In Progress",
  service: "Samsung 55\" QLED — Panel Replacement",
  brand: "Samsung",
  model: "QN85A 55-inch",
  issue: "Dead zone on lower-left quadrant",
  customer: "Rahul Verma",
  phone: "+91 98991 47254",
  address: "Dinesh electronic, Gali No. 3, Balaji Enclave, Kailash Puram, Krishna Garden Colony, Sadarpur, Ghaziabad, Uttar Pradesh 201013",
  technician: { name: "Dinesh", rating: 5.0, exp: "Senior TV Repair Engineer", avatar: "D" },
  createdAt: "May 27, 2024",
  estimatedCompletion: "May 29, 2024",
  totalCost: "₹8,500",
  timeline: [
    { status: "done", title: "Booking Confirmed", time: "May 27, 10:00 AM", desc: "Online booking via website" },
    { status: "done", title: "Technician Assigned", time: "May 27, 10:15 AM", desc: "Dinesh assigned to your ticket" },
    { status: "done", title: "Diagnosis Complete", time: "May 27, 11:30 AM", desc: "Dead zone confirmed — panel replacement needed" },
    { status: "done", title: "Parts Ordered", time: "May 27, 12:00 PM", desc: "Original Samsung QN85A panel sourced" },
    { status: "done", title: "Parts Received", time: "May 28, 3:00 PM", desc: "Panel verified — serial: SM-QN85A-PNL-92847" },
    { status: "active", title: "Repair In Progress", time: "May 29, 10:00 AM", desc: "Panel replacement underway at your location" },
    { status: "pending", title: "Quality Check", time: "—", desc: "Multi-point display & color calibration test" },
    { status: "pending", title: "Completed", time: "—", desc: "Warranty activated, invoice generated" },
  ],
  jobCard: {
    id: "JC-TFP-2024-1847",
    diagnosis: "Dead zone on QLED panel, lower-left quadrant. Likely manufacturing defect.",
    partsUsed: ["Samsung QN85A QLED Panel (OEM)", "Thermal paste", "T-Con flex cable"],
    laborHours: 2.5,
  },
};

export default function TrackPage() {
  const [ticketId, setTicketId] = useState("");
  const [phone, setPhone] = useState("");
  const [found, setFound] = useState(false);
  const [notFound, setNotFound] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate: accept any non-empty input
    if (ticketId.trim() || phone.trim()) {
      setFound(true);
      setNotFound(false);
    } else {
      setNotFound(true);
    }
  };

  const progress = (mockTicket.timeline.filter((t) => t.status === "done").length / mockTicket.timeline.length) * 100;

  return (
    <>
      <Navbar />

      <section className="relative min-h-screen pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="orb orb-cyan w-[500px] h-[500px] -top-64 -left-64" />
        <div className="orb orb-purple w-[400px] h-[400px] bottom-0 -right-48" />

        <div className="container-narrow relative z-10 px-6">
          {/* Header */}
          <div className="text-center mb-10">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="badge badge-green mb-4 inline-flex"
            >
              <Sparkles className="w-3 h-3" /> Track Repair
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Track Your{" "}
              <span className="gradient-text">Repair Status</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 max-w-lg mx-auto"
            >
              Enter your ticket ID or registered phone number to view real-time repair status.
            </motion.p>
          </div>

          {/* Search Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSearch}
            className="max-w-xl mx-auto mb-12"
          >
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Ticket ID</label>
                <input
                  type="text"
                  value={ticketId}
                  onChange={(e) => setTicketId(e.target.value)}
                  placeholder="e.g. TFP-2024-1847"
                  className="input-field font-mono"
                  id="track-ticket-id"
                />
              </div>
              <div className="text-center text-xs text-gray-600">— or —</div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Registered Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="input-field"
                  id="track-phone"
                />
              </div>
              <button type="submit" className="btn-primary w-full justify-center" id="track-search-btn">
                <span className="flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  Track My Repair
                </span>
              </button>
            </div>
          </motion.form>

          {notFound && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-xl mx-auto text-center glass-card rounded-2xl p-8"
            >
              <AlertCircle className="w-12 h-12 text-amber-400 mx-auto mb-4" />
              <p className="text-white font-semibold mb-2">No ticket found</p>
              <p className="text-sm text-gray-400">
                Please check your ticket ID or phone number and try again.
              </p>
            </motion.div>
          )}

          {/* Results */}
          {found && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto space-y-6"
            >
              {/* Status Header */}
              <div className="glass-card rounded-2xl p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                      <Tv className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <p className="font-mono text-sm text-gray-500">{mockTicket.id}</p>
                      <p className="text-lg font-bold text-white">{mockTicket.service}</p>
                    </div>
                  </div>
                  <span className="badge badge-blue">{mockTicket.statusLabel}</span>
                </div>

                {/* Progress */}
                <div className="mb-4">
                  <div className="flex justify-between text-xs text-gray-500 mb-1.5">
                    <span>Overall Progress</span>
                    <span className="text-blue-400 font-semibold">{Math.round(progress)}%</span>
                  </div>
                  <div className="h-2.5 bg-surface-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1.5, ease: "easeOut" }}
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full"
                    />
                  </div>
                </div>

                {/* Quick info */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/5">
                  {[
                    { icon: Calendar, label: "Booked", value: mockTicket.createdAt },
                    { icon: Clock, label: "ETA", value: mockTicket.estimatedCompletion },
                    { icon: Package, label: "Cost", value: mockTicket.totalCost },
                    { icon: MapPin, label: "Location", value: "Ghaziabad" },
                  ].map((info, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <info.icon className="w-4 h-4 text-gray-500" />
                      <div>
                        <p className="text-[10px] text-gray-600 uppercase tracking-wider">{info.label}</p>
                        <p className="text-sm text-white font-medium">{info.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {/* Timeline */}
                <div className="lg:col-span-2 glass-card rounded-2xl p-6">
                  <h3 className="font-bold text-white mb-6 flex items-center gap-2">
                    <Clock className="w-5 h-5 text-blue-400" />
                    Repair Timeline
                  </h3>

                  <div className="relative">
                    <div className="absolute left-[11px] top-0 bottom-0 w-px bg-surface-300" />

                    <div className="space-y-6">
                      {mockTicket.timeline.map((event, i) => (
                        <div key={i} className="flex gap-4">
                          <div className="relative z-10 flex-shrink-0">
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center ${
                                event.status === "done"
                                  ? "bg-green-500"
                                  : event.status === "active"
                                  ? "bg-blue-500 animate-pulse"
                                  : "bg-surface-300"
                              }`}
                            >
                              {event.status === "done" ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                              ) : event.status === "active" ? (
                                <Wrench className="w-3 h-3 text-white" />
                              ) : (
                                <div className="w-2 h-2 rounded-full bg-gray-500" />
                              )}
                            </div>
                          </div>
                          <div className={event.status === "pending" ? "opacity-40" : ""}>
                            <div className="flex items-center gap-2 mb-0.5">
                              <p className="text-sm font-semibold text-white">{event.title}</p>
                              {event.status === "active" && (
                                <span className="badge badge-blue text-[9px] !py-0.5">LIVE</span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 mb-0.5">{event.time}</p>
                            <p className="text-xs text-gray-400">{event.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right sidebar */}
                <div className="space-y-6">
                  {/* Technician */}
                  <div className="glass-card rounded-2xl p-6">
                    <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                      <User className="w-4 h-4 text-blue-400" />
                      Assigned Technician
                    </h4>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold text-white">
                        {mockTicket.technician.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-white">{mockTicket.technician.name}</p>
                        <p className="text-xs text-gray-500">{mockTicket.technician.exp}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 mt-3">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="text-sm text-white font-medium">{mockTicket.technician.rating}</span>
                      <span className="text-xs text-gray-500 ml-1">rating</span>
                    </div>
                  </div>

                  {/* Job Card */}
                  <div className="glass-card rounded-2xl p-6">
                    <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-400" />
                      Job Card
                    </h4>
                    <p className="text-xs text-gray-500 mb-2">ID: {mockTicket.jobCard.id}</p>
                    <p className="text-sm text-gray-300 mb-3">{mockTicket.jobCard.diagnosis}</p>
                    <div className="space-y-1.5 mb-4">
                      <p className="text-xs text-gray-500 uppercase tracking-wider">Parts Used</p>
                      {mockTicket.jobCard.partsUsed.map((part, i) => (
                        <p key={i} className="text-xs text-gray-400 flex items-center gap-1.5">
                          <Package className="w-3 h-3 text-green-400" />
                          {part}
                        </p>
                      ))}
                    </div>
                    <button className="btn-secondary w-full justify-center text-sm" id="track-download-jobcard">
                      <span className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Download Job Card
                      </span>
                    </button>
                  </div>

                  {/* Invoice */}
                  <div className="glass-card rounded-2xl p-6">
                    <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                      <FileText className="w-4 h-4 text-green-400" />
                      Invoice
                    </h4>
                    <p className="text-2xl font-bold text-white mb-1">{mockTicket.totalCost}</p>
                    <p className="text-xs text-gray-500 mb-4">Payment due on completion</p>
                    <button className="btn-secondary w-full justify-center text-sm" id="track-download-invoice">
                      <span className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Download Invoice
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
