import React, { useState, useMemo } from 'react';
import { useData } from '../store/DataContext';
import { formatCurrency, getDaysUntil } from '../lib/utils';
import { Search, Plus, Edit, Trash2, AlertTriangle, Package, Clock, XCircle } from 'lucide-react';

export const Inventory = () => {
  const { data, addMedicine, updateMedicine, deleteMedicine } = useData();
  const medicines = data.medicines || [];
  const categories = data.categories || [];
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [showAdd, setShowAdd] = useState(false);
  const [edit, setEdit] = useState(null);
  const [form, setForm] = useState({ name: '', manufacturer: '', batchNumber: '', expiryDate: '', mrp: 0, sellingPrice: 0, quantity: 0, reorderLevel: 10, packSize: '', categoryId: '', rack: '', gstRate: 12, purchasePrice: 0 });

  const filtered = useMemo(() => {
    let items = medicines;
    if (search) {
      const q = search.toLowerCase();
      items = items.filter(m => m.name.toLowerCase().includes(q) || m.manufacturer?.toLowerCase().includes(q) || m.batchNumber?.toLowerCase().includes(q));
    }
    if (catFilter !== 'all') items = items.filter(m => m.categoryId === catFilter);
    return items;
  }, [medicines, search, catFilter]);

  const stats = useMemo(() => ({
    total: medicines.length,
    low: medicines.filter(m => m.quantity <= m.reorderLevel).length,
    out: medicines.filter(m => m.quantity === 0).length,
    expiring: medicines.filter(m => { const d = getDaysUntil(m.expiryDate); return d > 0 && d <= 90; }).length
  }), [medicines]);

  const save = (e) => {
    e.preventDefault();
    if (edit) { updateMedicine(edit.id, form); } else { addMedicine(form); }
    setShowAdd(false); setEdit(null);
    setForm({ name: '', manufacturer: '', batchNumber: '', expiryDate: '', mrp: 0, sellingPrice: 0, quantity: 0, reorderLevel: 10, packSize: '', categoryId: '', rack: '', gstRate: 12, purchasePrice: 0 });
  };

  const statCards = [
    { label: 'Total Medicines', value: stats.total, icon: Package, color: 'from-blue-500 to-blue-600' },
    { label: 'Low Stock', value: stats.low, icon: AlertTriangle, color: 'from-amber-500 to-orange-500' },
    { label: 'Out of Stock', value: stats.out, icon: XCircle, color: 'from-red-500 to-red-600' },
    { label: 'Expiring Soon', value: stats.expiring, icon: Clock, color: 'from-purple-500 to-purple-600' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Inventory</h1>
          <p className="text-slate-500">Manage your medicine stock</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((s, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">{s.label}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{s.value}</p>
              </div>
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center`}>
                <s.icon className="w-6 h-6 text-white" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm">
        <div className="p-4 border-b border-slate-100 flex flex-wrap gap-3 items-center justify-between">
          <div className="flex gap-3 flex-1">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search medicines..." className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
            </div>
            <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)} className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none">
              <option value="all">All Categories</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <button onClick={() => { setEdit(null); setForm({ name: '', manufacturer: '', batchNumber: '', expiryDate: '', mrp: 0, sellingPrice: 0, quantity: 0, reorderLevel: 10, packSize: '', categoryId: '', rack: '', gstRate: 12, purchasePrice: 0 }); setShowAdd(true); }} className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all">
            <Plus className="w-4 h-4" />Add Medicine
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Medicine</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Batch</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Expiry</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Stock</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">MRP</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-500 uppercase">Sale Price</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-slate-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map(m => {
                const days = getDaysUntil(m.expiryDate);
                return (
                  <tr key={m.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <div><p className="font-medium text-slate-900">{m.name}</p><p className="text-xs text-slate-500">{m.manufacturer}</p></div>
                    </td>
                    <td className="px-6 py-4"><span className="font-mono text-sm text-slate-600">{m.batchNumber}</span></td>
                    <td className="px-6 py-4"><span className={`${days <= 30 ? 'text-red-600 font-medium' : 'text-slate-600'}`}>{m.expiryDate}</span></td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${m.quantity === 0 ? 'bg-red-100 text-red-700' : m.quantity <= m.reorderLevel ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        {m.quantity} units
                      </span>
                    </td>
                    <td className="px-6 py-4"><span className="font-medium text-slate-700">{formatCurrency(m.mrp)}</span></td>
                    <td className="px-6 py-4"><span className="font-bold text-emerald-600">{formatCurrency(m.sellingPrice)}</span></td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => { setEdit(m); setForm(m); setShowAdd(true); }} className="p-2 hover:bg-slate-100 rounded-lg transition-colors"><Edit className="w-4 h-4 text-slate-600" /></button>
                        <button onClick={() => deleteMedicine(m.id)} className="p-2 hover:bg-red-50 rounded-lg transition-colors"><Trash2 className="w-4 h-4 text-red-500" /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showAdd && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowAdd(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-900">{edit ? 'Edit Medicine' : 'Add New Medicine'}</h3>
              <button onClick={() => setShowAdd(false)} className="p-2 hover:bg-slate-100 rounded-lg"><XCircle className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={save} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-1">Medicine Name *</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Enter medicine name" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Manufacturer</label>
                  <input value={form.manufacturer} onChange={e => setForm({...form, manufacturer: e.target.value})} placeholder="Manufacturer name" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Batch Number *</label>
                  <input value={form.batchNumber} onChange={e => setForm({...form, batchNumber: e.target.value})} placeholder="Batch number" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Expiry Date *</label>
                  <input type="month" value={form.expiryDate} onChange={e => setForm({...form, expiryDate: e.target.value})} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                  <select value={form.categoryId} onChange={e => setForm({...form, categoryId: e.target.value})} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20">
                    <option value="">Select Category</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Quantity</label>
                  <input type="number" value={form.quantity} onChange={e => setForm({...form, quantity: parseInt(e.target.value) || 0})} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Reorder Level</label>
                  <input type="number" value={form.reorderLevel} onChange={e => setForm({...form, reorderLevel: parseInt(e.target.value) || 0})} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">MRP</label>
                  <input type="number" value={form.mrp} onChange={e => setForm({...form, mrp: parseFloat(e.target.value) || 0})} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Selling Price</label>
                  <input type="number" value={form.sellingPrice} onChange={e => setForm({...form, sellingPrice: parseFloat(e.target.value) || 0})} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Purchase Price</label>
                  <input type="number" value={form.purchasePrice} onChange={e => setForm({...form, purchasePrice: parseFloat(e.target.value) || 0})} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Rack Location</label>
                  <input value={form.rack} onChange={e => setForm({...form, rack: e.target.value})} placeholder="e.g., A-01" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20" />
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="button" onClick={() => setShowAdd(false)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-slate-700 font-medium hover:bg-slate-50 transition-colors">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-xl font-medium hover:shadow-lg transition-all">{edit ? 'Update' : 'Add'} Medicine</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};