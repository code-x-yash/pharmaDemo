import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useData } from '../../store/DataContext';
import { cn } from '../../lib/utils';
import { LayoutDashboard, Receipt, Package, Users, Truck, CalendarClock, BarChart3, Shield, MapPin, LogOut, ChevronLeft, ChevronRight, Pill } from 'lucide-react';

const menuItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'pharmacist', 'cashier', 'delivery'] },
  { path: '/billing', label: 'New Sale', icon: Receipt, roles: ['admin', 'pharmacist', 'cashier'] },
  { path: '/inventory', label: 'Inventory', icon: Package, roles: ['admin', 'pharmacist'] },
  { path: '/customers', label: 'Customers', icon: Users, roles: ['admin', 'pharmacist'] },
  { path: '/suppliers', label: 'Suppliers', icon: Truck, roles: ['admin'] },
  { path: '/deliveries', label: 'Deliveries', icon: MapPin, roles: ['admin', 'delivery'] },
  { path: '/expiry', label: 'Expiry Alerts', icon: CalendarClock, roles: ['admin', 'pharmacist'] },
  { path: '/reports', label: 'Reports', icon: BarChart3, roles: ['admin', 'pharmacist'] },
  { path: '/staff', label: 'Staff', icon: Shield, roles: ['admin'] },
];

export const Sidebar = () => {
  const location = useLocation();
  const { data, logout, setData } = useData();
  const filteredItems = menuItems.filter(item => data.currentUser && item.roles.includes(data.currentUser.role));

  return (
    <aside className={cn('fixed left-0 top-0 h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 flex flex-col transition-all duration-300 z-50', data.sidebarCollapsed ? 'w-20' : 'w-64')}>
      <div className="h-20 flex items-center justify-center border-b border-slate-700/50">
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <Pill className="w-6 h-6 text-white" />
          </div>
          {!data.sidebarCollapsed && (
            <div>
              <h1 className="font-bold text-lg text-white">MediCare</h1>
              <p className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">Pro</p>
            </div>
          )}
        </Link>
      </div>

      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <div className="space-y-1">
          {filteredItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Link key={item.path} to={item.path} 
                className={cn('flex items-center gap-3 px-4 py-3 rounded-xl transition-all group', 
                isActive ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-400 hover:bg-slate-700/50 hover:text-white')}>
                <Icon className="h-5 w-5 flex-shrink-0" />
                {!data.sidebarCollapsed && <span className="font-medium">{item.label}</span>}
              </Link>
            );
          })}
        </div>

        {!data.sidebarCollapsed && (
          <div className="mt-6">
            <Link to="/billing" className="mx-3 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl font-semibold shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:scale-[1.02] transition-all">
              <Receipt className="h-5 w-5" />
              <span>New Sale</span>
            </Link>
          </div>
        )}
      </nav>

      <div className="p-3 border-t border-slate-700/50">
        <button onClick={() => logout()} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-red-500/20 hover:text-red-400 transition-colors">
          <LogOut className="h-5 w-5" />
          {!data.sidebarCollapsed && <span>Logout</span>}
        </button>
        <button onClick={() => setData(p => ({ ...p, sidebarCollapsed: !p.sidebarCollapsed }))} className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-500 hover:bg-slate-700/50 mt-1 transition-colors">
          {data.sidebarCollapsed ? <ChevronRight className="h-5 w-5 mx-auto" /> : <span className="flex items-center gap-3"><ChevronLeft className="h-5 w-5" /><span className="text-sm">Collapse</span></span>}
        </button>
      </div>

      {data.currentUser && (
        <div className="p-4 border-t border-slate-700/50 bg-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-white font-bold text-sm">
              {data.currentUser.name.split(' ').map(n => n[0]).join('')}
            </div>
            {!data.sidebarCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-white truncate text-sm">{data.currentUser.name}</p>
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-700 text-slate-300">{data.currentUser.role}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
};