import React, { useState } from 'react';
import { useData } from '../store/DataContext';
import { formatDate, formatCurrency } from '../lib/utils';

export const Deliveries = () => {
  const { data, updateDeliveryStatus } = useData();
  const deliveries = data.deliveries || [];
  const bills = data.bills || [];
  const customers = data.customers || [];
  const currentUser = data.currentUser;
  const [filter, setFilter] = useState('all');

  const filteredDeliveries = deliveries.filter(d => {
    if (filter === 'all') return true;
    return d.status === filter;
  });

  const getCustomerName = (id) => customers.find(c => c.id === id)?.name || 'Unknown';
  const getBillDetails = (billId) => bills.find(b => b.id === billId);

  const statusColors = {
    pending: 'bg-amber-100 text-amber-700',
    assigned: 'bg-blue-100 text-blue-700',
    picked: 'bg-purple-100 text-purple-700',
    inTransit: 'bg-indigo-100 text-indigo-700',
    delivered: 'bg-emerald-100 text-emerald-700',
    failed: 'bg-red-100 text-red-700',
  };

  const canUpdateStatus = currentUser?.role === 'admin' || currentUser?.role === 'pharmacist' || currentUser?.role === 'delivery';

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Deliveries</h1>
          <p className="text-slate-500">Track and manage deliveries</p>
        </div>
      </div>

      <div className="flex gap-2">
        {['all', 'pending', 'assigned', 'picked', 'inTransit', 'delivered', 'failed'].map(status => (
          <button key={status} onClick={() => setFilter(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === status ? 'bg-emerald-500 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}>
            {status === 'all' ? 'All' : status}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-50 text-slate-600 text-sm">
            <tr>
              <th className="px-6 py-3 text-left font-medium">Delivery ID</th>
              <th className="px-6 py-3 text-left font-medium">Customer</th>
              <th className="px-6 py-3 text-left font-medium">Address</th>
              <th className="px-6 py-3 text-left font-medium">Amount</th>
              <th className="px-6 py-3 text-left font-medium">Status</th>
              <th className="px-6 py-3 text-left font-medium">Created</th>
              {canUpdateStatus && <th className="px-6 py-3 text-right font-medium">Actions</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredDeliveries.map(delivery => {
              const bill = getBillDetails(delivery.billId);
              return (
                <tr key={delivery.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-mono text-sm text-slate-800">{delivery.id.slice(0, 8)}</td>
                  <td className="px-6 py-4 text-slate-800">{getCustomerName(delivery.customerId)}</td>
                  <td className="px-6 py-4 text-slate-600">{delivery.address}</td>
                  <td className="px-6 py-4 text-slate-800 font-medium">{formatCurrency(bill?.total || 0)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[delivery.status]}`}>
                      {delivery.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{formatDate(delivery.createdAt)}</td>
                  {canUpdateStatus && (
                    <td className="px-6 py-4 text-right">
                      <select value={delivery.status} onChange={(e) => updateDeliveryStatus(delivery.id, e.target.value)}
                        className="text-sm border border-slate-200 rounded-lg px-2 py-1 bg-white">
                        <option value="pending">Pending</option>
                        <option value="assigned">Assigned</option>
                        <option value="picked">Picked</option>
                        <option value="inTransit">In Transit</option>
                        <option value="delivered">Delivered</option>
                        <option value="failed">Failed</option>
                      </select>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};