"use client";

import React, { useState, useEffect } from 'react';
import { Search, FileText, CheckCircle2, AlertCircle, Wrench, IndianRupee, Shield, RefreshCw } from 'lucide-react';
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
  tvSize: string;
  issueCategory: string;
  issueDescription: string;
  status: string | null;
  diagnosisNotes: string | null;
  partsRequired: string | null;
  estimatedCost: string | null;
  finalCost: string | null;
  warrantyDays: number | null;
  internalNotes: string | null;
  customer?: Customer;
}

interface InventoryItem {
  id: string;
  partName: string;
  partNumber: string;
  cost: string;
  quantity: number;
}

export default function JobCardsPage() {
  const [tickets, setTickets] = useState<ServiceRequest[]>([]);
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTicket, setSelectedTicket] = useState<ServiceRequest | null>(null);

  // Form State
  const [diagnosisNotes, setDiagnosisNotes] = useState('');
  const [partsRequired, setPartsRequired] = useState('');
  const [estimatedCost, setEstimatedCost] = useState('');
  const [finalCost, setFinalCost] = useState('');
  const [warrantyDays, setWarrantyDays] = useState(30);
  const [internalNotes, setInternalNotes] = useState('');
  const [updating, setUpdating] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const resTickets = await fetch('/api/admin/tickets');
      if (resTickets.ok) {
        const tktData = await resTickets.json();
        setTickets(tktData);
      }
      const resInv = await fetch('/api/admin/inventory');
      if (resInv.ok) {
        const invData = await resInv.json();
        setInventory(invData);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Sync form state when ticket is selected
  useEffect(() => {
    if (selectedTicket) {
      setDiagnosisNotes(selectedTicket.diagnosisNotes || '');
      setPartsRequired(selectedTicket.partsRequired || '');
      setEstimatedCost(selectedTicket.estimatedCost || '');
      setFinalCost(selectedTicket.finalCost || '');
      setWarrantyDays(selectedTicket.warrantyDays || 30);
      setInternalNotes(selectedTicket.internalNotes || '');
    } else {
      setDiagnosisNotes('');
      setPartsRequired('');
      setEstimatedCost('');
      setFinalCost('');
      setWarrantyDays(30);
      setInternalNotes('');
    }
  }, [selectedTicket]);

  const filteredTickets = tickets.filter(t => {
    const query = searchQuery.toLowerCase();
    return (
      t.ticketNumber.toLowerCase().includes(query) ||
      t.tvBrand.toLowerCase().includes(query) ||
      (t.tvModel && t.tvModel.toLowerCase().includes(query)) ||
      (t.customer && t.customer.name.toLowerCase().includes(query))
    );
  });

  const handlePartSelect = (part: InventoryItem) => {
    // Append or set part to Parts Required
    const currentParts = partsRequired ? `${partsRequired}, ${part.partName}` : part.partName;
    setPartsRequired(currentParts);
    
    // Automatically fill / add to estimated cost
    const partCost = parseFloat(part.cost);
    const currentEst = parseFloat(estimatedCost || '0');
    setEstimatedCost((currentEst + partCost).toFixed(2));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTicket) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/admin/tickets/${selectedTicket.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          diagnosisNotes,
          partsRequired,
          estimatedCost,
          finalCost: finalCost || null,
          warrantyDays: Number(warrantyDays),
          internalNotes,
          // Automatically move status to IN_PROGRESS if a diagnosis note is added and status was VERIFIED
          status: selectedTicket.status === 'VERIFIED' ? 'IN_PROGRESS' : selectedTicket.status
        })
      });

      if (res.ok) {
        alert('Job card updated successfully.');
        
        // Refresh local tickets list
        const updated = tickets.map(t => {
          if (t.id === selectedTicket.id) {
            return {
              ...t,
              diagnosisNotes,
              partsRequired,
              estimatedCost,
              finalCost: finalCost || null,
              warrantyDays: Number(warrantyDays),
              internalNotes,
              status: t.status === 'VERIFIED' ? 'IN_PROGRESS' : t.status
            };
          }
          return t;
        });
        setTickets(updated);
        setSelectedTicket(null);
      } else {
        alert('Failed to save job card.');
      }
    } catch (err) {
      alert('Error saving data.');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-syne font-bold">Job Card Center</h1>
          <p className="text-text-secondary text-sm">Digitize diagnosis findings, map required spare parts, and allocate repair costs.</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2" onClick={loadData}>
          <RefreshCw size={16} /> Refresh
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tickets List */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-surface-dm-2 rounded-xl border border-border shadow-sm overflow-hidden">
            {/* Search */}
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                <input 
                  type="text" 
                  placeholder="Search ticket, TV brand, client name..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 h-10 rounded-md border border-border bg-surface focus:border-primary outline-none text-sm"
                />
              </div>
            </div>

            {/* List Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-surface text-text-secondary font-medium">
                  <tr>
                    <th className="px-6 py-4">Ticket</th>
                    <th className="px-6 py-4">Customer / Brand</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Job Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {loading ? (
                    <tr>
                      <td colSpan={4} className="text-center py-8 text-text-muted">Loading active repair listings...</td>
                    </tr>
                  ) : filteredTickets.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="text-center py-8 text-text-muted">No tickets found.</td>
                    </tr>
                  ) : (
                    filteredTickets.map((tkt) => {
                      const hasJobCard = tkt.diagnosisNotes || tkt.partsRequired || tkt.estimatedCost;
                      return (
                        <tr 
                          key={tkt.id} 
                          onClick={() => setSelectedTicket(tkt)}
                          className={`hover:bg-surface/50 transition-colors cursor-pointer ${
                            selectedTicket?.id === tkt.id ? 'bg-primary/5' : ''
                          }`}
                        >
                          <td className="px-6 py-4">
                            <span className="font-mono font-bold text-primary">{tkt.ticketNumber}</span>
                            <div className="text-[10px] text-text-muted mt-1">Issue: {tkt.issueCategory}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="font-medium">{tkt.customer?.name}</div>
                            <div className="text-xs text-text-secondary">{tkt.tvBrand} {tkt.tvModel || ''}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-800">
                              {tkt.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            {hasJobCard ? (
                              <span className="inline-flex items-center gap-1 text-xs text-success font-semibold">
                                <CheckCircle2 size={14} /> Completed
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs text-warning font-semibold">
                                <AlertCircle size={14} /> Pending Draft
                              </span>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Job Card Form Panel */}
        <div>
          {selectedTicket ? (
            <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl border border-border shadow-sm space-y-5 sticky top-6 max-h-[85vh] overflow-y-auto">
              <div className="border-b border-border pb-3 flex justify-between items-start">
                <div>
                  <h2 className="font-syne font-bold text-base flex items-center gap-2">
                    <FileText size={18} className="text-primary" />
                    Job Card: {selectedTicket.ticketNumber}
                  </h2>
                  <p className="text-xs text-text-muted mt-0.5">{selectedTicket.customer?.name} - {selectedTicket.tvBrand}</p>
                </div>
                <Button variant="outline" size="sm" className="h-7 px-2 text-xs" onClick={() => setSelectedTicket(null)}>
                  Close
                </Button>
              </div>

              <div className="bg-surface p-3 rounded-lg border border-border text-xs text-text-secondary space-y-1">
                <p><strong>Customer Symptom:</strong> {selectedTicket.issueDescription}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-sm">
                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase mb-1">Diagnosis Notes</label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Describe issues found (e.g. faulty LEDs, shorted PCB)..."
                    value={diagnosisNotes}
                    onChange={(e) => setDiagnosisNotes(e.target.value)}
                    className="w-full p-3 rounded border border-border bg-surface outline-none focus:border-primary text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase mb-1">Parts Replaced / Required</label>
                  <input
                    type="text"
                    placeholder="e.g. 43 inch Backlight Strip"
                    value={partsRequired}
                    onChange={(e) => setPartsRequired(e.target.value)}
                    className="w-full h-10 px-3 rounded border border-border bg-surface outline-none focus:border-primary text-xs"
                  />
                  
                  {/* Quick Select from Inventory */}
                  <div className="mt-2 space-y-1.5">
                    <span className="text-[10px] font-semibold text-text-muted block">Quick Add Spare Parts:</span>
                    <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto p-1 border border-border/50 rounded bg-surface-2">
                      {inventory.length === 0 ? (
                        <span className="text-[10px] text-text-muted p-1">No parts in inventory</span>
                      ) : (
                        inventory.map(part => (
                          <button
                            key={part.id}
                            type="button"
                            disabled={part.quantity <= 0}
                            onClick={() => handlePartSelect(part)}
                            className="text-[10px] bg-white hover:bg-primary/10 border border-border hover:border-primary/50 text-text-secondary hover:text-primary px-2 py-0.5 rounded transition-all disabled:opacity-50 disabled:pointer-events-none"
                          >
                            + {part.partName} (₹{part.cost})
                          </button>
                        ))
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-1 flex items-center gap-1"><IndianRupee size={12} /> Estimate Cost</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      placeholder="0.00"
                      value={estimatedCost}
                      onChange={(e) => setEstimatedCost(e.target.value)}
                      className="w-full h-9 px-3 rounded border border-border bg-surface outline-none focus:border-primary text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-1 flex items-center gap-1"><IndianRupee size={12} /> Final Cost</label>
                    <input
                      type="number"
                      step="0.01"
                      placeholder="0.00"
                      value={finalCost}
                      onChange={(e) => setFinalCost(e.target.value)}
                      className="w-full h-9 px-3 rounded border border-border bg-surface outline-none focus:border-primary text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-1 flex items-center gap-1"><Shield size={12} /> Warranty Days</label>
                    <input
                      type="number"
                      required
                      value={warrantyDays}
                      onChange={(e) => setWarrantyDays(Number(e.target.value))}
                      className="w-full h-9 px-3 rounded border border-border bg-surface outline-none focus:border-primary text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-text-secondary uppercase mb-1 flex items-center gap-1"><Wrench size={12} /> Status Move</label>
                    <div className="h-9 flex items-center text-xs font-semibold px-3 bg-surface border border-border rounded text-text-muted">
                      {selectedTicket.status === 'VERIFIED' ? 'IN_PROGRESS' : selectedTicket.status}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-secondary uppercase mb-1">Internal Notes</label>
                  <textarea
                    rows={2}
                    placeholder="Private notes (only seen by admin & engineers)..."
                    value={internalNotes}
                    onChange={(e) => setInternalNotes(e.target.value)}
                    className="w-full p-3 rounded border border-border bg-surface outline-none focus:border-primary text-xs"
                  />
                </div>

                <Button type="submit" className="w-full" disabled={updating}>
                  {updating ? 'Saving Changes...' : 'Save Job Card'}
                </Button>
              </form>
            </div>
          ) : (
            <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl border border-border shadow-sm flex flex-col items-center justify-center text-center h-72 text-text-muted">
              <FileText size={40} className="opacity-40 mb-3" />
              <h3 className="font-syne font-semibold text-base mb-1">No Ticket Selected</h3>
              <p className="text-xs max-w-[200px]">Click a ticket from the list to draft or edit its engineering job card.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
