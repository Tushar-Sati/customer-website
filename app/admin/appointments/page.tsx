"use client";

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Clock, User, Phone, MapPin, CheckCircle, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ServiceRequest {
  id: string;
  ticketNumber: string;
  tvBrand: string;
  tvModel: string | null;
  tvSize: string;
  issueCategory: string;
  visitDate: string | null;
  visitSlot: string | null;
  status: string | null;
  customer?: {
    name: string;
    mobile: string;
    address: string | null;
  };
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<ServiceRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDayAppointments, setSelectedDayAppointments] = useState<ServiceRequest[]>([]);
  const [selectedDateStr, setSelectedDateStr] = useState<string>('');
  
  // Reschedule state
  const [reschedulingAppt, setReschedulingAppt] = useState<ServiceRequest | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newSlot, setNewSlot] = useState('10:00 AM - 01:00 PM');
  const [updating, setUpdating] = useState(false);



  // Wait, let's fetch all tickets. Let's create `/api/admin/tickets` GET API route first or query here.
  // To keep it simple, we can fetch from a generic `/api/admin/tickets` which we will create shortly.
  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/admin/tickets');
        if (res.ok) {
          const data = await res.json();
          setAppointments(data.filter((t: ServiceRequest) => t.visitDate));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  // Calendar calculations
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const firstDayIndex = new Date(year, month, 1).getDay(); // Day of week for 1st
  // Adjust so Mon = 0, Sun = 6
  const startOffset = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
  
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const calendarDays = [];
  // Fill offset days
  for (let i = 0; i < startOffset; i++) {
    calendarDays.push(null);
  }
  // Fill actual month days
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(new Date(year, month, i));
  }

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const formatDayKey = (date: Date) => {
    const d = date.getDate().toString().padStart(2, '0');
    const m = (date.getMonth() + 1).toString().padStart(2, '0');
    const y = date.getFullYear();
    return `${y}-${m}-${d}`;
  };

  const handleDayClick = (date: Date | null) => {
    if (!date) return;
    const key = formatDayKey(date);
    setSelectedDateStr(key);
    const filtered = appointments.filter(a => a.visitDate === key);
    setSelectedDayAppointments(filtered);
  };

  const handleRescheduleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reschedulingAppt) return;
    setUpdating(true);
    try {
      const res = await fetch(`/api/admin/tickets/${reschedulingAppt.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visitDate: newDate,
          visitSlot: newSlot,
          status: 'APPOINTMENT_SCHEDULED'
        })
      });
      if (res.ok) {
        // Refresh local state
        const updatedAppts = appointments.map(a => {
          if (a.id === reschedulingAppt.id) {
            return { ...a, visitDate: newDate, visitSlot: newSlot, status: 'APPOINTMENT_SCHEDULED' };
          }
          return a;
        });
        setAppointments(updatedAppts);
        setReschedulingAppt(null);
        // Refresh day view
        const dayKey = selectedDateStr;
        const filtered = updatedAppts.filter(a => a.visitDate === dayKey);
        setSelectedDayAppointments(filtered);
        alert('Appointment rescheduled successfully.');
      } else {
        alert('Failed to reschedule.');
      }
    } catch (err) {
      alert('Error updating database.');
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-syne font-bold">Appointments Calendar</h1>
          <p className="text-text-secondary text-sm">Manage scheduled technician visits and service slots.</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2" onClick={() => {
          // Re-fetch
          fetch('/api/admin/tickets')
            .then(res => res.json())
            .then(data => setAppointments(data.filter((t: ServiceRequest) => t.visitDate)));
        }}>
          <RefreshCw size={16} /> Refresh
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Monthly view */}
        <div className="lg:col-span-2 bg-white dark:bg-surface-dm-2 p-6 rounded-xl border border-border shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-syne font-bold text-primary">
              {monthNames[month]} {year}
            </h2>
            <div className="flex gap-1">
              <Button variant="outline" size="icon" className="h-8 w-8 rounded-md" onClick={prevMonth}>
                <ChevronLeft size={16} />
              </Button>
              <Button variant="outline" size="icon" className="h-8 w-8 rounded-md" onClick={nextMonth}>
                <ChevronRight size={16} />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-text-muted mb-2">
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
            <div>Sun</div>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {calendarDays.map((day, idx) => {
              if (day === null) {
                return <div key={`empty-${idx}`} className="h-20 bg-surface/30 rounded-lg border border-transparent"></div>;
              }
              const key = formatDayKey(day);
              const dayAppts = appointments.filter(a => a.visitDate === key);
              const isSelected = selectedDateStr === key;
              const isToday = formatDayKey(new Date()) === key;

              return (
                <button
                  key={key}
                  onClick={() => handleDayClick(day)}
                  className={`h-20 p-2 text-left rounded-lg border flex flex-col justify-between transition-all hover:border-primary/50 hover:bg-primary/5 ${
                    isSelected ? 'border-primary bg-primary/5 shadow-sm' : 'border-border bg-white dark:bg-surface-dm-3'
                  } ${isToday ? 'ring-2 ring-primary ring-offset-2 dark:ring-offset-surface-dm' : ''}`}
                >
                  <span className={`text-xs font-bold ${isToday ? 'text-primary' : 'text-text-secondary'}`}>
                    {day.getDate()}
                  </span>
                  
                  {dayAppts.length > 0 && (
                    <div className="w-full space-y-1">
                      <div className="h-1.5 w-full bg-primary/20 rounded-full overflow-hidden">
                        <div className="h-full bg-primary" style={{ width: '100%' }}></div>
                      </div>
                      <span className="text-[10px] text-primary font-medium block">
                        {dayAppts.length} visit{dayAppts.length > 1 ? 's' : ''}
                      </span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Day details / Rescheduler */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl border border-border shadow-sm min-h-[300px]">
            <h2 className="font-syne font-bold text-lg mb-4 flex items-center gap-2">
              <CalendarIcon size={18} className="text-primary" />
              {selectedDateStr ? `Visits for ${new Date(selectedDateStr).toLocaleDateString('en-IN', { dateStyle: 'medium' })}` : 'Select a date'}
            </h2>

            {selectedDayAppointments.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-text-muted">
                <Clock size={32} className="opacity-50 mb-2" />
                <p className="text-sm">No technician visits scheduled for this date.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {selectedDayAppointments.map((appt) => (
                  <div key={appt.id} className="p-4 rounded-lg border border-border bg-surface hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-mono text-xs font-semibold text-primary">{appt.ticketNumber}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                        appt.status === 'REPAIR_COMPLETED' ? 'bg-success/15 text-success' : 'bg-primary/10 text-primary'
                      }`}>
                        {appt.status?.replace('_', ' ')}
                      </span>
                    </div>

                    <p className="font-medium text-sm mb-1">{appt.customer?.name || 'Customer'}</p>
                    <p className="text-xs text-text-secondary mb-3">{appt.tvBrand} - {appt.issueCategory}</p>
                    
                    <div className="space-y-1.5 text-xs text-text-muted mb-4">
                      <div className="flex items-center gap-1.5"><Clock size={12} /> {appt.visitSlot}</div>
                      <div className="flex items-center gap-1.5"><Phone size={12} /> {appt.customer?.mobile}</div>
                      <div className="flex items-start gap-1.5"><MapPin size={12} className="mt-0.5" /> <span className="line-clamp-1">{appt.customer?.address}</span></div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="h-8 py-0 px-3 text-xs w-full" onClick={() => {
                        setReschedulingAppt(appt);
                        setNewDate(appt.visitDate || '');
                        setNewSlot(appt.visitSlot || '10:00 AM - 01:00 PM');
                      }}>
                        Reschedule
                      </Button>
                      <Button variant="outline" size="sm" className="h-8 py-0 px-3 text-xs w-full" asChild>
                        <a href={`/admin/tickets/${appt.id}`}>Details</a>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Reschedule Modal / Widget */}
          {reschedulingAppt && (
            <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl border-2 border-primary shadow-lg animate-in fade-in slide-in-from-bottom-4 duration-200">
              <h3 className="font-syne font-bold text-base mb-3 text-primary flex items-center gap-2">
                <RefreshCw size={16} /> Reschedule Visit
              </h3>
              <p className="text-xs text-text-secondary mb-4">
                Update visit details for <strong>{reschedulingAppt.ticketNumber}</strong> ({reschedulingAppt.customer?.name})
              </p>

              <form onSubmit={handleRescheduleSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-text-secondary mb-1">New Visit Date</label>
                  <input
                    type="date"
                    required
                    value={newDate}
                    onChange={(e) => setNewDate(e.target.value)}
                    className="w-full h-9 px-3 rounded border border-border bg-surface text-sm outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-text-secondary mb-1">Preferred Time Slot</label>
                  <select
                    value={newSlot}
                    onChange={(e) => setNewSlot(e.target.value)}
                    className="w-full h-9 px-3 rounded border border-border bg-surface text-sm outline-none focus:border-primary"
                  >
                    <option>10:00 AM - 01:00 PM</option>
                    <option>02:00 PM - 05:00 PM</option>
                    <option>06:00 PM - 09:00 PM</option>
                  </select>
                </div>
                
                <div className="flex gap-2 pt-2">
                  <Button type="button" variant="outline" size="sm" className="h-9 w-full" onClick={() => setReschedulingAppt(null)}>
                    Cancel
                  </Button>
                  <Button type="submit" size="sm" className="h-9 w-full" disabled={updating}>
                    {updating ? 'Saving...' : 'Save'}
                  </Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
