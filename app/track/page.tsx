"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Search, Sparkles } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TrackPage() {
  const [ticket, setTicket] = useState('');
  const [mobile, setMobile] = useState('');
  const [status, setStatus] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const ticketParam = params.get('ticket');
      const mobileParam = params.get('mobile');
      if (ticketParam) setTicket(ticketParam.toUpperCase());
      if (mobileParam) setMobile(mobileParam);

      if (ticketParam && mobileParam) {
        const fetchStatus = async () => {
          setLoading(true);
          setError('');
          try {
            const res = await fetch(`/api/public/track?ticket=${ticketParam}&mobile=${mobileParam}`);
            if (res.ok) {
              const data = await res.json();
              setStatus(data);
            } else {
              const errData = await res.json();
              setError(errData.error || 'Ticket not found. Please check your ticket number and mobile.');
            }
          } catch (err) {
            setError('An error occurred. Please try again.');
          } finally {
            setLoading(false);
          }
        };
        fetchStatus();
      }
    }
  }, []);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const res = await fetch(`/api/public/track?ticket=${ticket}&mobile=${mobile}`);
      if (res.ok) {
        const data = await res.json();
        setStatus(data);
      } else {
        const errData = await res.json();
        setError(errData.error || 'Ticket not found. Please check your ticket number and mobile.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusLabel = (s: string) => {
    switch (s) {
      case 'PENDING_REVIEW':
      case 'New Request':
        return 'Pending Review';
      case 'VERIFIED':
      case 'Contacted':
        return 'Verified';
      case 'APPOINTMENT_SCHEDULED':
      case 'Scheduled':
        return 'Appointment Scheduled';
      case 'IN_PROGRESS':
      case 'In Progress':
        return 'Repair In Progress';
      case 'REPAIR_COMPLETED':
      case 'Completed':
      case 'Closed':
        return 'Repair Completed';
      case 'CANCELLED':
      case 'Cancelled':
        return 'Cancelled';
      default:
        return s || 'Unknown';
    }
  };

  const getStatusBadgeClass = (s: string) => {
    switch (s) {
      case 'PENDING_REVIEW':
      case 'New Request':
        return 'badge-amber';
      case 'VERIFIED':
      case 'Contacted':
        return 'badge-blue';
      case 'APPOINTMENT_SCHEDULED':
      case 'Scheduled':
        return 'badge-blue';
      case 'IN_PROGRESS':
      case 'In Progress':
        return 'badge-blue';
      case 'REPAIR_COMPLETED':
      case 'Completed':
      case 'Closed':
        return 'badge-green';
      case 'CANCELLED':
      case 'Cancelled':
        return 'badge-red';
      default:
        return 'badge-blue';
    }
  };

  const getStepNumber = (s: string) => {
    switch (s) {
      case 'PENDING_REVIEW':
      case 'VERIFIED':
      case 'New Request':
      case 'Contacted':
        return 1;
      case 'APPOINTMENT_SCHEDULED':
      case 'Scheduled':
        return 2;
      case 'IN_PROGRESS':
      case 'In Progress':
        return 3;
      case 'REPAIR_COMPLETED':
      case 'Completed':
      case 'Closed':
        return 4;
      default:
        return 1;
    }
  };

  const activeStep = status ? getStepNumber(status.status) : 1;

  return (
    <div className="bg-premium-layered min-h-screen flex flex-col justify-between text-white relative">
      <div className="floating-particles" />
      <div className="blur-blob blob-purple -top-64 -left-64" />
      <div className="blur-blob blob-blue bottom-0 -right-48" />

      <Navbar />

      <main className="flex-grow pt-32 pb-20 relative z-10 px-6">
        <div className="container-narrow">
          
          <div className="text-center mb-12">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="badge badge-blue mb-4 inline-flex"
            >
              <Sparkles className="w-3 h-3 mr-1" /> Real-time Tracking
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl font-syne font-extrabold mb-4 text-white tracking-tight"
            >
              Track Your <span className="gradient-text">TV Repair</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-gray-400 max-w-md mx-auto text-sm sm:text-base"
            >
              Check the live status of Dinesh Electronics' diagnostics, repair progression, and delivery schedule.
            </motion.p>
          </div>

          {!status ? (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="grid md:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto"
            >
              {/* Form Container */}
              <div className="md:col-span-6 glass-card p-8 rounded-2xl border border-white/10 flex flex-col justify-center">
                <h2 className="text-xl font-bold text-white mb-6 font-syne">Search Booking</h2>
                <form onSubmit={handleTrack} className="space-y-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2 font-medium">Ticket Number *</label>
                    <input 
                      type="text" 
                      placeholder="TV-2026-XXXXX" 
                      value={ticket}
                      onChange={(e) => setTicket(e.target.value.toUpperCase())}
                      className="input-field font-mono uppercase"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2 font-medium">Mobile Number *</label>
                    <input 
                      type="tel" 
                      placeholder="10-digit mobile number" 
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      className="input-field"
                      required
                    />
                  </div>
                  
                  {error && <p className="text-danger text-sm">{error}</p>}
                  
                  <button type="submit" className="btn-primary w-full justify-center text-base" disabled={loading}>
                    <span className="flex items-center gap-2">
                      <Search size={20} />
                      {loading ? 'Searching...' : 'Track Now'}
                    </span>
                  </button>
                </form>
              </div>

              {/* Visual Panel / Workflow Graphic */}
              <div className="md:col-span-6 glass-card p-8 rounded-2xl border border-white/10 flex flex-col justify-between group overflow-hidden relative min-h-[350px]">
                <div className="absolute -right-16 -top-16 w-32 h-32 bg-primary/20 rounded-full blur-xl pointer-events-none" />
                
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 font-syne">Professional Service Tracking</h3>
                  <p className="text-xs text-gray-400 mb-6 font-sans">Experience our meticulous, transparent process for every repair job</p>
                  
                  {/* Image container */}
                  <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/10 mb-6 bg-slate-950">
                    <Image 
                      src="/images/track_progress_graphic.png" 
                      alt="Dinesh Electronics TV repair progress diagnostic workspace" 
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-w-768px) 100vw, 50vw"
                      priority
                    />
                  </div>
                  
                  {/* Step Indicators */}
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">1</span>
                      <div>
                        <p className="text-xs font-semibold text-white">Diagnostics & Calibration</p>
                        <p className="text-[10px] text-gray-400">Testing motherboard micro-voltages and LED backlight drivers.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">2</span>
                      <div>
                        <p className="text-xs font-semibold text-white">Genuine Part Installation</p>
                        <p className="text-[10px] text-gray-400 font-sans">Replacing display layers, boards, or ICs with original manufacturer components.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* Result Panel when status exists */
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-3xl mx-auto glass-card p-8 rounded-2xl border border-white/10"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-6 border-b border-white/10">
                <div>
                  <div className="text-xs text-gray-400 mb-1">Ticket Number</div>
                  <div className="text-2xl font-mono font-bold text-white tracking-wider">{status.ticketNumber}</div>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                  <span className={`badge ${getStatusBadgeClass(status.status)}`}>
                    {getStatusLabel(status.status)}
                  </span>
                </div>
              </div>

              {/* Repair Progress Stepper */}
              <div className="mb-8 p-6 bg-slate-950/40 rounded-xl border border-white/5">
                <h3 className="font-bold text-xs text-white uppercase tracking-wider mb-6">Repair Progress</h3>
                <div className="relative flex justify-between items-center px-2">
                  {/* Connector line */}
                  <div className="absolute left-6 right-6 top-4 h-0.5 bg-white/10 -z-0">
                    <div 
                      className="h-full bg-primary transition-all duration-500" 
                      style={{ width: `${((activeStep - 1) / 3) * 100}%` }}
                    />
                  </div>
                  
                  {/* Step 1 */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors duration-300 ${
                      activeStep >= 1 ? 'bg-primary text-white' : 'bg-slate-900 border-2 border-white/10 text-gray-400'
                    }`}>
                      1
                    </div>
                    <span className="text-[10px] md:text-xs font-semibold mt-2 text-white bg-slate-900 px-2 rounded-md py-0.5 border border-white/5">Booked</span>
                  </div>

                  {/* Step 2 */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors duration-300 ${
                      activeStep >= 2 ? 'bg-primary text-white' : 'bg-slate-900 border-2 border-white/10 text-gray-400'
                    }`}>
                      2
                    </div>
                    <span className="text-[10px] md:text-xs font-semibold mt-2 text-white bg-slate-900 px-2 rounded-md py-0.5 border border-white/5">Scheduled</span>
                  </div>

                  {/* Step 3 */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors duration-300 ${
                      activeStep >= 3 ? 'bg-primary text-white' : 'bg-slate-900 border-2 border-white/10 text-gray-400'
                    }`}>
                      3
                    </div>
                    <span className="text-[10px] md:text-xs font-semibold mt-2 text-white bg-slate-900 px-2 rounded-md py-0.5 border border-white/5">In Repair</span>
                  </div>

                  {/* Step 4 */}
                  <div className="relative z-10 flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-colors duration-300 ${
                      activeStep >= 4 ? 'bg-primary text-white' : 'bg-slate-900 border-2 border-white/10 text-gray-400'
                    }`}>
                      4
                    </div>
                    <span className="text-[10px] md:text-xs font-semibold mt-2 text-white bg-slate-900 px-2 rounded-md py-0.5 border border-white/5">Completed</span>
                  </div>
                </div>
              </div>

              {/* Assigned Engineer Banner */}
              <div className="bg-slate-950/40 p-4 rounded-xl border border-white/5 flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-lg shrink-0 border border-primary/30">
                  D
                </div>
                <div>
                  <div className="text-[9px] text-gray-400 uppercase font-bold tracking-widest">Assigned Engineer</div>
                  <div className="font-bold text-white text-base">Dinesh</div>
                  <div className="text-xs text-primary font-medium">Senior TV Repair Engineer</div>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div className="bg-slate-950/20 p-5 rounded-xl border border-white/5">
                  <h3 className="font-bold text-sm text-white mb-4 uppercase tracking-wider">Service Details</h3>
                  <div className="space-y-3 text-sm text-gray-300">
                    <p><span className="text-gray-400 w-24 inline-block">Customer:</span> {status.customerName}</p>
                    <p><span className="text-gray-400 w-24 inline-block">TV Brand:</span> {status.tvBrand}</p>
                    <p><span className="text-gray-400 w-24 inline-block">TV Model:</span> {status.tvModel || 'N/A'}</p>
                    <p><span className="text-gray-400 w-24 inline-block">TV Size:</span> {status.tvSize}</p>
                    <p><span className="text-gray-400 w-24 inline-block">Issue:</span> {status.issueCategory}</p>
                  </div>
                </div>
                <div className="bg-slate-950/20 p-5 rounded-xl border border-white/5">
                  <h3 className="font-bold text-sm text-white mb-4 uppercase tracking-wider">Visit Details</h3>
                  <div className="space-y-3 text-sm text-gray-300">
                    <p><span className="text-gray-400 w-24 inline-block">Scheduled:</span> {status.visitDate ? `${new Date(status.visitDate).toLocaleDateString('en-IN')} (${status.visitSlot})` : 'Pending schedule'}</p>
                    <p className="text-xs text-gray-400 leading-relaxed mt-4 bg-slate-950/40 p-3 rounded border border-white/5 font-sans">
                      {status.status === 'REPAIR_COMPLETED' || status.status === 'Completed' || status.status === 'Closed'
                        ? 'Your TV has been successfully repaired and delivered.' 
                        : 'Our engineer (Dinesh) is working on your request. We will update you here and notify you as soon as we make progress.'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Status History Timeline */}
              {status.statusUpdates && status.statusUpdates.length > 0 && (
                <div className="mt-8 pt-8 border-t border-white/10">
                  <h3 className="font-bold text-sm text-white uppercase tracking-wider mb-6">Status History</h3>
                  <div className="relative pl-6 border-l border-white/10 space-y-6">
                    {status.statusUpdates.map((su: any, idx: number) => (
                      <div key={su.id || idx} className="relative">
                        {/* Timeline dot */}
                        <span className="absolute -left-[30px] top-1.5 w-3.5 h-3.5 rounded-full border-2 border-slate-900 bg-primary shadow-sm" />
                        
                        <div>
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-1">
                            <span className="font-semibold text-sm text-white">
                              {getStatusLabel(su.status)}
                            </span>
                            <span className="text-[10px] text-gray-400 font-mono">
                              {new Date(su.createdAt || su.created_at).toLocaleString('en-IN', {
                                dateStyle: 'short',
                                timeStyle: 'short'
                              })}
                            </span>
                          </div>
                          {su.note && (
                            <p className="text-xs text-gray-400 mt-2 bg-slate-950/40 p-3 rounded border border-white/5 font-sans">
                              {su.note}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex justify-center gap-4 pt-8 mt-8 border-t border-white/10">
                <button 
                  onClick={() => setStatus(null)}
                  className="btn-secondary text-sm"
                >
                  Track Another
                </button>
                <a 
                  href={`https://wa.me/919899147254?text=Query regarding ticket ${status.ticketNumber}`} 
                  target="_blank" 
                  rel="noreferrer"
                  className="btn-primary text-sm inline-flex justify-center"
                >
                  Contact Support
                </a>
              </div>
            </motion.div>
          )}

        </div>
      </main>

      <Footer />
    </div>
  );
}
