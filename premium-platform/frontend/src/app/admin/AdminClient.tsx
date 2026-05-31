"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Ticket,
  Calendar,
  FileText,
  Users,
  Settings,
  LogOut,
  Tv,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
  AlertCircle,
  Wrench,
  Package,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
  Star,
  Search,
  Bell,
  ChevronRight,
  Filter,
  MoreVertical,
  Eye,
  Edit,
  Download,
  Plus,
} from "lucide-react";

/* ─── Data ─── */
const statCards = [
  {
    title: "Total Tickets",
    value: "1,247",
    change: "+12.5%",
    trend: "up",
    icon: Ticket,
    color: "from-blue-500 to-blue-600",
  },
  {
    title: "Revenue (MTD)",
    value: "₹4,82,500",
    change: "+8.3%",
    trend: "up",
    icon: DollarSign,
    color: "from-emerald-500 to-emerald-600",
  },
  {
    title: "Active Repairs",
    value: "38",
    change: "-2.1%",
    trend: "down",
    icon: Wrench,
    color: "from-amber-500 to-amber-600",
  },
  {
    title: "Avg. Rating",
    value: "4.9",
    change: "+0.1",
    trend: "up",
    icon: Star,
    color: "from-purple-500 to-purple-600",
  },
];

const pipelineStages = [
  {
    stage: "New",
    color: "bg-blue-500",
    count: 12,
    tickets: [
      { id: "TFP-1901", customer: "Ravi K.", device: "Sony 55\" BRAVIA", issue: "No Display", time: "10m ago" },
      { id: "TFP-1900", customer: "Sneha M.", device: "LG 43\" OLED", issue: "Color Issue", time: "1h ago" },
      { id: "TFP-1899", customer: "Rajesh S.", device: "Samsung 65\" QLED", issue: "No Power", time: "2h ago" },
    ],
  },
  {
    stage: "Diagnosed",
    color: "bg-amber-500",
    count: 8,
    tickets: [
      { id: "TFP-1895", customer: "Priya S.", device: "Samsung 55\" QLED", issue: "Panel Dead Zone", time: "5h ago" },
      { id: "TFP-1893", customer: "Suresh P.", device: "Mi 43\" LED", issue: "Backlight", time: "8h ago" },
    ],
  },
  {
    stage: "In Repair",
    color: "bg-purple-500",
    count: 15,
    tickets: [
      { id: "TFP-1847", customer: "Rahul V.", device: "Samsung 55\" QLED", issue: "Panel Replace", time: "1d ago" },
      { id: "TFP-1845", customer: "Ananya G.", device: "LG 55\" OLED", issue: "Burn-In Fix", time: "1d ago" },
      { id: "TFP-1842", customer: "Kavita J.", device: "TCL 50\" Android", issue: "Motherboard", time: "2d ago" },
    ],
  },
  {
    stage: "QC Check",
    color: "bg-cyan-500",
    count: 5,
    tickets: [
      { id: "TFP-1840", customer: "Sanjay R.", device: "Sony 65\" BRAVIA", issue: "Backlight Done", time: "2d ago" },
    ],
  },
  {
    stage: "Completed",
    color: "bg-green-500",
    count: 18,
    tickets: [
      { id: "TFP-1838", customer: "Neha K.", device: "OnePlus 43\" LED", issue: "HDMI Port", time: "3d ago" },
      { id: "TFP-1835", customer: "Manoj M.", device: "Panasonic 55\"", issue: "Power Supply", time: "3d ago" },
    ],
  },
];

const recentTickets = [
  { id: "TFP-1901", customer: "Ravi Kumar", device: "Sony BRAVIA 55\"", status: "New", statusColor: "badge-blue", date: "Today, 10:45 AM", amount: "—" },
  { id: "TFP-1900", customer: "Sneha Mehta", device: "LG OLED 43\"", status: "New", statusColor: "badge-blue", date: "Today, 9:30 AM", amount: "—" },
  { id: "TFP-1899", customer: "Rajesh Singh", device: "Samsung QLED 65\"", status: "Diagnosed", statusColor: "badge-amber", date: "Yesterday", amount: "₹12,500" },
  { id: "TFP-1895", customer: "Priya Sharma", device: "Samsung QLED 55\"", status: "In Repair", statusColor: "badge-blue", date: "May 27", amount: "₹8,500" },
  { id: "TFP-1893", customer: "Suresh Patel", device: "Mi LED 43\"", status: "In Repair", statusColor: "badge-blue", date: "May 27", amount: "₹3,200" },
  { id: "TFP-1847", customer: "Rahul Verma", device: "Samsung QLED 55\"", status: "QC Check", statusColor: "badge-green", date: "May 25", amount: "₹8,500" },
  { id: "TFP-1845", customer: "Ananya Gupta", device: "LG OLED 55\"", status: "Completed", statusColor: "badge-green", date: "May 25", amount: "₹15,000" },
];

const sidebarLinks = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Ticket, label: "Tickets" },
  { icon: Calendar, label: "Calendar" },
  { icon: FileText, label: "Job Cards" },
  { icon: Package, label: "Inventory" },
  { icon: Users, label: "Lead Engineer" },
  { icon: BarChart3, label: "Analytics" },
  { icon: Settings, label: "Settings" },
];

export default function AdminPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen overflow-hidden bg-surface-0">
      {/* ═══ Sidebar ═══ */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } flex-shrink-0 border-r border-white/5 flex flex-col transition-all duration-300 bg-surface-50`}
      >
        {/* Logo */}
        <div className="p-5 flex items-center gap-2.5 border-b border-white/5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center flex-shrink-0">
            <Tv className="w-5 h-5 text-white" />
          </div>
          {sidebarOpen && (
            <div>
              <span className="text-lg font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                Dinesh <span className="text-blue-400">Electronics</span>
              </span>
              <span className="block text-[10px] text-gray-600 -mt-0.5">Admin Panel</span>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {sidebarLinks.map((link, i) => (
            <button
              key={i}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                link.active
                  ? "bg-blue-500/10 text-blue-400 font-semibold"
                  : "text-gray-500 hover:text-white hover:bg-white/5"
              }`}
            >
              <link.icon className="w-5 h-5 flex-shrink-0" />
              {sidebarOpen && <span>{link.label}</span>}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-white/5">
          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-gray-500 hover:text-red-400 hover:bg-red-500/5 transition-all">
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* ═══ Main Content ═══ */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 glass border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
              Dashboard
            </h1>
            <p className="text-xs text-gray-500">Welcome back, Admin</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search tickets..."
                className="pl-10 pr-4 py-2 bg-white/5 border border-white/5 rounded-lg text-sm text-gray-300 focus:outline-none focus:border-blue-500/30 w-64"
                id="admin-search"
              />
            </div>
            <button className="relative p-2 text-gray-500 hover:text-white transition-colors" id="admin-notifications">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-sm font-bold text-white">
              A
            </div>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* ═══ Stat Cards ═══ */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {statCards.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-2xl p-5"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <div
                    className={`flex items-center gap-1 text-xs font-semibold ${
                      stat.trend === "up" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {stat.trend === "up" ? (
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5" />
                    )}
                    {stat.change}
                  </div>
                </div>
                <p className="text-2xl font-bold text-white mb-0.5">{stat.value}</p>
                <p className="text-xs text-gray-500">{stat.title}</p>
              </motion.div>
            ))}
          </div>

          {/* ═══ Kanban Pipeline ═══ */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                Repair Pipeline
              </h2>
              <button className="btn-secondary text-xs !py-2 !px-3" id="admin-new-ticket">
                <span className="flex items-center gap-1.5">
                  <Plus className="w-4 h-4" />
                  New Ticket
                </span>
              </button>
            </div>

            <div className="flex gap-4 overflow-x-auto pb-4">
              {pipelineStages.map((stage, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="flex-shrink-0 w-64"
                >
                  {/* Stage header */}
                  <div className="flex items-center gap-2 mb-3 px-1">
                    <div className={`w-2.5 h-2.5 rounded-full ${stage.color}`} />
                    <span className="text-sm font-semibold text-white">{stage.stage}</span>
                    <span className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded-full ml-auto">
                      {stage.count}
                    </span>
                  </div>

                  {/* Cards */}
                  <div className="space-y-2">
                    {stage.tickets.map((ticket, j) => (
                      <div
                        key={j}
                        className="glass-card rounded-xl p-3.5 cursor-pointer group"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-mono text-gray-500">{ticket.id}</span>
                          <MoreVertical className="w-4 h-4 text-gray-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-sm font-semibold text-white mb-1">{ticket.customer}</p>
                        <p className="text-xs text-gray-400 mb-2">{ticket.device}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] text-gray-500 bg-white/5 px-2 py-0.5 rounded">
                            {ticket.issue}
                          </span>
                          <span className="text-[10px] text-gray-600">{ticket.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ═══ Recent Tickets Table ═══ */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-white/5">
              <h2 className="text-lg font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                Recent Tickets
              </h2>
              <div className="flex items-center gap-2">
                <button className="btn-secondary text-xs !py-1.5 !px-3" id="admin-filter">
                  <span className="flex items-center gap-1.5">
                    <Filter className="w-3.5 h-3.5" />
                    Filter
                  </span>
                </button>
                <button className="btn-secondary text-xs !py-1.5 !px-3" id="admin-export">
                  <span className="flex items-center gap-1.5">
                    <Download className="w-3.5 h-3.5" />
                    Export
                  </span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/5">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ticket</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Device</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTickets.map((ticket, i) => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3.5">
                        <span className="text-sm font-mono text-blue-400">{ticket.id}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm text-white">{ticket.customer}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm text-gray-400">{ticket.device}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className={`badge ${ticket.statusColor} text-[10px]`}>{ticket.status}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm text-gray-500">{ticket.date}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="text-sm text-white font-medium">{ticket.amount}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <button className="p-1.5 text-gray-500 hover:text-blue-400 transition-colors rounded-lg hover:bg-blue-500/10">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 text-gray-500 hover:text-amber-400 transition-colors rounded-lg hover:bg-amber-500/10">
                            <Edit className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ═══ Bottom Row: Quick Stats ═══ */}
          <div className="grid sm:grid-cols-3 gap-6">
            {/* Today's Schedule */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-blue-400" />
                Today&apos;s Schedule
              </h3>
              <div className="space-y-3">
                {[
                  { time: "10:00 AM", text: "Sony BRAVIA repair — Ravi K.", status: "upcoming" },
                  { time: "11:30 AM", text: "LG OLED diagnosis — Sneha M.", status: "upcoming" },
                  { time: "2:00 PM", text: "Samsung QC check — Rahul V.", status: "upcoming" },
                  { time: "4:00 PM", text: "Mi LED backlight — Suresh P.", status: "upcoming" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm">
                    <span className="text-xs font-mono text-gray-500 w-16">{item.time}</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    <span className="text-gray-300 text-xs">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Technicians */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Users className="w-4 h-4 text-purple-400" />
                Lead Engineer
              </h3>
              <div className="space-y-3">
                {[
                  { name: "Dinesh", title: "Senior TV Repair Engineer", repairs: 245, rating: 5.0, avatar: "D", color: "from-purple-500 to-pink-500" },
                ].map((tech, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${tech.color} flex items-center justify-center text-[10px] font-bold text-white`}>
                      {tech.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white font-medium truncate">{tech.name}</p>
                      <p className="text-[10px] text-gray-500">{tech.title} • {tech.repairs} repairs</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span className="text-xs text-white">{tech.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue Breakdown */}
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-emerald-400" />
                Revenue by Service
              </h3>
              <div className="space-y-3">
                {[
                  { service: "Panel Replacement", amount: "₹2,45,000", pct: 51, color: "bg-blue-500" },
                  { service: "Motherboard Repair", amount: "₹98,000", pct: 20, color: "bg-purple-500" },
                  { service: "Backlight Fix", amount: "₹72,500", pct: 15, color: "bg-cyan-500" },
                  { service: "Software/Other", amount: "₹67,000", pct: 14, color: "bg-amber-500" },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-400">{item.service}</span>
                      <span className="text-white font-medium">{item.amount}</span>
                    </div>
                    <div className="h-1.5 bg-surface-200 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
