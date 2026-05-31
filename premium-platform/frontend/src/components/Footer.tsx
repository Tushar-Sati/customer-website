"use client";

import Link from "next/link";
import {
  Tv,
  Phone,
  MapPin,
  MessageSquare,
  ChevronRight,
  Shield,
  Clock,
  Award,
  ExternalLink,
} from "lucide-react";

const PHONE = "+91 98991 47254";
const PHONE_LINK = "tel:+919899147254";
const WHATSAPP_LINK = "https://wa.me/919899147254";
const MAPS_URL = "https://www.google.com/maps/place/Dinesh+Electronics+(Led+Repair%2F+Chip+level+repair)/@28.689263,77.4805864";
const ADDRESS = "Gali No. 3, Balaji Enclave, Kailash Puram, Krishna Garden Colony, Sadarpur, Ghaziabad, UP 201013";

const footerLinks = {
  Services: [
    { label: "LED TV Repair", href: "/services" },
    { label: "OLED/QLED Repair", href: "/services" },
    { label: "Chip Level Repair", href: "/services" },
    { label: "Power Supply Repair", href: "/services" },
    { label: "Panel Replacement", href: "/services" },
  ],
  "Quick Links": [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Track Repair", href: "/track" },
  ],
  Support: [
    { label: "Book a Repair", href: "/book" },
    { label: "Customer Reviews", href: "/reviews" },
    { label: "Warranty Policy", href: "/about#warranty" },
    { label: "FAQ", href: "/contact#contact-faq" },
  ],
};

const stats = [
  { icon: Shield, label: "90-Day Warranty", desc: "On all repairs" },
  { icon: Clock, label: "Same-Day Service", desc: "In most cases" },
  { icon: Award, label: "5.0★ Google Rating", desc: "129+ reviews" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Gradient separator */}
      <div className="h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      {/* Trust banner */}
      <div className="border-b border-white/5">
        <div className="container-narrow px-6 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <stat.icon className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{stat.label}</p>
                  <p className="text-xs text-gray-500">{stat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-narrow px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <Tv className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-bold text-white" style={{ fontFamily: "'Syne', sans-serif" }}>
                  Dinesh <span className="text-blue-400">Electronics</span>
                </span>
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-6 max-w-xs">
              Expert LED TV repair &amp; chip level repair service in Ghaziabad.
              Genuine parts, doorstep service, and 90-day warranty on every repair.
            </p>
            <div className="space-y-3">
              <a href={PHONE_LINK} className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-blue-400" />
                {PHONE}
              </a>
              <a href={WHATSAPP_LINK} target="_blank" className="flex items-center gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                <MessageSquare className="w-4 h-4 text-green-400" />
                WhatsApp: {PHONE}
              </a>
              <a href={MAPS_URL} target="_blank" className="flex items-start gap-3 text-sm text-gray-400 hover:text-white transition-colors">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>{ADDRESS}</span>
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-300 transition-colors"
                    >
                      <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="container-narrow px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Dinesh Electronics. All rights reserved.
          </p>
          <a
            href={MAPS_URL}
            target="_blank"
            className="flex items-center gap-2 text-xs text-gray-500 hover:text-blue-400 transition-colors"
          >
            <MapPin className="w-3 h-3" /> View on Google Maps <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Background orb */}
      <div className="orb orb-blue w-96 h-96 -bottom-48 -left-48" />
    </footer>
  );
}
