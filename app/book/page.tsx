"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingFormSchema, type BookingFormValues } from "@/lib/validations";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { v4 as uuidv4 } from "uuid";
import {
  User,
  Tv,
  MessageSquare,
  MapPin,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Zap,
  Shield,
  Clock,
  Phone,
  Calendar,
  Copy,
  Check,
  AlertCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Link from "next/link";

/* ─── Steps config ─── */
const STEPS = [
  { id: 1, label: "Your Info", icon: User },
  { id: 2, label: "TV Info", icon: Tv },
  { id: 3, label: "Issue", icon: MessageSquare },
  { id: 4, label: "Address", icon: MapPin },
  { id: 5, label: "Appointment", icon: Calendar },
  { id: 6, label: "Confirm", icon: CheckCircle2 },
];

const TV_BRANDS = [
  "Samsung", "LG", "Sony", "Mi / Xiaomi", "OnePlus", "TCL",
  "Panasonic", "Philips", "Vu", "Hisense", "Toshiba", "Realme", "Other",
];

const TV_TYPES = [
  "Smart TV LED", "Smart TV OLED", "Smart TV QLED", "4K Ultra HD LED", "HD Smart LED", "Other",
];

const TV_SIZES = [
  "32\"", "43\"", "55\"", "65\"", "75\"", "Other",
];

const SERVICE_CATEGORIES = [
  "Display Issue", "Sound Issue", "Power Issue / No Power", "Screen Flickering", "Software / Apps", "Hardware / Ports", "Other",
];

const ISSUE_TYPES = [
  "No Display / Black Screen",
  "Flickering / Lines on Screen",
  "No Sound",
  "Remote / Input Issues",
  "Software / Freezing",
  "Panel Crack / Physical Damage",
  "Power Not Turning On",
  "Backlight Issue",
  "Other / Not Sure",
];

const TIME_SLOTS = [
  "09:00 AM – 11:00 AM",
  "11:00 AM – 01:00 PM",
  "01:00 PM – 03:00 PM",
  "03:00 PM – 05:00 PM",
  "05:00 PM – 07:00 PM",
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 80 : -80, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -80 : 80, opacity: 0 }),
};

/* ─── Helpers ─── */
function getTodayString() {
  return new Date().toISOString().split("T")[0];
}

function getMaxDateString() {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString().split("T")[0];
}

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<{ ticketNumber: string; mobile?: string } | null>(null);
  const [images, setImages] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState("");
  const [copied, setCopied] = useState(false);

  // Local state for date/slot (not hooked into react-hook-form to keep things simple)
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    trigger,
    getValues,
    setValue,
    watch,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: { urgencyLevel: "Normal" },
  });

  const tvBrand = watch("tvBrand");
  const tvType = watch("tvType");
  const tvSize = watch("tvSize");
  const issueCategory = watch("issueCategory");
  const issueDescription = watch("issueDescription");
  const name = watch("name");
  const mobile = watch("mobile");
  const address = watch("address");
  const city = watch("city");
  const pincode = watch("pincode");

  const goNext = async (fields: (keyof BookingFormValues)[]) => {
    const valid = await trigger(fields);
    if (valid) {
      setDirection(1);
      setStep((s) => s + 1);
    }
  };

  const goBack = () => {
    setDirection(-1);
    setStep((s) => s - 1);
  };

  /* ─── File upload ─── */
  const handleFileUploads = async (): Promise<string[]> => {
    const urls: string[] = [];
    if (images.length === 0) return urls;
    setUploadProgress("Uploading photos…");
    for (const file of images) {
      const fileExt = file.name.split(".").pop();
      const fileName = `${uuidv4()}.${fileExt}`;
      const filePath = `customer-uploads/${fileName}`;
      const { error } = await supabase.storage
        .from("tv-images")
        .upload(filePath, file, { cacheControl: "3600", upsert: false });
      if (error) throw new Error("Failed to upload diagnostic images");
      const { data: { publicUrl } } = supabase.storage
        .from("tv-images")
        .getPublicUrl(filePath);
      urls.push(publicUrl);
    }
    return urls;
  };

  /* ─── Submit ─── */
  const onSubmit = async (data: BookingFormValues) => {
    setIsSubmitting(true);
    try {
      const imageUrls = await handleFileUploads();
      const res = await fetch("/api/public/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          preferredDate: selectedDate || undefined,
          preferredSlot: selectedSlot || undefined,
          imageUrls,
        }),
      });
      const result = await res.json();
      if (res.ok) {
        setSuccessData({
          ticketNumber: result.ticketNumber,
          mobile: data.mobile
        });
      } else {
        alert(result.error || "Something went wrong. Please check your connection.");
      }
    } catch (err: any) {
      alert(err.message || "Failed to submit booking. Please try again.");
    } finally {
      setIsSubmitting(false);
      setUploadProgress("");
    }
  };

  const handleCopyTicket = () => {
    if (successData?.ticketNumber) {
      navigator.clipboard.writeText(successData.ticketNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Shared styling for selectable buttons
  const getSelectableClass = (isSelected: boolean) => {
    return `py-2.5 px-3 rounded-xl text-sm font-medium border transition-all duration-300 ${
      isSelected
        ? "border-blue-500 bg-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.5)] text-white scale-105"
        : "border-gray-700 bg-neutral-900 text-gray-400 hover:border-blue-500/50 hover:text-white"
    }`;
  };

  /* ─── Success Screen ─── */
  if (successData) {
    return (
      <div className="min-h-screen bg-premium-layered flex flex-col items-center justify-center px-4 py-12">
        <div className="floating-particles" />
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card rounded-3xl p-8 max-w-lg w-full"
        >
          {/* Success header */}
          <div className="text-center mb-6">
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10 text-green-400" />
            </div>
            <h2 className="text-3xl font-extrabold text-white mb-2" style={{ fontFamily: "'Syne', sans-serif" }}>
              Booking Confirmed!
            </h2>
            <p className="text-gray-400 text-sm">Your request is received. Dinesh will call you shortly to confirm the visit.</p>
          </div>

          {/* Ticket number box */}
          <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6 text-center">
            <span className="block text-xs text-gray-500 mb-2 uppercase tracking-wider">Your Ticket Number</span>
            <span className="font-mono text-4xl font-bold text-blue-400 tracking-widest">{successData.ticketNumber}</span>
            <button
              onClick={handleCopyTicket}
              className="mt-3 flex items-center gap-2 mx-auto text-sm text-gray-400 hover:text-white transition-colors px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied!" : "Copy Ticket Number"}
            </button>
          </div>

          {/* IMPORTANT notice */}
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-5 mb-6">
            <div className="flex items-start gap-3 mb-3">
              <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <h3 className="font-bold text-amber-300 text-base">IMPORTANT — Save Your Ticket Number</h3>
            </div>
            <p className="text-sm text-amber-200/80 mb-4">
              Please save or write down your Ticket Number. You will need it for:
            </p>
            <ul className="space-y-1.5 text-sm text-amber-100/80">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" /> Repair Tracking</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" /> Service Updates</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" /> Follow-up Support</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0" /> Future Communication</li>
            </ul>
            <p className="text-xs text-amber-300/70 mt-3 border-t border-amber-500/20 pt-3">
              To check your repair status, visit the <strong>"Track Repair"</strong> section and enter your Ticket Number along with your registered mobile number.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col gap-3">
            <Link
              href={`/track?ticket=${successData.ticketNumber}&mobile=${successData.mobile || ""}`}
              className="btn-primary flex items-center justify-center gap-2 py-3 rounded-xl font-semibold"
            >
              Track Your Repair
            </Link>
            <Link
              href="/book"
              onClick={() => setSuccessData(null)}
              className="text-center py-3 rounded-xl border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-colors font-semibold text-sm"
            >
              Book Another Request
            </Link>
            <Link
              href="/"
              className="text-center py-2 text-gray-500 hover:text-gray-300 transition-colors text-sm"
            >
              Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-premium-layered">
      <div className="floating-particles" />
      <div className="blur-blob blob-blue -top-64 -right-64" />
      <div className="blur-blob blob-purple bottom-0 -left-48" />
      <Navbar />

      <div className="pt-28 pb-16 px-4">
        <div className="max-w-2xl mx-auto">

          {/* Page Header */}
          <div className="text-center mb-10">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="badge badge-blue mb-3 inline-flex gap-1.5"
            >
              <Zap className="w-3 h-3" /> Book a Repair
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl font-extrabold text-white"
              style={{ fontFamily: "'Syne', sans-serif" }}
            >
              Schedule Your{" "}
              <span className="gradient-text">TV Repair</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 mt-2 text-sm"
            >
              Free inspection • Doorstep service • 90-day warranty
            </motion.p>
          </div>

          {/* Step Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between relative">
              <div className="absolute top-5 left-0 right-0 h-0.5 bg-white/10 z-0" />
              <div
                className="absolute top-5 left-0 h-0.5 bg-blue-500 z-0 transition-all duration-500"
                style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
              />
              {STEPS.map((s) => {
                const Icon = s.icon;
                const done = step > s.id;
                const active = step === s.id;
                return (
                  <div key={s.id} className="flex flex-col items-center gap-2 z-10">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                        done
                          ? "bg-blue-500 border-blue-500"
                          : active
                          ? "bg-blue-500/20 border-blue-500"
                          : "bg-white/5 border-white/10"
                      }`}
                    >
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      ) : (
                        <Icon className={`w-5 h-5 ${active ? "text-blue-400" : "text-gray-500"}`} />
                      )}
                    </div>
                    <span className={`text-[10px] font-medium hidden sm:block ${active ? "text-blue-400" : done ? "text-gray-400" : "text-gray-600"}`}>
                      {s.label}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-xs text-gray-500 mt-4 text-center">Step {step} of {STEPS.length}</p>
          </div>

          {/* Card */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 overflow-hidden">
            <form onSubmit={handleSubmit(onSubmit)}>
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                >

                  {/* ── STEP 1: Customer Info ── */}
                  {step === 1 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                          Your Information
                        </h2>
                        <p className="text-sm text-gray-500">We'll use this to contact you for the appointment.</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Full Name *</label>
                        <input
                          {...register("name")}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 outline-none focus:border-blue-500 transition-colors"
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Mobile Number *</label>
                        <input
                          {...register("mobile")}
                          type="tel"
                          placeholder="e.g. 9899147254"
                          className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 outline-none focus:border-blue-500 transition-colors"
                        />
                        {errors.mobile && <p className="text-red-400 text-xs mt-1">{errors.mobile.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email <span className="text-gray-600">(Optional)</span></label>
                        <input
                          {...register("email")}
                          type="email"
                          placeholder="e.g. rahul@gmail.com"
                          className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 outline-none focus:border-blue-500 transition-colors"
                        />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                      </div>
                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          onClick={() => goNext(["name", "mobile", "email"])}
                          className="btn-primary flex items-center gap-2 px-8 py-3 rounded-xl"
                        >
                          Next <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ── STEP 2: TV Info ── */}
                  {step === 2 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                          TV Information
                        </h2>
                        <p className="text-sm text-gray-500">Tell us about your television specifications.</p>
                      </div>

                      {/* TV Brand */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">TV Brand *</label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {TV_BRANDS.map((brand) => (
                            <button
                              key={brand}
                              type="button"
                              onClick={() => setValue("tvBrand", brand, { shouldValidate: true, shouldDirty: true, shouldTouch: true })}
                              className={getSelectableClass(tvBrand === brand)}
                            >
                              {brand}
                            </button>
                          ))}
                        </div>
                        <input type="hidden" {...register("tvBrand")} />
                        {errors.tvBrand && <p className="text-red-400 text-xs mt-1">{errors.tvBrand.message}</p>}
                      </div>

                      {/* TV Type */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">TV Type <span className="text-gray-600">(Optional)</span></label>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {TV_TYPES.map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setValue("tvType", type, { shouldValidate: true, shouldDirty: true, shouldTouch: true })}
                              className={getSelectableClass(tvType === type)}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                        <input type="hidden" {...register("tvType")} />
                      </div>

                      {/* TV Size */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">TV Screen Size <span className="text-gray-600">(Optional)</span></label>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {TV_SIZES.map((size) => (
                            <button
                              key={size}
                              type="button"
                              onClick={() => setValue("tvSize", size, { shouldValidate: true, shouldDirty: true, shouldTouch: true })}
                              className={getSelectableClass(tvSize === size)}
                            >
                              {size}
                            </button>
                          ))}
                        </div>
                        <input type="hidden" {...register("tvSize")} />
                      </div>

                      {/* TV Model */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">TV Model Number <span className="text-gray-600">(Optional)</span></label>
                        <input
                          {...register("tvModel")}
                          placeholder="e.g. UA55TU8000"
                          className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>

                      {/* Photo upload */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Upload TV Photos <span className="text-gray-600">(Optional)</span></label>
                        <label className="flex flex-col items-center justify-center w-full h-28 border-2 border-dashed border-white/10 rounded-xl cursor-pointer hover:border-blue-500/50 transition-colors bg-white/5">
                          <Tv className="w-6 h-6 text-gray-600 mb-2" />
                          <span className="text-xs text-gray-500">
                            {images.length > 0 ? `${images.length} photo(s) selected` : "Click to upload photos of your TV"}
                          </span>
                          <input
                            type="file"
                            multiple
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => e.target.files && setImages(Array.from(e.target.files))}
                          />
                        </label>
                      </div>

                      <div className="flex justify-between pt-2">
                        <button type="button" onClick={goBack} className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-colors">
                          <ChevronLeft className="w-4 h-4" /> Back
                        </button>
                        <button type="button" onClick={() => goNext(["tvBrand"])} className="btn-primary flex items-center gap-2 px-8 py-3 rounded-xl">
                          Next <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ── STEP 3: Issue Description ── */}
                  {step === 3 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                          Describe the Issue
                        </h2>
                        <p className="text-sm text-gray-500">What symptoms or problems are you experiencing?</p>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Service Category *</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {SERVICE_CATEGORIES.map((cat) => (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => setValue("issueCategory", cat, { shouldValidate: true, shouldDirty: true, shouldTouch: true })}
                              className={getSelectableClass(issueCategory === cat)}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                        <input type="hidden" {...register("issueCategory")} />
                        {errors.issueCategory && <p className="text-red-400 text-xs mt-1">{errors.issueCategory.message}</p>}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Issue Type</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {ISSUE_TYPES.map((issue) => (
                            <button
                              key={issue}
                              type="button"
                              onClick={() => setValue("issueDescription", issue, { shouldValidate: true, shouldDirty: true, shouldTouch: true })}
                              className={getSelectableClass(issueDescription === issue)}
                            >
                              {issue}
                            </button>
                          ))}
                        </div>
                        <input type="hidden" {...register("issueDescription")} />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Additional Details <span className="text-gray-600">(Optional)</span></label>
                        <textarea
                          placeholder="Describe in more detail (e.g. heard a loud pop, vertical lines appeared)..."
                          defaultValue={issueDescription}
                          onChange={(e) => setValue("issueDescription", e.target.value)}
                          className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 outline-none focus:border-blue-500 transition-colors min-h-[90px] resize-none"
                        />
                      </div>

                      <div className="flex justify-between pt-2">
                        <button type="button" onClick={goBack} className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-colors">
                          <ChevronLeft className="w-4 h-4" /> Back
                        </button>
                        <button type="button" onClick={() => goNext(["issueCategory"])} className="btn-primary flex items-center gap-2 px-8 py-3 rounded-xl">
                          Next <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ── STEP 4: Address ── */}
                  {step === 4 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                          Your Address
                        </h2>
                        <p className="text-sm text-gray-500">Where should Dinesh visit?</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Full Address *</label>
                        <textarea
                          {...register("address")}
                          placeholder="House/Flat No., Street, Area…"
                          className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 outline-none focus:border-blue-500 transition-colors min-h-[90px] resize-none"
                        />
                        {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address.message}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Landmark <span className="text-gray-600">(Optional)</span></label>
                        <input
                          {...register("landmark")}
                          placeholder="e.g. Near Metro Station, Opposite Reliance"
                          className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 outline-none focus:border-blue-500 transition-colors"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">City *</label>
                          <input
                            {...register("city")}
                            defaultValue="Ghaziabad"
                            className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 outline-none focus:border-blue-500 transition-colors"
                          />
                          {errors.city && <p className="text-red-400 text-xs mt-1">{errors.city.message}</p>}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">Pincode *</label>
                          <input
                            {...register("pincode")}
                            placeholder="e.g. 201013"
                            className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 outline-none focus:border-blue-500 transition-colors"
                          />
                          {errors.pincode && <p className="text-red-400 text-xs mt-1">{errors.pincode.message}</p>}
                        </div>
                      </div>
                      <div className="flex justify-between pt-2">
                        <button type="button" onClick={goBack} className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-colors">
                          <ChevronLeft className="w-4 h-4" /> Back
                        </button>
                        <button type="button" onClick={() => goNext(["address", "city", "pincode"])} className="btn-primary flex items-center gap-2 px-8 py-3 rounded-xl">
                          Next <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ── STEP 5: Appointment Date & Time ── */}
                  {step === 5 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                          Preferred Appointment
                        </h2>
                        <p className="text-sm text-gray-500">When should Dinesh visit? (Optional — we'll confirm by call)</p>
                      </div>

                      {/* Date picker */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          <Calendar className="w-4 h-4 inline mr-1.5" />
                          Preferred Visit Date <span className="text-gray-600">(Optional)</span>
                        </label>
                        <input
                          type="date"
                          min={getTodayString()}
                          max={getMaxDateString()}
                          value={selectedDate}
                          onChange={(e) => setSelectedDate(e.target.value)}
                          className="w-full h-12 px-4 rounded-xl bg-white/5 border border-white/10 text-white outline-none focus:border-blue-500 transition-colors [color-scheme:dark]"
                        />
                        {selectedDate && (
                          <p className="text-xs text-blue-400 mt-1">
                            Selected: {new Date(selectedDate + "T00:00:00").toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                          </p>
                        )}
                      </div>

                      {/* Time slot */}
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          <Clock className="w-4 h-4 inline mr-1.5" />
                          Preferred Time Slot <span className="text-gray-600">(Optional)</span>
                        </label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={getSelectableClass(selectedSlot === slot)}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-3">
                        <Phone className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                        <p className="text-xs text-blue-300">
                          Dinesh will call you to confirm the appointment time. You can skip this step if you're flexible.
                        </p>
                      </div>

                      <div className="flex justify-between pt-2">
                        <button type="button" onClick={goBack} className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-colors">
                          <ChevronLeft className="w-4 h-4" /> Back
                        </button>
                        <button type="button" onClick={() => { setDirection(1); setStep(6); }} className="btn-primary flex items-center gap-2 px-8 py-3 rounded-xl">
                          Next <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  {/* ── STEP 6: Confirmation ── */}
                  {step === 6 && (
                    <div className="space-y-5">
                      <div>
                        <h2 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: "'Syne', sans-serif" }}>
                          Confirm Booking
                        </h2>
                        <p className="text-sm text-gray-500">Review your details before submitting.</p>
                      </div>
                      <div className="space-y-3">
                        {[
                          { icon: User, label: "Name", value: name },
                          { icon: Phone, label: "Mobile", value: mobile },
                          { icon: Tv, label: "TV", value: `${tvBrand} ${tvType || ""} ${tvSize ? `(${tvSize})` : ""} ${watch("tvModel") ? `[${watch("tvModel")}]` : ""}`.trim() },
                          { icon: MessageSquare, label: "Issue", value: `${issueCategory || "Repair Request"} — ${issueDescription || "General Diagnostics"}` },
                          { icon: MapPin, label: "Address", value: `${address}, ${city} - ${pincode}` },
                          { icon: Calendar, label: "Appointment", value: selectedDate ? `${new Date(selectedDate + "T00:00:00").toLocaleDateString("en-IN")} | ${selectedSlot || "Time TBD"}` : "Will confirm by phone" },
                        ].map(({ icon: Icon, label, value }) => (
                          <div key={label} className="flex items-start gap-3 bg-white/5 rounded-xl p-4 border border-white/5">
                            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                              <Icon className="w-4 h-4 text-blue-400" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                              <p className="text-sm text-white font-medium break-words">{value || "—"}</p>
                            </div>
                          </div>
                        ))}
                        {images.length > 0 && (
                          <div className="flex items-center gap-3 bg-white/5 rounded-xl p-4 border border-white/5">
                            <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                              <Tv className="w-4 h-4 text-blue-400" />
                            </div>
                            <p className="text-sm text-gray-300">{images.length} photo(s) attached</p>
                          </div>
                        )}
                      </div>
                      <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 flex items-start gap-3">
                        <Shield className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-green-300">
                          Free inspection included • 90-day warranty on all repairs • Genuine spare parts
                        </p>
                      </div>
                      {uploadProgress && (
                        <p className="text-xs text-blue-400 font-semibold animate-pulse text-center">{uploadProgress}</p>
                      )}
                      <div className="flex justify-between pt-2">
                        <button type="button" onClick={goBack} className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-gray-300 hover:text-white hover:border-white/30 transition-colors">
                          <ChevronLeft className="w-4 h-4" /> Back
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="btn-primary flex items-center gap-2 px-8 py-3 rounded-xl disabled:opacity-60"
                        >
                          {isSubmitting ? (
                            <>
                              <Clock className="w-4 h-4 animate-spin" /> Confirming…
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="w-4 h-4" /> Confirm Booking
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}

                </motion.div>
              </AnimatePresence>
            </form>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 mt-6">
            {[
              { icon: Shield, text: "90-Day Warranty" },
              { icon: Clock, text: "Same Day Service" },
              { icon: CheckCircle2, text: "Free Inspection" },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="glass-card rounded-xl p-3 flex flex-col items-center text-center gap-1.5">
                <Icon className="w-4 h-4 text-blue-400" />
                <span className="text-xs text-gray-400">{text}</span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
