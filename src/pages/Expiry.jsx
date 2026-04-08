import React, { useState } from 'react';
import { useData } from '../store/DataContext';
import { formatDate, formatCurrency, getDaysUntil } from '../lib/utils';
import { AlertTriangle, Clock, CheckCircle, Package, XCircle } from 'lucide-react';

export const Expiry = () => {
  const { data } = useData();
  const medicines = data.medicines || [];
  const categories = data.categories || [];
  const [filter, setFilter] = useState('all');

  const getCategoryName = (id) => categories.find(c => c.id === id)?.name || 'Unknown';
  
  const expiringMedicines = medicines.map(m => {
    const daysUntil = getDaysUntil(m.expiryDate);
    return { ...m, daysUntil };
  });

  const filtered = expiringMedicines.filter(m => {
    if (filter === 'expired') return m.daysUntil < 0;
    if (filter === '30days') return m.daysUntil >= 0 && m.daysUntil <= 30;
    if (filter === '90days') return m.daysUntil > 30 && m.daysUntil <= 90;
    return true;
  }).sort((a, b) => a.daysUntil - b.daysUntil);

  const stats = {
    total: medicines.length,
    expired: expiringMedicines.filter(m => m.daysUntil < 0).length,
    expiring30: expiringMedicines.filter(m => m.daysUntil >= 0 && m.daysUntil <= 30).length,
    expiring90: expiringMedicines.filter(m => m.daysUntil > 30 && m.daysUntil <= 90).length,
  };

  const filterButtons = [
    { key: 'all', label: 'All Medicines' },
    { key: 'expired', label: 'Expired', color: 'text-red-600' },
    { key: '30days', label: 'Expiring in 30 days', color: 'text-amber-600' },
    { key: '90days', label: 'Expiring in 90 days', color: 'text-blue-600' }
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Expiry Alerts</h1>
          <p className="text-slate-500">Monitor medicines nearing expiration</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-slate-500">Total Medicines</p><p className="text-2xl font-bold text-slate-900 mt-1">{stats.total}</p></div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center"><Package className="w-6 h-6 text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-slate-500">Expired</p><p className="text-2xl font-bold text-red-600 mt-1">{stats.expired}</p></div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center"><XCircle className="w-6 h-6 text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-slate-500">Expiring in 30 Days</p><p className="text-2xl font-bold text-amber-600 mt-1">{stats.expiring30}</p></div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center"><AlertTriangle className="w-6 h-6 text-white" /></div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between">
            <div><p className="text-sm text-slate-500">Expiring in 90 Days</p><p className="text-2xl font-bold text-blue-600 mt-1">{stats.expiring90}</p></div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center"><Clock className="w-6 h-6 text-white" /></div>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        {filterButtons.map(f => (
          <button key={f.key} onClick={() => setFilter(f.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === f.key ? 'bg-emerald-500 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}>
            {f.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Medicine</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Category</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Batch</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Expiry Date</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Days Left</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Stock</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(medicine => (
              <tr key={medicine.id} className={`hover:bg-slate-50 ${medicine.daysUntil < 0 ? 'bg-red-50' : medicine.daysUntil <= 30 ? 'bg-amber-50' : ''}`}>
                <td className="px-6 py-4">
                  <div><p className="font-medium text-slate-900">{medicine.name}</p><p className="text-xs text-slate-500">{medicine.genericName || medicine.manufacturer}</p></div>
                </td>
                <td className="px-6 py-4"><span className="px-2 py-1 bg-slate-100 rounded text-xs text-slate-600">{getCategoryName(medicine.categoryId)}</span></td>
                <td className="px-6 py-4"><span className="font-mono text-sm text-slate-600">{medicine.batchNumber || '-'}</span></td>
                <td className="px-6 py-4"><span className={`${medicine.daysUntil < 0 ? 'text-red-600 font-medium' : medicine.daysUntil <= 30 ? 'text-amber-600 font-medium' : 'text-slate-600'}`}>{medicine.expiryDate || '-'}</span></td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${medicine.daysUntil < 0 ? 'bg-red-100 text-red-700' : medicine.daysUntil <= 30 ? 'bg-amber-100 text-amber-700' : medicine.daysUntil <= 90 ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {medicine.daysUntil < 0 ? `Expired ${Math.abs(medicine.daysUntil)} days` : medicine.daysUntil === 999 ? 'N/A' : `${medicine.daysUntil} days`}
                  </span>
                </td>
                <td className="px-6 py-4"><span className="text-slate-600">{medicine.quantity}</span></td>
                <td className="px-6 py-4"><span className="font-medium text-slate-900">{formatCurrency(medicine.quantity * (medicine.purchasePrice || 0))}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};