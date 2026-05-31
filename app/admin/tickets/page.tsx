"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import {
  Search, RefreshCw, Ticket, Phone, MessageSquare,
  ChevronRight, Clock, AlertTriangle, CheckCircle2,
  XCircle, CalendarCheck, Wrench, Eye
} from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Customer {
  name: string;
  mobile: string;
  city?: string;
}

interface TicketItem {
  id: string;
  ticketNumber: string;
  tvBrand: string;
  tvModel: string | null;
  tvType: string | null;
  issueCategory: string;
  issueDescription: string;
  urgencyLevel: string | null;
  status: string | null;
  visitDate: string | null;
  visitSlot: string | null;
  createdAt: string;
  customer?: Customer;
}

const STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; icon: React.ReactNode }> = {
  PENDING_REVIEW:        { label: 'Pending Review',        color: 'text-amber-700',  bg: 'bg-amber-50 border-amber-200',    icon: <Clock size={12} /> },
  VERIFIED:              { label: 'Verified',               color: 'text-blue-700',   bg: 'bg-blue-50 border-blue-200',      icon: <CheckCircle2 size={12} /> },
  APPOINTMENT_SCHEDULED: { label: 'Appt. Scheduled',        color: 'text-purple-700', bg: 'bg-purple-50 border-purple-200',  icon: <CalendarCheck size={12} /> },
  IN_PROGRESS:           { label: 'In Progress',            color: 'text-orange-700', bg: 'bg-orange-50 border-orange-200',  icon: <Wrench size={12} /> },
  REPAIR_COMPLETED:      { label: 'Completed',              color: 'text-green-700',  bg: 'bg-green-50 border-green-200',    icon: <CheckCircle2 size={12} /> },
  CANCELLED:             { label: 'Cancelled',              color: 'text-red-700',    bg: 'bg-red-50 border-red-200',        icon: <XCircle size={12} /> },
};

const URGENCY_CONFIG: Record<string, { color: string; bg: string }> = {
  Emergency: { color: 'text-red-700',    bg: 'bg-red-100' },
  Urgent:    { color: 'text-orange-700', bg: 'bg-orange-100' },
  Normal:    { color: 'text-blue-700',   bg: 'bg-blue-100' },
};

const STATUS_FILTERS = [
  { key: 'ALL',                  label: 'All Tickets' },
  { key: 'PENDING_REVIEW',       label: 'Pending' },
  { key: 'VERIFIED',             label: 'Verified' },
  { key: 'APPOINTMENT_SCHEDULED',label: 'Scheduled' },
  { key: 'IN_PROGRESS',          label: 'In Progress' },
  { key: 'REPAIR_COMPLETED',     label: 'Completed' },
  { key: 'CANCELLED',            label: 'Cancelled' },
];

function StatusBadge({ status }: { status: string | null }) {
  const cfg = STATUS_CONFIG[status || ''] || { label: status || 'Unknown', color: 'text-gray-600', bg: 'bg-gray-100 border-gray-200', icon: null };
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${cfg.bg} ${cfg.color}`}>
      {cfg.icon}
      {cfg.label}
    </span>
  );
}

function UrgencyBadge({ level }: { level: string | null }) {
  if (!level || level === 'Normal') return null;
  const cfg = URGENCY_CONFIG[level] || { color: 'text-gray-700', bg: 'bg-gray-100' };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold ${cfg.bg} ${cfg.color}`}>
      <AlertTriangle size={10} />
      {level}
    </span>
  );
}

export default function TicketsPage() {
  const [tickets, setTickets] = useState<TicketItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeStatus, setActiveStatus] = useState('ALL');

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/tickets', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setTickets(Array.isArray(data) ? data : []);
      }
    } catch (e) {
      console.error('Failed to fetch tickets:', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const filtered = tickets.filter(t => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      (t.ticketNumber || '').toLowerCase().includes(q) ||
      (t.customer?.name || '').toLowerCase().includes(q) ||
      (t.customer?.mobile || '').includes(q) ||
      (t.tvBrand || '').toLowerCase().includes(q) ||
      (t.issueCategory || '').toLowerCase().includes(q);
    const matchesStatus = activeStatus === 'ALL' || t.status === activeStatus;
    return matchesSearch && matchesStatus;
  });

  // Count per status for badges
  const counts: Record<string, number> = { ALL: tickets.length };
  tickets.forEach(t => {
    counts[t.status || 'PENDING_REVIEW'] = (counts[t.status || 'PENDING_REVIEW'] || 0) + 1;
  });

  const handleWhatsApp = (ticket: TicketItem) => {
    if (!ticket.customer?.mobile) return;
    const msg = `Hi ${ticket.customer.name}, your TV repair ticket ${ticket.ticketNumber} is currently: ${ticket.status?.replace('_', ' ')}. Dinesh Electronics.`;
    window.open(`https://wa.me/91${ticket.customer.mobile}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Ticket size={22} className="text-primary" />
            <h1 className="text-2xl font-syne font-bold">Tickets</h1>
          </div>
          <p className="text-text-secondary text-sm">
            {loading ? 'Loading...' : `${tickets.length} total ticket${tickets.length !== 1 ? 's' : ''} · ${filtered.length} shown`}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2 h-9 text-sm" onClick={fetchTickets} disabled={loading}>
            <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            Refresh
          </Button>
          <Button asChild className="h-9 text-sm">
            <Link href="/book">+ New Booking</Link>
          </Button>
        </div>
      </div>

      {/* Search + Status Filter Bar */}
      <div className="bg-white dark:bg-surface-dm-2 rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="p-4 border-b border-border flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
            <input
              type="text"
              placeholder="Search ticket #, customer name, mobile, TV brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 h-10 rounded-lg border border-border bg-surface focus:border-primary outline-none text-sm"
            />
          </div>
        </div>

        {/* Status Tabs */}
        <div className="flex gap-1 overflow-x-auto px-4 pt-3 pb-0 border-b border-border scrollbar-hide">
          {STATUS_FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setActiveStatus(f.key)}
              className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold whitespace-nowrap border-b-2 transition-colors pb-3 ${
                activeStatus === f.key
                  ? 'border-primary text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary'
              }`}
            >
              {f.label}
              {counts[f.key] !== undefined && (
                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                  activeStatus === f.key ? 'bg-primary text-white' : 'bg-border text-text-secondary'
                }`}>
                  {counts[f.key] || 0}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tickets Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface text-text-secondary text-xs font-semibold uppercase tracking-wide">
              <tr>
                <th className="px-5 py-3">Ticket #</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">TV Info</th>
                <th className="px-5 py-3">Issue</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={7} className="text-center py-16">
                    <div className="flex flex-col items-center gap-3 text-text-muted">
                      <RefreshCw size={28} className="animate-spin text-primary" />
                      <p className="text-sm font-medium">Loading tickets from database...</p>
                    </div>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-16">
                    <div className="flex flex-col items-center gap-3 text-text-muted">
                      <Ticket size={40} className="opacity-30" />
                      <p className="font-medium text-sm">No tickets found</p>
                      <p className="text-xs">Try adjusting your search or filters</p>
                    </div>
                  </td>
                </tr>
              ) : (
                filtered.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-surface/60 transition-colors group">
                    {/* Ticket Number */}
                    <td className="px-5 py-3.5">
                      <div className="flex flex-col gap-0.5">
                        <Link
                          href={`/admin/tickets/${ticket.id}`}
                          className="font-mono font-bold text-primary hover:underline text-sm"
                        >
                          {ticket.ticketNumber}
                        </Link>
                        <UrgencyBadge level={ticket.urgencyLevel} />
                      </div>
                    </td>

                    {/* Customer */}
                    <td className="px-5 py-3.5">
                      {ticket.customer ? (
                        <div>
                          <p className="font-semibold text-sm">{ticket.customer.name}</p>
                          <p className="text-xs text-text-secondary font-mono">{ticket.customer.mobile}</p>
                        </div>
                      ) : (
                        <span className="text-text-muted text-xs italic">No customer</span>
                      )}
                    </td>

                    {/* TV Info */}
                    <td className="px-5 py-3.5">
                      <p className="font-semibold">{ticket.tvBrand}</p>
                      <p className="text-xs text-text-secondary">{ticket.tvModel || ticket.tvType || '—'}</p>
                    </td>

                    {/* Issue */}
                    <td className="px-5 py-3.5 max-w-[180px]">
                      <p className="text-sm font-medium truncate" title={ticket.issueCategory}>{ticket.issueCategory}</p>
                      <p className="text-xs text-text-muted truncate" title={ticket.issueDescription}>{ticket.issueDescription}</p>
                    </td>

                    {/* Date */}
                    <td className="px-5 py-3.5 whitespace-nowrap">
                      <p className="text-xs text-text-secondary">
                        {new Date(ticket.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                      </p>
                      {ticket.visitDate && (
                        <p className="text-xs text-purple-600 font-medium mt-0.5">
                          Visit: {ticket.visitDate}
                        </p>
                      )}
                    </td>

                    {/* Status */}
                    <td className="px-5 py-3.5">
                      <StatusBadge status={ticket.status} />
                    </td>

                    {/* Actions */}
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex justify-end items-center gap-2 opacity-70 group-hover:opacity-100 transition-opacity">
                        {ticket.customer?.mobile && (
                          <>
                            <a
                              href={`tel:${ticket.customer.mobile}`}
                              className="w-8 h-8 rounded-lg flex items-center justify-center border border-border hover:border-success hover:bg-success/5 hover:text-success text-text-muted transition-colors"
                              title="Call customer"
                            >
                              <Phone size={14} />
                            </a>
                            <button
                              onClick={() => handleWhatsApp(ticket)}
                              className="w-8 h-8 rounded-lg flex items-center justify-center border border-border hover:border-green-500 hover:bg-green-50 hover:text-green-700 text-text-muted transition-colors"
                              title="WhatsApp customer"
                            >
                              <MessageSquare size={14} />
                            </button>
                          </>
                        )}
                        <Link
                          href={`/admin/tickets/${ticket.id}`}
                          className="h-8 px-3 rounded-lg flex items-center gap-1 border border-border hover:border-primary hover:bg-primary/5 hover:text-primary text-text-secondary text-xs font-semibold transition-colors"
                        >
                          <Eye size={13} />
                          View
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer count */}
        {!loading && filtered.length > 0 && (
          <div className="px-5 py-3 border-t border-border text-xs text-text-muted flex justify-between">
            <span>Showing {filtered.length} of {tickets.length} tickets</span>
            <span>Click any ticket # or "View" to open details</span>
          </div>
        )}
      </div>
    </div>
  );
}
