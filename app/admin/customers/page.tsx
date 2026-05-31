"use client";

import React, { useState, useEffect } from 'react';
import { Search, User, Mail, Phone, MapPin, Ticket, ShieldAlert, History, ArrowRight, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface Customer {
  id: string;
  name: string;
  mobile: string;
  email: string | null;
  address: string | null;
  landmark: string | null;
  city: string | null;
  pincode: string | null;
  isVerified: boolean;
  totalRequests: number;
  createdAt: string;
}

interface ServiceRequest {
  id: string;
  ticketNumber: string;
  tvBrand: string;
  tvModel: string | null;
  issueCategory: string;
  status: string | null;
  createdAt: string;
  customerId: string | null;
}

export default function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [tickets, setTickets] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const loadData = async () => {
    setLoading(true);
    try {
      const resCust = await fetch('/api/admin/customers');
      if (resCust.ok) {
        const custData = await resCust.json();
        setCustomers(custData);
      }
      
      const resTickets = await fetch('/api/admin/tickets');
      if (resTickets.ok) {
        const tktData = await resTickets.json();
        setTickets(tktData);
      }
    } catch (e) {
      console.error("Error loading CRM data", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Filter customers
  const filteredCustomers = customers.filter(c => {
    const query = searchQuery.toLowerCase();
    return (
      c.name.toLowerCase().includes(query) ||
      c.mobile.includes(query) ||
      (c.email && c.email.toLowerCase().includes(query)) ||
      (c.city && c.city.toLowerCase().includes(query))
    );
  });

  // Get tickets for selected customer
  const customerTickets = selectedCustomer
    ? tickets.filter(t => t.customerId === selectedCustomer.id)
    : [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-syne font-bold">Customer CRM</h1>
          <p className="text-text-secondary text-sm">View repair history, verify contact numbers, and manage client relations.</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2" onClick={loadData}>
          <RefreshCw size={16} /> Refresh
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main CRM Table */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-surface-dm-2 rounded-xl border border-border shadow-sm overflow-hidden">
            {/* Search toolbar */}
            <div className="p-4 border-b border-border flex items-center justify-between">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                <input 
                  type="text" 
                  placeholder="Search by name, mobile, email, city..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 h-10 rounded-md border border-border bg-surface focus:border-primary outline-none text-sm"
                />
              </div>
            </div>

            {/* List */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface text-text-secondary font-medium">
                  <tr>
                    <th className="px-6 py-4">Customer Details</th>
                    <th className="px-6 py-4">Verification</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4 text-center">Tickets</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {loading ? (
                    <tr>
                      <td colSpan={4} className="text-center py-10 text-text-muted">Loading CRM database...</td>
                    </tr>
                  ) : filteredCustomers.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-10 text-text-muted">No customers found.</td>
                    </tr>
                  ) : (
                    filteredCustomers.map((cust) => (
                      <tr 
                        key={cust.id} 
                        onClick={() => setSelectedCustomer(cust)}
                        className={`hover:bg-surface/50 transition-colors cursor-pointer ${
                          selectedCustomer?.id === cust.id ? 'bg-primary/5' : ''
                        }`}
                      >
                        <td className="px-6 py-4">
                          <div className="font-semibold text-text-primary">{cust.name}</div>
                          <div className="text-xs text-text-muted font-mono">{cust.mobile}</div>
                          {cust.email && <div className="text-xs text-text-muted">{cust.email}</div>}
                        </td>
                        <td className="px-6 py-4">
                          {cust.isVerified ? (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-success/15 text-success">
                              Verified
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-warning/15 text-warning">
                              Pending
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-text-secondary">
                          <div>{cust.city || 'N/A'}</div>
                          <div className="text-xs font-mono">{cust.pincode || ''}</div>
                        </td>
                        <td className="px-6 py-4 text-center font-bold text-primary">
                          {cust.totalRequests || 0}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Selected Customer side view */}
        <div>
          {selectedCustomer ? (
            <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl border border-border shadow-sm space-y-6 sticky top-6">
              <div className="flex items-center gap-4 border-b border-border pb-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                  {selectedCustomer.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h2 className="font-syne font-bold text-lg leading-tight">{selectedCustomer.name}</h2>
                  <p className="text-xs text-text-muted">Registered {new Date(selectedCustomer.createdAt).toLocaleDateString('en-IN')}</p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider">Contact Info</h3>
                <div className="space-y-2 text-sm text-text-secondary">
                  <div className="flex items-center gap-2">
                    <Phone size={14} className="text-text-muted" />
                    <span className="font-mono">{selectedCustomer.mobile}</span>
                  </div>
                  {selectedCustomer.email && (
                    <div className="flex items-center gap-2">
                      <Mail size={14} className="text-text-muted" />
                      <span>{selectedCustomer.email}</span>
                    </div>
                  )}
                  <div className="flex items-start gap-2">
                    <MapPin size={14} className="text-text-muted mt-0.5" />
                    <div>
                      <p>{selectedCustomer.address}</p>
                      {selectedCustomer.landmark && <p className="text-xs text-text-muted">Landmark: {selectedCustomer.landmark}</p>}
                      <p className="font-semibold text-text-primary mt-1">{selectedCustomer.city} - {selectedCustomer.pincode}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-1.5">
                  <History size={14} /> Repair History ({customerTickets.length})
                </h3>
                {customerTickets.length === 0 ? (
                  <p className="text-xs text-text-muted">No tickets found for this client.</p>
                ) : (
                  <div className="space-y-3">
                    {customerTickets.map(tkt => (
                      <div key={tkt.id} className="p-3 rounded-lg border border-border bg-surface text-xs flex justify-between items-center hover:border-primary/50 transition-colors">
                        <div>
                          <div className="font-mono font-semibold text-primary">{tkt.ticketNumber}</div>
                          <div className="font-medium text-text-secondary mt-0.5">{tkt.tvBrand} - {tkt.issueCategory}</div>
                          <div className="text-[10px] text-text-muted mt-0.5">{new Date(tkt.createdAt).toLocaleDateString('en-IN')}</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded-full font-semibold ${
                            tkt.status === 'REPAIR_COMPLETED' ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'
                          }`}>
                            {tkt.status?.replace('_', ' ')}
                          </span>
                          <Link href={`/admin/tickets/${tkt.id}`} className="text-text-muted hover:text-primary">
                            <ArrowRight size={14} />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl border border-border shadow-sm flex flex-col items-center justify-center text-center h-72 text-text-muted">
              <User size={40} className="opacity-40 mb-3" />
              <h3 className="font-syne font-semibold text-base mb-1">No Customer Selected</h3>
              <p className="text-xs max-w-[200px]">Click a row in the directory table to inspect client details and history.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
