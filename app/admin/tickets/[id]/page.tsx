"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Phone, MessageSquare, MapPin, Calendar, CheckCircle2, Clock, ArrowLeft, ShieldAlert, RefreshCw } from 'lucide-react';
import Link from 'next/link';

interface Customer {
  name: string;
  mobile: string;
  email: string | null;
  address: string | null;
  landmark: string | null;
  city: string | null;
  pincode: string | null;
}

interface ServiceRequest {
  id: string;
  ticketNumber: string;
  tvBrand: string;
  tvModel: string | null;
  tvSize: string;
  tvType: string;
  issueCategory: string;
  issueDescription: string;
  urgencyLevel: string | null;
  status: string | null;
  statusNotes: string | null;
  preferredDate: string;
  preferredSlot: string;
  visitDate: string | null;
  visitSlot: string | null;
  diagnosisNotes: string | null;
  partsRequired: string | null;
  estimatedCost: string | null;
  finalCost: string | null;
  warrantyDays: number | null;
  createdAt: string;
  customer?: Customer;
}

export default function TicketDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [ticket, setTicket] = useState<ServiceRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  
  // Edit/Update status state
  const [status, setStatus] = useState('');
  
  // Scheduling panel state
  const [showSchedulePanel, setShowSchedulePanel] = useState(false);
  const [visitDate, setVisitDate] = useState('');
  const [visitSlot, setVisitSlot] = useState('10:00 AM - 01:00 PM');

  const fetchTicketDetails = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/tickets/${id}`);
      if (res.ok) {
        const data = await res.json();
        setTicket(data);
        setStatus(data.status || 'PENDING_REVIEW');
        if (data.visitDate) setVisitDate(data.visitDate);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (id) fetchTicketDetails();
  }, [id]);

  const handleUpdateStatus = async () => {
    if (!ticket) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/admin/tickets/${ticket.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setTicket({ ...ticket, status });
        alert('Ticket status updated.');
      } else {
        alert('Failed to update status.');
      }
    } catch (e) {
      alert('Error updating database.');
    } finally {
      setUpdating(false);
    }
  };

  const handleScheduleVisit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticket) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/admin/tickets/${ticket.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visitDate,
          visitSlot,
          status: 'APPOINTMENT_SCHEDULED'
        })
      });
      if (res.ok) {
        setTicket({ 
          ...ticket, 
          visitDate, 
          visitSlot, 
          status: 'APPOINTMENT_SCHEDULED' 
        });
        setStatus('APPOINTMENT_SCHEDULED');
        setShowSchedulePanel(false);
        alert('Technician visit scheduled successfully.');
      } else {
        alert('Failed to schedule visit.');
      }
    } catch (e) {
      alert('Error scheduling visit.');
    } finally {
      setUpdating(false);
    }
  };

  const handleWhatsAppCustomer = () => {
    if (!ticket || !ticket.customer) return;
    
    // Choose template message based on current status
    let message = '';
    const name = ticket.customer.name;
    const ticketNum = ticket.ticketNumber;
    
    if (ticket.status === 'PENDING_REVIEW' || ticket.status === 'VERIFIED') {
      message = `Hi ${name}, your TV repair booking has been verified successfully. Ticket number is ${ticketNum}. We will schedule a technician visit shortly.`;
    } else if (ticket.status === 'APPOINTMENT_SCHEDULED') {
      message = `Hi ${name}, our technician visit is scheduled for ${ticket.visitDate} during the slot ${ticket.visitSlot}. Ticket: ${ticketNum}. Dinesh Electronics.`;
    } else if (ticket.status === 'REPAIR_COMPLETED') {
      message = `Hi ${name}, your TV repair is completed. Part replaced: ${ticket.partsRequired || 'Fuse/Resistors'}. Warranty: ${ticket.warrantyDays || 30} days. Final Cost: Rs.${ticket.finalCost || ticket.estimatedCost || '0'}. Thank you, Dinesh Electronics.`;
    } else {
      message = `Hi ${name}, updating you regarding Ticket ${ticketNum}. Current status: ${ticket.status?.replace('_', ' ')}. Dinesh Electronics.`;
    }

    const encodedMsg = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/91${ticket.customer.mobile}?text=${encodedMsg}`;
    window.open(whatsappUrl, '_blank');
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-text-muted gap-2">
        <RefreshCw className="animate-spin text-primary" size={32} />
        <p className="text-sm font-medium">Fetching ticket details...</p>
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="text-center py-12 space-y-4">
        <ShieldAlert size={48} className="mx-auto text-danger" />
        <h2 className="text-xl font-bold font-syne">Ticket Not Found</h2>
        <Button asChild variant="outline">
          <Link href="/admin/dashboard"><ArrowLeft size={16} /> Back to Command Center</Link>
        </Button>
      </div>
    );
  }

  // Build status stages array for timeline
  const getTimelineStages = () => {
    const stages = [
      { name: 'Request Created', desc: 'Booking received online.', date: new Date(ticket.createdAt).toLocaleString('en-IN', { dateStyle: 'short', timeStyle: 'short' }), completed: true },
      { name: 'Verified', desc: 'Contact details and symptoms verified.', date: ticket.status !== 'PENDING_REVIEW' ? 'Completed' : null, completed: ticket.status !== 'PENDING_REVIEW' },
      { name: 'Appointment Scheduled', desc: `Scheduled visit on ${ticket.visitDate || ''} (${ticket.visitSlot || ''})`, date: ticket.visitDate ? 'Completed' : null, completed: !!ticket.visitDate },
      { name: 'In Progress', desc: ticket.diagnosisNotes || 'Technician diagnosing the issue.', date: ticket.diagnosisNotes ? 'Diagnosed' : null, completed: !!ticket.diagnosisNotes },
      { name: 'Repair Completed', desc: `Warranty: ${ticket.warrantyDays || 30} days. Cost: ₹${ticket.finalCost || ''}`, date: ticket.status === 'REPAIR_COMPLETED' ? 'Completed' : null, completed: ticket.status === 'REPAIR_COMPLETED' }
    ];
    return stages;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border pb-4">
        <div className="flex items-center gap-3">
          <Button asChild variant="outline" size="icon" className="h-9 w-9 rounded-md">
            <Link href="/admin/dashboard"><ArrowLeft size={16} /></Link>
          </Button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-syne font-bold">Ticket: {ticket.ticketNumber}</h1>
              {ticket.urgencyLevel && (
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                  ticket.urgencyLevel === 'Emergency' ? 'bg-danger/15 text-danger' :
                  ticket.urgencyLevel === 'Urgent' ? 'bg-warning/15 text-warning' :
                  'bg-blue-100 text-blue-800'
                }`}>
                  {ticket.urgencyLevel}
                </span>
              )}
            </div>
            <p className="text-xs text-text-secondary">Opened on {new Date(ticket.createdAt).toLocaleDateString('en-IN', { dateStyle: 'long' })}</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Main Column */}
        <div className="flex-1 space-y-6">
          
          {/* Customer & TV Info */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl shadow-sm border border-border">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-semibold text-lg">Customer Details</h3>
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
                  {ticket.customer?.name.split(' ').map(n => n[0]).join('')}
                </div>
              </div>
              <p className="font-semibold text-base mb-1">{ticket.customer?.name}</p>
              <p className="font-mono text-text-secondary text-sm mb-4">{ticket.customer?.mobile}</p>
              <div className="flex items-start gap-2 text-xs text-text-secondary">
                <MapPin size={16} className="mt-0.5 shrink-0 text-text-muted" />
                <div>
                  <p>{ticket.customer?.address}</p>
                  {ticket.customer?.landmark && <p className="text-text-muted mt-0.5">Landmark: {ticket.customer.landmark}</p>}
                  <p className="font-bold text-text-primary mt-1">{ticket.customer?.city} - {ticket.customer?.pincode}</p>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl shadow-sm border border-border">
              <h3 className="font-semibold text-lg mb-4">TV Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between border-b border-border/50 pb-1.5"><span className="text-text-secondary">Brand</span><span className="font-medium">{ticket.tvBrand}</span></div>
                <div className="flex justify-between border-b border-border/50 pb-1.5"><span className="text-text-secondary">Model</span><span className="font-medium">{ticket.tvModel || 'N/A'}</span></div>
                <div className="flex justify-between border-b border-border/50 pb-1.5"><span className="text-text-secondary">Size</span><span className="font-medium">{ticket.tvSize}</span></div>
                <div className="flex justify-between pb-0.5"><span className="text-text-secondary">Type</span><span className="font-medium">{ticket.tvType}</span></div>
              </div>
            </div>
          </div>

          {/* Issue Description */}
          <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl shadow-sm border border-border">
            <h3 className="font-semibold text-lg mb-3">Reported Symptom ({ticket.issueCategory})</h3>
            <p className="bg-surface p-4 rounded-lg text-sm leading-relaxed border border-border text-text-secondary">
              {ticket.issueDescription}
            </p>
          </div>

          {/* Diagnostics & Job Card Log summary */}
          {(ticket.diagnosisNotes || ticket.partsRequired || ticket.finalCost) && (
            <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl shadow-sm border border-border space-y-4">
              <h3 className="font-semibold text-lg pb-2 border-b border-border">Repair Work Summary</h3>
              <div className="grid md:grid-cols-2 gap-4 text-xs">
                {ticket.diagnosisNotes && (
                  <div className="space-y-1">
                    <span className="font-bold text-text-muted uppercase">Diagnosis Findings</span>
                    <p className="text-text-secondary bg-surface p-3 rounded border border-border">{ticket.diagnosisNotes}</p>
                  </div>
                )}
                {ticket.partsRequired && (
                  <div className="space-y-1">
                    <span className="font-bold text-text-muted uppercase">Parts Replaced</span>
                    <p className="text-text-secondary bg-surface p-3 rounded border border-border font-mono">{ticket.partsRequired}</p>
                  </div>
                )}
                <div className="space-y-1">
                  <span className="font-bold text-text-muted uppercase">Final Costs & Warranty</span>
                  <div className="text-text-secondary bg-surface p-3 rounded border border-border space-y-1">
                    <p>Estimated: <strong>₹{ticket.estimatedCost || '0.00'}</strong></p>
                    <p>Final Charged: <strong className="text-success text-sm">₹{ticket.finalCost || '0.00'}</strong></p>
                    <p>Warranty Duration: <strong>{ticket.warrantyDays || 30} days</strong></p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Status Timeline */}
          <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl shadow-sm border border-border">
            <h3 className="font-semibold text-lg mb-6">Status Timeline</h3>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-border">
              {getTimelineStages().map((stage, idx) => (
                <div key={idx} className={`relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group ${
                  stage.completed ? 'is-active' : 'opacity-50'
                }`}>
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white dark:border-surface-dm-2 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow ${
                    stage.completed ? 'bg-success text-white' : 'bg-border text-text-muted'
                  }`}>
                    {stage.completed ? <CheckCircle2 size={18} /> : <Clock size={18} />}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-lg border border-border bg-surface shadow-sm">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className="font-semibold text-sm text-text-primary">{stage.name}</h4>
                      {stage.date && <span className="text-[10px] bg-border px-2 py-0.5 rounded font-mono font-bold text-text-secondary">{stage.date}</span>}
                    </div>
                    <p className="text-xs text-text-secondary">{stage.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Action Widgets Sidebar */}
        <div className="lg:w-80 space-y-6">
          <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl shadow-sm border border-border sticky top-6 space-y-6">
            
            {/* Current Status */}
            <div>
              <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Current Status</h3>
              <div className="w-full bg-blue-50 text-blue-800 font-bold text-center py-2.5 rounded-lg border border-blue-100 uppercase tracking-wide text-xs">
                {ticket.status?.replace('_', ' ')}
              </div>
            </div>
            
            {/* Update Status Dropdown */}
            <div className="border-t border-border pt-4">
              <label className="block text-xs font-bold text-text-muted uppercase tracking-wider mb-2">Update Status</label>
              <select 
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full h-10 px-3 rounded-md border border-border bg-surface outline-none mb-3 text-xs font-semibold"
              >
                <option value="PENDING_REVIEW">PENDING REVIEW</option>
                <option value="VERIFIED">VERIFIED</option>
                <option value="APPOINTMENT_SCHEDULED">APPOINTMENT SCHEDULED</option>
                <option value="IN_PROGRESS">IN PROGRESS</option>
                <option value="REPAIR_COMPLETED">REPAIR COMPLETED</option>
                <option value="CANCELLED">CANCELLED</option>
              </select>
              <Button onClick={handleUpdateStatus} className="w-full h-10 text-xs font-bold" disabled={updating}>
                {updating ? 'Saving...' : 'Update Status'}
              </Button>
            </div>

            {/* Quick Actions List */}
            <div className="space-y-2.5 pt-4 border-t border-border">
              <Button 
                variant="outline" 
                className="w-full justify-start gap-2.5 h-10 text-xs font-bold"
                onClick={() => setShowSchedulePanel(!showSchedulePanel)}
              >
                <Calendar size={15} /> Schedule Visit
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start gap-2.5 h-10 text-xs font-bold text-success hover:bg-success/5 hover:text-success border-success/30 hover:border-success/60"
                onClick={handleWhatsAppCustomer}
              >
                <MessageSquare size={15} /> WhatsApp Customer
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start gap-2.5 h-10 text-xs font-bold"
                asChild
              >
                <a href={`tel:${ticket.customer?.mobile}`}>
                  <Phone size={15} /> Call Customer
                </a>
              </Button>
            </div>

            {/* Rescheduling Form Panel inside sidebar */}
            {showSchedulePanel && (
              <div className="bg-surface p-4 rounded-lg border border-primary/30 space-y-3 animate-in slide-in-from-top-2 duration-150">
                <h4 className="font-semibold text-xs text-primary flex items-center gap-1.5"><Calendar size={14} /> Schedule Appointment</h4>
                <form onSubmit={handleScheduleVisit} className="space-y-3 text-xs">
                  <div>
                    <label className="block text-[10px] font-bold text-text-secondary uppercase mb-1">Visit Date</label>
                    <input
                      type="date"
                      required
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full h-8 px-2 rounded border border-border bg-white outline-none focus:border-primary text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-text-secondary uppercase mb-1">Time Slot</label>
                    <select
                      value={visitSlot}
                      onChange={(e) => setVisitSlot(e.target.value)}
                      className="w-full h-8 px-2 rounded border border-border bg-white outline-none focus:border-primary text-xs"
                    >
                      <option>10:00 AM - 01:00 PM</option>
                      <option>02:00 PM - 05:00 PM</option>
                      <option>06:00 PM - 09:00 PM</option>
                    </select>
                  </div>
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" size="sm" className="h-8 w-full text-[10px]" onClick={() => setShowSchedulePanel(false)}>
                      Cancel
                    </Button>
                    <Button type="submit" size="sm" className="h-8 w-full text-[10px]" disabled={updating}>
                      Confirm
                    </Button>
                  </div>
                </form>
              </div>
            )}

            {/* Link to Job Card Form */}
            <div className="border-t border-border pt-4">
              <Button asChild className="w-full h-10 text-xs font-bold" variant="secondary">
                <Link href="/admin/jobcards">
                  Go to Job Cards
                </Link>
              </Button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
