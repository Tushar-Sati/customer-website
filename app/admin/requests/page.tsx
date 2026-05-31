"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Filter, MoreVertical, Phone, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Customer {
  name: string;
  mobile: string;
}

interface ServiceRequest {
  id: string;
  ticketNumber: string;
  tvBrand: string;
  tvModel: string | null;
  issueCategory: string;
  city: string;
  createdAt: string;
  status: string | null;
  urgencyLevel: string | null;
  customer?: Customer;
}

export default function ServiceRequestsPage() {
  const [requests, setRequests] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const fetchRequests = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/tickets');
      if (res.ok) {
        const data = await res.json();
        setRequests(data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const filteredRequests = requests.filter(req => {
    const query = searchQuery.toLowerCase();
    const matchesSearch = (
      req.ticketNumber.toLowerCase().includes(query) ||
      (req.customer && req.customer.name.toLowerCase().includes(query)) ||
      (req.customer && req.customer.mobile.includes(query)) ||
      req.tvBrand.toLowerCase().includes(query)
    );

    const matchesStatus = statusFilter === 'ALL' || req.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-syne font-bold">Service Requests</h1>
          <p className="text-text-secondary text-sm">Review, verify, and update status logs for customer inquiries.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2" onClick={fetchRequests}>
            <RefreshCw size={16} /> Refresh
          </Button>
          <Button asChild>
            <Link href="/book">+ New Request</Link>
          </Button>
        </div>
      </div>

      <div className="bg-white dark:bg-surface-dm-2 rounded-xl border border-border shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-border flex flex-wrap gap-4 items-center justify-between">
          <div className="relative w-full sm:w-96 flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input 
              type="text" 
              placeholder="Search ticket, customer name, mobile..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 h-10 rounded-md border border-border bg-surface focus:border-primary outline-none text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-10 px-3 rounded-md border border-border bg-surface outline-none text-sm font-semibold"
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING_REVIEW">Pending Review</option>
              <option value="VERIFIED">Verified</option>
              <option value="APPOINTMENT_SCHEDULED">Scheduled</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="REPAIR_COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-surface text-text-secondary font-medium">
              <tr>
                <th className="px-6 py-4">Ticket</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Mobile</th>
                <th className="px-6 py-4">TV Brand</th>
                <th className="px-6 py-4">Issue</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-text-muted">Loading requests database...</td>
                </tr>
              ) : filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-text-muted">No service requests found.</td>
                </tr>
              ) : (
                filteredRequests.map((req) => (
                  <tr key={req.id} className="hover:bg-surface/50 transition-colors">
                    <td className="px-6 py-4 font-mono font-bold text-primary">
                      <Link href={`/admin/tickets/${req.id}`}>{req.ticketNumber}</Link>
                    </td>
                    <td className="px-6 py-4 font-medium">{req.customer?.name}</td>
                    <td className="px-6 py-4 font-mono">{req.customer?.mobile}</td>
                    <td className="px-6 py-4">{req.tvBrand} {req.tvModel || ''}</td>
                    <td className="px-6 py-4 truncate max-w-[150px]" title={req.issueCategory}>{req.issueCategory}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        req.status === 'REPAIR_COMPLETED' ? 'bg-success/15 text-success' :
                        req.status === 'PENDING_REVIEW' ? 'bg-warning/15 text-warning' :
                        req.status === 'CANCELLED' ? 'bg-danger/15 text-danger' :
                        'bg-blue-100 text-blue-800'
                      }`}>
                        {req.status?.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-3 items-center">
                        <a href={`tel:${req.customer?.mobile}`} className="text-text-secondary hover:text-success">
                          <Phone size={16} />
                        </a>
                        <Link href={`/admin/tickets/${req.id}`} className="text-primary hover:underline font-semibold">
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
      </div>
    </div>
  );
}
