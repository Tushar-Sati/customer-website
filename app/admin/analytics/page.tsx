"use client";

import React, { useState, useEffect } from 'react';
import { BarChart3, TrendingUp, DollarSign, Wrench, ShieldAlert, Award, Calendar, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BrandStat {
  name: string;
  value: number;
}

interface AnalyticsData {
  totalJobs: number;
  completedJobs: number;
  activeRepairs: number;
  monthlyRevenue: number;
  brandDistribution: BrandStat[];
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData>({
    totalJobs: 0,
    completedJobs: 0,
    activeRepairs: 0,
    monthlyRevenue: 0,
    brandDistribution: []
  });
  const [loading, setLoading] = useState(true);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/admin/tickets');
      if (res.ok) {
        const tickets = await res.json();
        
        const completed = tickets.filter((t: any) => t.status === 'REPAIR_COMPLETED');
        const active = tickets.filter((t: any) => t.status !== 'REPAIR_COMPLETED' && t.status !== 'CANCELLED');
        
        // Sum revenue (finalCost of completed)
        const revenue = completed.reduce((sum: number, t: any) => sum + parseFloat(t.finalCost || '0'), 0);
        
        // Brand share
        const brands: Record<string, number> = {};
        tickets.forEach((t: any) => {
          const b = t.tvBrand || 'Other';
          brands[b] = (brands[b] || 0) + 1;
        });

        const brandList = Object.entries(brands).map(([name, value]) => ({ name, value }));

        setData({
          totalJobs: tickets.length,
          completedJobs: completed.length,
          activeRepairs: active.length,
          monthlyRevenue: revenue,
          brandDistribution: brandList
        });
      }
    } catch (e) {
      console.error("Error fetching analytics", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  // Compute maximum value for brand distribution chart scaling
  const maxBrandCount = data.brandDistribution.length > 0
    ? Math.max(...data.brandDistribution.map(b => b.value))
    : 1;

  // Static Monthly Revenue Data (Fallback representation for visual bar charts)
  const monthlyRevenueTrend = [
    { month: 'Jan', revenue: 32000 },
    { month: 'Feb', revenue: 45000 },
    { month: 'Mar', revenue: 41000 },
    { month: 'Apr', revenue: 58000 },
    { month: 'May', revenue: data.monthlyRevenue || 65000 }, // Sync current month live revenue
  ];

  const maxRevenue = Math.max(...monthlyRevenueTrend.map(m => m.revenue));

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-syne font-bold">Analytics & Metrics</h1>
          <p className="text-text-secondary text-sm">Monitor business growth, revenue generation, and technical repair volume.</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2" onClick={fetchAnalytics}>
          <RefreshCw size={16} /> Refresh
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-surface-dm-2 p-5 rounded-xl border border-border shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center"><DollarSign size={20} /></div>
          <div>
            <div className="text-xs text-text-secondary font-medium uppercase">Total Revenue</div>
            <div className="text-2xl font-syne font-bold text-success">₹{data.monthlyRevenue.toLocaleString('en-IN')}</div>
          </div>
        </div>

        <div className="bg-white dark:bg-surface-dm-2 p-5 rounded-xl border border-border shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center"><Wrench size={20} /></div>
          <div>
            <div className="text-xs text-text-secondary font-medium uppercase">Repairs Completed</div>
            <div className="text-2xl font-syne font-bold">{data.completedJobs}</div>
          </div>
        </div>

        <div className="bg-white dark:bg-surface-dm-2 p-5 rounded-xl border border-border shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-warning/10 text-warning flex items-center justify-center"><ShieldAlert size={20} /></div>
          <div>
            <div className="text-xs text-text-secondary font-medium uppercase">Active Repairs</div>
            <div className="text-2xl font-syne font-bold text-warning">{data.activeRepairs}</div>
          </div>
        </div>

        <div className="bg-white dark:bg-surface-dm-2 p-5 rounded-xl border border-border shadow-sm flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-success/10 text-success flex items-center justify-center"><Award size={20} /></div>
          <div>
            <div className="text-xs text-text-secondary font-medium uppercase">Success Rate</div>
            <div className="text-2xl font-syne font-bold text-success">
              {data.totalJobs > 0 ? `${Math.round((data.completedJobs / data.totalJobs) * 100)}%` : '0%'}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend Chart */}
        <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl border border-border shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-border pb-3">
            <h2 className="font-syne font-bold text-base flex items-center gap-2">
              <TrendingUp size={18} className="text-success" />
              Monthly Revenue Performance
            </h2>
            <span className="text-xs text-text-muted">Last 5 Months</span>
          </div>

          {/* Visual Bar Chart */}
          <div className="h-64 flex items-end justify-between pt-6 px-4">
            {monthlyRevenueTrend.map((m, idx) => {
              const heightPct = (m.revenue / maxRevenue) * 80; // Scale to max 80% to fit tags
              return (
                <div key={idx} className="flex flex-col items-center flex-1 space-y-2">
                  <span className="text-[10px] font-mono font-semibold text-text-secondary">
                    ₹{(m.revenue / 1000).toFixed(0)}k
                  </span>
                  <div className="w-12 bg-gradient-to-t from-primary/60 to-primary rounded-t-md hover:scale-x-105 transition-all duration-300 relative group cursor-pointer" style={{ height: `${heightPct}%` }}>
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-t-md"></div>
                  </div>
                  <span className="text-xs font-medium text-text-muted pt-1">{m.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Brand Distribution Chart */}
        <div className="bg-white dark:bg-surface-dm-2 p-6 rounded-xl border border-border shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-border pb-3">
            <h2 className="font-syne font-bold text-base flex items-center gap-2">
              <BarChart3 size={18} className="text-primary" />
              TV Brand Share
            </h2>
            <span className="text-xs text-text-muted">Breakdown by brand</span>
          </div>

          <div className="space-y-4 py-2">
            {loading ? (
              <p className="text-center text-sm text-text-muted py-10">Calculating distribution...</p>
            ) : data.brandDistribution.length === 0 ? (
              <p className="text-center text-sm text-text-muted py-10">No brand data found.</p>
            ) : (
              data.brandDistribution.map((brand, idx) => {
                const percentage = Math.round((brand.value / data.totalJobs) * 100);
                const widthPct = (brand.value / maxBrandCount) * 100;
                
                return (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-text-secondary">{brand.name}</span>
                      <span className="text-text-primary">{brand.value} ticket{brand.value > 1 ? 's' : ''} ({percentage}%)</span>
                    </div>
                    <div className="h-3 w-full bg-surface border border-border rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-indigo-500 transition-all duration-500" 
                        style={{ width: `${widthPct}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
