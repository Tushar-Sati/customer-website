"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Star, MapPin, ThumbsUp, Quote, ArrowRight, Sparkles, Filter } from "lucide-react";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const reviews = [
  {
    name: "Priya Sharma",
    location: "Ghaziabad, UP",
    rating: 5,
    date: "2 weeks ago",
    service: "Samsung QLED Panel Replacement",
    text: "My Samsung 65\" QLED had a dead zone that kept growing. I was quoted an exorbitant amount at the Samsung center. Dinesh did the same repair for a fraction of the cost with an original panel. Same-day service, unbelievable!",
    avatar: "PS",
    color: "from-blue-500 to-cyan-400",
    verified: true,
  },
  {
    name: "Rahul Verma",
    location: "Gurugram, HR",
    rating: 5,
    date: "1 month ago",
    service: "LG OLED Burn-In Fix",
    text: "The booking was seamless — I picked a slot online and Dinesh showed up right on time. He diagnosed the burn-in issue, explained the fix with photos, and my LG C2 looks brand new. 10/10.",
    avatar: "RV",
    color: "from-purple-500 to-pink-400",
    verified: true,
  },
  {
    name: "Ananya Gupta",
    location: "Delhi, DL",
    rating: 5,
    date: "3 weeks ago",
    service: "Mi TV Motherboard Repair",
    text: "My Mi 55\" stopped turning on after a power surge. Local shops said it was a goner. Dinesh replaced the motherboard in 3 hours. Saved me from buying an expensive new TV!",
    avatar: "AG",
    color: "from-emerald-500 to-teal-400",
    verified: true,
  },
  {
    name: "Sanjay Reddy",
    location: "Faridabad, HR",
    rating: 5,
    date: "1 month ago",
    service: "Sony BRAVIA Backlight Repair",
    text: "Excellent experience from booking to completion. The technician was professional, explained everything, and the repair was done at my home. My Sony BRAVIA's picture is perfect again.",
    avatar: "SR",
    color: "from-amber-500 to-orange-400",
    verified: true,
  },
  {
    name: "Kavita Joshi",
    location: "Ghaziabad, UP",
    rating: 4,
    date: "2 months ago",
    service: "TCL Smart TV Software Fix",
    text: "My TCL Android TV was constantly crashing. The remote diagnosis was surprisingly effective — they fixed it over a video call in 30 minutes. Didn't even need a home visit!",
    avatar: "KJ",
    color: "from-rose-500 to-pink-400",
    verified: true,
  },
  {
    name: "Suresh Patel",
    location: "Sadarpur, Ghaziabad",
    rating: 5,
    date: "2 weeks ago",
    service: "Annual Maintenance Plan",
    text: "Signed up for the AMC after my first repair. Had a free inspection last week — they cleaned internals, updated firmware, and recalibrated colors. My 3-year-old TV looks like new!",
    avatar: "AP",
    color: "from-indigo-500 to-blue-400",
    verified: true,
  },
];

const ratingBreakdown = [
  { stars: 5, count: 892, percent: 87 },
  { stars: 4, count: 98, percent: 10 },
  { stars: 3, count: 22, percent: 2 },
  { stars: 2, count: 5, percent: 0.5 },
  { stars: 1, count: 3, percent: 0.3 },
];

export default function ReviewsPage() {
  const [filter, setFilter] = useState<number | null>(null);
  const filtered = filter ? reviews.filter((r) => r.rating === filter) : reviews;

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <div className="orb orb-purple w-[500px] h-[500px] -top-64 left-1/2" />

        <div className="container-narrow relative z-10 px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="badge badge-amber mb-4 inline-flex"
          >
            <Star className="w-3 h-3" /> Customer Reviews
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Hear From Our{" "}
            <span className="gradient-text-warm">Happy Customers</span>
          </motion.h1>
        </div>
      </section>

      {/* Rating Summary */}
      <section className="border-y border-white/5 py-12">
        <div className="container-narrow px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Score */}
            <div className="text-center md:text-left">
              <p className="text-7xl font-extrabold text-white mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
                4.9
              </p>
              <div className="flex items-center gap-1 justify-center md:justify-start mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>
              <p className="text-sm text-gray-500">Based on 1,020 verified reviews</p>
            </div>

            {/* Breakdown */}
            <div className="space-y-3">
              {ratingBreakdown.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-sm text-gray-400 w-12">{item.stars} star</span>
                  <div className="flex-1 h-2 bg-surface-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.8 }}
                      className="h-full bg-amber-400 rounded-full"
                    />
                  </div>
                  <span className="text-xs text-gray-500 w-10 text-right">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Filter + Reviews */}
      <section className="section-padding" id="reviews-grid">
        <div className="container-narrow">
          {/* Filter */}
          <div className="flex items-center gap-3 mb-10 flex-wrap">
            <Filter className="w-4 h-4 text-gray-500" />
            <button
              onClick={() => setFilter(null)}
              className={`px-4 py-1.5 rounded-full text-sm transition-all ${
                filter === null
                  ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                  : "text-gray-500 hover:text-white border border-white/5 hover:border-white/10"
              }`}
            >
              All
            </button>
            {[5, 4, 3].map((n) => (
              <button
                key={n}
                onClick={() => setFilter(n)}
                className={`px-4 py-1.5 rounded-full text-sm transition-all flex items-center gap-1 ${
                  filter === n
                    ? "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                    : "text-gray-500 hover:text-white border border-white/5 hover:border-white/10"
                }`}
              >
                {n} <Star className="w-3 h-3 fill-current" />
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((review, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card rounded-2xl p-6"
                id={`review-${i}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-full bg-gradient-to-br ${review.color} flex items-center justify-center text-sm font-bold text-white`}
                    >
                      {review.avatar}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-white">{review.name}</p>
                        {review.verified && (
                          <span className="badge badge-green text-[9px] !py-0.5 !px-1.5">Verified</span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {review.location} • {review.date}
                      </p>
                    </div>
                  </div>
                  <Quote className="w-6 h-6 text-blue-500/20" />
                </div>

                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                  {Array.from({ length: 5 - review.rating }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 text-gray-700" />
                  ))}
                </div>

                <p className="text-xs text-blue-400 mb-3 font-medium">{review.service}</p>
                <p className="text-sm text-gray-300 leading-relaxed">{review.text}</p>

                <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-2">
                  <ThumbsUp className="w-4 h-4 text-gray-600" />
                  <span className="text-xs text-gray-600">Helpful</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding border-t border-white/5">
        <div className="container-narrow text-center">
          <h2 className="text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "'Syne', sans-serif" }}>
            Ready to join our happy customers?
          </h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">
            Book your repair today and experience the Dinesh Electronics difference.
          </p>
          <Link href="/book" className="btn-primary text-base">
            <span className="flex items-center gap-2">
              Book a Repair <ArrowRight className="w-5 h-5" />
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </>
  );
}
