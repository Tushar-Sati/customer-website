"use client";

import React, { useState, useEffect } from 'react';
import { RefreshCw, ClipboardList, CheckCircle2, Clock, User, Phone, MapPin, IndianRupee, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';

interface Ticket {
  id: string;
  ticketNumber: string;
  tvBrand: string;
  tvModel: string | null;
  tvSize: string;
  issueCategory: string;
  status: string | null;
  urgencyLevel: string | null;
  customer?: {
    name: string;
  };
}

interface DashboardStats {
  newToday: number;
  activeRepairs: number;
  urgentActive: number;
  monthlyRevenue: number;
  appointmentsToday: number;
  pipelineCounts: {
    PENDING_REVIEW: number;
    VERIFIED: number;
    APPOINTMENT_SCHEDULED: number;
    IN_PROGRESS: number;
    REPAIR_COMPLETED: number;
    CANCELLED: number;
  };
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    try {
      const resStats = await fetch('/api/admin/stats');
      if (resStats.ok) {
        const statsData = await resStats.json();
        setStats(statsData);
      }
      
      const resTickets = await fetch('/api/admin/tickets');
      if (resTickets.ok) {
        const ticketsData = await resTickets.json();
        setTickets(ticketsData);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // 1. Fetch initial statistics
    setLoading(true);
    fetchStats();

    // 2. Subscribe to real-time updates on service_requests table
    const channel = supabase
      .channel('service-requests-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'service_requests'
        },
        (payload: any) => {
          console.log('Real-time update received:', payload);
          fetchStats();
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const getTicketsByStatus = (status: string) => {
    return tickets.filter(t => t.status === status);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-syne font-bold">Today's Overview</h1>
          <p className="text-text-secondary text-sm">Real-time status of service bookings and repair operations.</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2" onClick={fetchStats}>
          <RefreshCw size={16} /> Refresh
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-12 text-text-muted">Loading dashboard overview...</div>
      ) : stats ? (
        <>
          {/* KPI Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard 
              title="New Requests Today" 
              value={stats.newToday.toString()} 
              delta="Fresh entries" 
              color="blue" 
            />
            <KPICard 
              title="Active Repairs" 
              value={stats.activeRepairs.toString()} 
              delta={`${stats.urgentActive} urgent priority`} 
              color="orange" 
            />
            <KPICard 
              title="Revenue This Month" 
              value={`₹${stats.monthlyRevenue.toLocaleString('en-IN')}`} 
              delta="Repair operations" 
              color="green" 
            />
            <KPICard 
              title="Today's Appointments" 
              value={stats.appointmentsToday.toString()} 
              delta="Visits scheduled" 
              color="purple" 
            />
          </div>

          {/* Pipeline Kanban */}
          <div className="mt-8">
            <h2 className="text-lg font-semibold mb-4 font-syne">Pipeline Pipeline</h2>
            <div className="flex gap-4 overflow-x-auto pb-6">
              <KanbanColumn 
                title="Pending Review" 
                tickets={getTicketsByStatus('PENDING_REVIEW')} 
                color="border-amber-500" 
              />
              <KanbanColumn 
                title="Verified" 
                tickets={getTicketsByStatus('VERIFIED')} 
                color="border-blue-500" 
              />
              <KanbanColumn 
                title="Appointment Scheduled" 
                tickets={getTicketsByStatus('APPOINTMENT_SCHEDULED')} 
                color="border-indigo-500" 
              />
              <KanbanColumn 
                title="In Progress" 
                tickets={getTicketsByStatus('IN_PROGRESS')} 
                color="border-purple-500" 
              />
              <KanbanColumn 
                title="Repair Completed" 
                tickets={getTicketsByStatus('REPAIR_COMPLETED')} 
                color="border-green-500" 
              />
            </div>
          </div>
        </>
      ) : (
        <div className="text-center py-12 text-text-muted">Error loading stats.</div>
      )}
    </div>
  );
}

function KPICard({ title, value, delta, color }: { title: string, value: string, delta: string, color: string }) {
  const colorMap: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    orange: "bg-orange-50 text-orange-600 border-orange-100",
    green: "bg-green-50 text-green-600 border-green-100",
    purple: "bg-purple-50 text-purple-600 border-purple-100",
  };
  
  return (
    <div className={`p-5 rounded-xl border ${colorMap[color]} dark:bg-opacity-10 dark:border-opacity-20`}>
      <h3 className="text-sm font-medium opacity-80 mb-1">{title}</h3>
      <div className="text-3xl font-bold font-syne">{value}</div>
      <div className="text-xs mt-2 opacity-90">{delta}</div>
    </div>
  );
}

function KanbanColumn({ title, tickets, color }: { title: string, tickets: Ticket[], color: string }) {
  return (
    <div className="min-w-[300px] w-[300px] bg-surface-2 dark:bg-surface-dm-3 rounded-lg border border-border p-3 flex flex-col h-[500px]">
      <div className={`flex justify-between items-center mb-3 pb-2 border-b-2 ${color}`}>
        <h3 className="font-medium text-sm text-text-primary">{title}</h3>
        <span className="bg-border text-xs px-2 py-0.5 rounded-full font-bold">{tickets.length}</span>
      </div>
      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {tickets.length === 0 ? (
          <div className="text-center py-10 text-xs text-text-muted italic bg-surface/50 border border-dashed border-border rounded-lg">
            No tickets in this stage
          </div>
        ) : (
          tickets.map((tkt) => (
            <Link 
              href={`/admin/tickets/${tkt.id}`}
              key={tkt.id} 
              className="block bg-white dark:bg-surface-dm-2 p-3 rounded shadow-sm border border-border hover:border-primary/50 transition-all text-xs cursor-pointer group hover:shadow-md"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-mono text-[10px] font-bold text-primary group-hover:underline">
                  {tkt.ticketNumber}
                </span>
                {tkt.urgencyLevel === 'Emergency' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-danger"></span>
                )}
                {tkt.urgencyLevel === 'Urgent' && (
                  <span className="w-1.5 h-1.5 rounded-full bg-warning"></span>
                )}
              </div>
              <div className="font-semibold text-text-primary mb-1">
                {tkt.tvBrand} {tkt.tvModel || ''} ({tkt.tvSize})
              </div>
              <div className="text-text-secondary line-clamp-1 mb-2">
                {tkt.issueCategory}
              </div>
              <div className="text-[10px] text-text-muted border-t border-border pt-1.5 flex justify-between items-center">
                <span>Client: <strong>{tkt.customer?.name}</strong></span>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
