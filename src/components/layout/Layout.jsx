import React from 'react';
import { Outlet } from 'react-router-dom';
import { useData } from '../../store/DataContext';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';

export const Layout = () => {
  const { data } = useData();
  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />
      <div className={`transition-all duration-300 ${data.sidebarCollapsed ? 'ml-20' : 'ml-64'}`}>
        <Topbar />
        <main><Outlet /></main>
      </div>
    </div>
  );
};