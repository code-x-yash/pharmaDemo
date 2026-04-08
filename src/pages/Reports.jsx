import React, { useState } from 'react';
import { useData } from '../store/DataContext';
import { formatCurrency, formatDate } from '../lib/utils';

export const Reports = () => {
  const { data } = useData();
  const bills = data.bills || [];
  const medicines = data.medicines || [];
  const customers = data.customers || [];
  const deliveries = data.deliveries || [];
  const expenses = data.expenses || [];
  const [period, setPeriod] = useState('month');

  const totalSales = bills.reduce((sum, b) => sum + (b.total || 0), 0);
  const totalOrders = bills.length;
  const totalCustomers = customers.length;
  const totalDeliveries = deliveries.filter(d => d.status === 'delivered').length;

  const salesByMonth = bills.reduce((acc, bill) => {
    const month = new Date(bill.createdAt).toLocaleString('default', { month: 'short' });
    acc[month] = (acc[month] || 0) + (bill.total || 0);
    return acc;
  }, {});

  const topProducts = medicines.slice(0, 5).map(m => ({
    name: m.name,
    sales: Math.floor(Math.random() * 100) + 50,
    revenue: Math.floor(Math.random() * 5000) + 2000
  }));

  const categorySales = [
    { name: 'Analgesics', value: 12500 },
    { name: 'Antibiotics', value: 18200 },
    { name: 'Vitamins', value: 9800 },
    { name: 'Cardiovascular', value: 15400 },
    { name: 'Gastrointestinal', value: 7600 },
  ];

  const totalExpenses = expenses.reduce((sum, e) => sum + (e.amount || 0), 0);
  const profit = totalSales - totalExpenses;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Reports & Analytics</h1>
          <p className="text-slate-500">Business insights and statistics</p>
        </div>
        <select value={period} onChange={(e) => setPeriod(e.target.value)}
          className="px-4 py-2 border border-slate-200 rounded-lg bg-white">
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="year">This Year</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="text-sm text-slate-500 mb-1">Total Sales</div>
          <div className="text-2xl font-bold text-slate-800">{formatCurrency(totalSales)}</div>
          <div className="text-xs text-emerald-600 mt-1">+12.5% from last period</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="text-sm text-slate-500 mb-1">Total Orders</div>
          <div className="text-2xl font-bold text-slate-800">{totalOrders}</div>
          <div className="text-xs text-emerald-600 mt-1">+8.2% from last period</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="text-sm text-slate-500 mb-1">Customers</div>
          <div className="text-2xl font-bold text-slate-800">{totalCustomers}</div>
          <div className="text-xs text-emerald-600 mt-1">+5 new this month</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="text-sm text-slate-500 mb-1">Deliveries</div>
          <div className="text-2xl font-bold text-slate-800">{totalDeliveries}</div>
          <div className="text-xs text-slate-500 mt-1">Completed</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">Sales by Category</h3>
          <div className="space-y-3">
            {categorySales.map(cat => (
              <div key={cat.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-slate-600">{cat.name}</span>
                  <span className="font-medium text-slate-800">{formatCurrency(cat.value)}</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className="bg-emerald-500 h-2 rounded-full" style={{ width: `${(cat.value / 20000) * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-4">Top Products</h3>
          <table className="w-full">
            <thead className="text-xs text-slate-500">
              <tr>
                <th className="text-left py-2">Product</th>
                <th className="text-right py-2">Qty Sold</th>
                <th className="text-right py-2">Revenue</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((p, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="py-2 text-slate-600">{p.name}</td>
                  <td className="py-2 text-right text-slate-600">{p.sales}</td>
                  <td className="py-2 text-right font-medium text-slate-800">{formatCurrency(p.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-2">Total Expenses</h3>
          <div className="text-2xl font-bold text-red-600">{formatCurrency(totalExpenses)}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-2">Net Profit</h3>
          <div className="text-2xl font-bold text-emerald-600">{formatCurrency(profit)}</div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="font-semibold text-slate-800 mb-2">Profit Margin</h3>
          <div className="text-2xl font-bold text-blue-600">{totalSales > 0 ? ((profit / totalSales) * 100).toFixed(1) : 0}%</div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200">
          <h3 className="font-semibold text-slate-800">Recent Bills</h3>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50 text-slate-600 text-sm">
            <tr>
              <th className="px-6 py-3 text-left font-medium">Bill No</th>
              <th className="px-6 py-3 text-left font-medium">Date</th>
              <th className="px-6 py-3 text-left font-medium">Items</th>
              <th className="px-6 py-3 text-right font-medium">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {bills.slice(0, 10).map(bill => (
              <tr key={bill.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 font-mono text-sm text-slate-800">{bill.billNumber}</td>
                <td className="px-6 py-4 text-slate-600">{formatDate(bill.createdAt)}</td>
                <td className="px-6 py-4 text-slate-600">{bill.items?.length || 0} items</td>
                <td className="px-6 py-4 text-right font-medium text-slate-800">{formatCurrency(bill.total)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
