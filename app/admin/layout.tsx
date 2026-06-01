import Link from 'next/link';
import { Home, ClipboardList, Ticket, Users, Calendar, FileText, BarChart3, Settings, LogOut } from 'lucide-react';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const handleLogout = async () => {
    "use server";
    cookies().delete('admin_token');
    redirect('/admin/login');
  }

  return (
    <div className="admin-shell flex h-screen bg-surface dark:bg-surface-dm overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-surface-dm-2 border-r border-border flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-border">
          <span className="font-syne font-bold text-xl text-primary flex items-center gap-2">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            Dinesh Electronics
          </span>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <NavItem href="/admin/dashboard" icon={<Home size={18} />} label="Dashboard" />
          <NavItem href="/admin/requests" icon={<ClipboardList size={18} />} label="Service Requests" />
          <NavItem href="/admin/tickets" icon={<Ticket size={18} />} label="Tickets" />
          <NavItem href="/admin/customers" icon={<Users size={18} />} label="Customers" />
          <NavItem href="/admin/appointments" icon={<Calendar size={18} />} label="Appointments" />
          <NavItem href="/admin/jobcards" icon={<FileText size={18} />} label="Job Cards" />
          <NavItem href="/admin/analytics" icon={<BarChart3 size={18} />} label="Analytics" />
          <NavItem href="/admin/settings" icon={<Settings size={18} />} label="Settings" />
        </nav>
        
        <div className="p-4 border-t border-border">
          <form action={handleLogout}>
            <button className="flex w-full items-center gap-3 px-3 py-2 text-sm text-text-secondary hover:text-danger hover:bg-danger/10 rounded-md transition-colors">
              <LogOut size={18} />
              Logout
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white dark:bg-surface-dm-2 border-b border-border flex items-center justify-between px-6">
          <h2 className="font-syne font-semibold text-lg hidden sm:block">Command Center</h2>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
              AD
            </div>
          </div>
        </header>
        
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
}

function NavItem({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-3 px-3 py-2 text-sm text-text-secondary hover:text-primary hover:bg-primary/5 rounded-md transition-colors">
      {icon}
      {label}
    </Link>
  );
}
