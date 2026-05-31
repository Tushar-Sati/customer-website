"use client";

import React, { useState } from 'react';
import { Settings, Store, Shield, MessageSquare, Save, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'business' | 'rules' | 'notifications'>('business');
  
  // Settings Form State
  const [storeName, setStoreName] = useState('Dinesh Electronics');
  const [phone, setPhone] = useState('+91 98991 47254');
  const [email, setEmail] = useState('dineshelectronicsghaziabad@gmail.com');
  const [address, setAddress] = useState('Dinesh electronic, Gali No. 3, Balaji Enclave, Kailash Puram, Krishna Garden Colony, Sadarpur, Ghaziabad, Uttar Pradesh 201013');

  const [defaultWarranty, setDefaultWarranty] = useState(30);
  const [autoVerification, setAutoVerification] = useState(true);

  const [verifyTemplate, setVerifyTemplate] = useState('Hi {name}, your TV repair booking has been verified successfully. Ticket number is {ticket}. We will schedule a technician visit shortly.');
  const [scheduleTemplate, setScheduleTemplate] = useState('Hi {name}, our technician visit is scheduled for {date} during the slot {slot}. Ticket: {ticket}. Dinesh Electronics.');
  const [completeTemplate, setCompleteTemplate] = useState('Hi {name}, your TV repair is completed. Part replaced: {parts}. Warranty: {warranty} days. Final Cost: ₹{cost}. Thank you, Dinesh Electronics.');

  const [saving, setSaving] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      alert('Settings updated successfully!');
    }, 800);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-syne font-bold flex items-center gap-2">
          <Settings size={26} className="text-primary" />
          Settings Center
        </h1>
        <p className="text-text-secondary text-sm">Configure your service rules, business details, and automatic customer message templates.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Navigation Sidebar */}
        <div className="md:w-60 shrink-0 flex flex-row md:flex-col gap-1 overflow-x-auto pb-2 md:pb-0">
          <button
            onClick={() => setActiveTab('business')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'business'
                ? 'bg-primary text-white shadow-sm'
                : 'text-text-secondary hover:bg-surface hover:text-primary'
            }`}
          >
            <Store size={18} /> Business Profile
          </button>
          <button
            onClick={() => setActiveTab('rules')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'rules'
                ? 'bg-primary text-white shadow-sm'
                : 'text-text-secondary hover:bg-surface hover:text-primary'
            }`}
          >
            <Shield size={18} /> Service Rules
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'notifications'
                ? 'bg-primary text-white shadow-sm'
                : 'text-text-secondary hover:bg-surface hover:text-primary'
            }`}
          >
            <MessageSquare size={18} /> WhatsApp Templates
          </button>
        </div>

        {/* Settings Form Column */}
        <div className="flex-1 bg-white dark:bg-surface-dm-2 p-6 rounded-xl border border-border shadow-sm">
          <form onSubmit={handleSave} className="space-y-6 text-sm">
            
            {/* TAB 1: Business Profile */}
            {activeTab === 'business' && (
              <div className="space-y-4">
                <h2 className="text-base font-bold font-syne text-primary pb-2 border-b border-border">Store Settings</h2>
                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase mb-1">Business Name</label>
                  <input
                    type="text"
                    required
                    value={storeName}
                    onChange={(e) => setStoreName(e.target.value)}
                    className="w-full h-10 px-3 rounded border border-border bg-surface outline-none focus:border-primary"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-text-secondary uppercase mb-1">Support Mobile</label>
                    <input
                      type="text"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full h-10 px-3 rounded border border-border bg-surface outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-text-secondary uppercase mb-1">Support Email</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full h-10 px-3 rounded border border-border bg-surface outline-none focus:border-primary"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase mb-1">Store Address</label>
                  <textarea
                    required
                    rows={3}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full p-3 rounded border border-border bg-surface outline-none focus:border-primary"
                  />
                </div>
              </div>
            )}

            {/* TAB 2: Service Rules */}
            {activeTab === 'rules' && (
              <div className="space-y-4">
                <h2 className="text-base font-bold font-syne text-primary pb-2 border-b border-border">Repair Configurations</h2>
                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase mb-1">Default Warranty Days</label>
                  <input
                    type="number"
                    required
                    min="0"
                    value={defaultWarranty}
                    onChange={(e) => setDefaultWarranty(Number(e.target.value))}
                    className="w-full h-10 px-3 rounded border border-border bg-surface outline-none focus:border-primary"
                  />
                  <span className="text-[10px] text-text-muted mt-1 block">Number of days warranty applied to job cards by default.</span>
                </div>
                <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-surface mt-4">
                  <div>
                    <div className="font-semibold text-text-primary text-xs">Auto-Verify Bookings</div>
                    <div className="text-[10px] text-text-muted mt-0.5">Skip manual PENDING_REVIEW step when customers book from the website.</div>
                  </div>
                  <input 
                    type="checkbox"
                    checked={autoVerification}
                    onChange={(e) => setAutoVerification(e.target.checked)}
                    className="w-4 h-4 text-primary focus:ring-primary rounded"
                  />
                </div>
              </div>
            )}

            {/* TAB 3: WhatsApp Templates */}
            {activeTab === 'notifications' && (
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-border pb-2">
                  <h2 className="text-base font-bold font-syne text-primary">Automated WhatsApp Templates</h2>
                  <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded font-semibold">Active</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase mb-1">VERIFIED status message</label>
                  <textarea
                    rows={3}
                    value={verifyTemplate}
                    onChange={(e) => setVerifyTemplate(e.target.value)}
                    className="w-full p-3 rounded border border-border bg-surface outline-none focus:border-primary text-xs"
                  />
                  <span className="text-[10px] text-text-muted block mt-1">Variables: `&#123;name&#125;`, `&#123;ticket&#125;`</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase mb-1">APPOINTMENT SCHEDULED status message</label>
                  <textarea
                    rows={3}
                    value={scheduleTemplate}
                    onChange={(e) => setScheduleTemplate(e.target.value)}
                    className="w-full p-3 rounded border border-border bg-surface outline-none focus:border-primary text-xs"
                  />
                  <span className="text-[10px] text-text-muted block mt-1">Variables: `&#123;name&#125;`, `&#123;ticket&#125;`, `&#123;date&#125;`, `&#123;slot&#125;`</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-text-secondary uppercase mb-1">REPAIR COMPLETED status message</label>
                  <textarea
                    rows={3}
                    value={completeTemplate}
                    onChange={(e) => setCompleteTemplate(e.target.value)}
                    className="w-full p-3 rounded border border-border bg-surface outline-none focus:border-primary text-xs"
                  />
                  <span className="text-[10px] text-text-muted block mt-1">Variables: `&#123;name&#125;`, `&#123;ticket&#125;`, `&#123;parts&#125;`, `&#123;warranty&#125;`, `&#123;cost&#125;`</span>
                </div>
              </div>
            )}

            {/* Save Buttons */}
            <div className="pt-4 border-t border-border flex justify-end">
              <Button type="submit" className="flex items-center gap-2" disabled={saving}>
                <Save size={16} />
                {saving ? 'Saving...' : 'Save Settings'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
