import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useData } from '../../store/DataContext';
import { Search, Bell, Settings, WifiOff, AlertTriangle, Pill } from 'lucide-react';

const titles = { 
  '/dashboard': 'Dashboard', 
  '/billing': 'New Sale', 
  '/inventory': 'Inventory', 
  '/customers': 'Customers', 
  '/suppliers': 'Suppliers', 
  '/deliveries': 'Deliveries', 
  '/expiry': 'Expiry Alerts', 
  '/reports': 'Reports', 
  '/staff': 'Staff Management', 
  '/settings': 'Settings' 
};

export const Topbar = () => {
  const location = useLocation();
  const { data, getStats } = useData();
  const stats = getStats();
  const [isOnline] = React.useState(true);

  return (
    <header className="h-16 bg-white/90 backdrop-blur-xl border-b border-slate-200/60 flex items-center justify-between px-6 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold text-slate-900">{titles[location.pathname] || 'MediCare Pro'}</h1>
        {!isOnline && (
          <span className="flex items-center gap-1 px-2 py-1 bg-red-50 text-red-600 text-xs font-medium rounded-lg">
            <WifiOff className="h-3 w-3" />Offline
          </span>
        )}
      </div>

      <div className="hidden md:flex flex-1 max-w-md mx-8">
        <div className="relative w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search medicines, customers..." 
            className="w-full pl-11 pr-16 py-2.5 bg-slate-50/80 border border-slate-200/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 hidden sm:flex gap-1">
            <kbd className="px-1.5 py-0.5 bg-white text-slate-400 text-[10px] rounded border border-slate-200">⌘K</kbd>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        {(stats.lowStock.length > 0 || stats.expiringSoon.length > 0) && (
          <Link to="/expiry" className="relative p-2.5 rounded-xl hover:bg-slate-100 transition-colors">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
          </Link>
        )}
        <Link to="/settings" className="p-2.5 rounded-xl hover:bg-slate-100 transition-colors">
          <Settings className="h-5 w-5 text-slate-600" />
        </Link>
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
          {data.currentUser?.name?.split(' ').map(n => n[0]).join('') || 'U'}
        </div>
      </div>
    </header>
  );
};