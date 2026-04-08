import React from 'react';
import { useData } from '../store/DataContext';
import { formatCurrency } from '../lib/utils';
import { DollarSign, TrendingUp, MapPin, AlertTriangle, Pill, Receipt, CheckCircle, Activity, Users, Package, Clock, ArrowUp, ArrowDown } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6'];

export const Dashboard = () => {
  const { data, getStats } = useData();
  const stats = getStats();
  
  const medicines = data.medicines || [];
  const bills = data.bills || [];
  const customers = data.customers || [];

  const salesData = React.useMemo(() => {
    const d = [];
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dStr = date.toISOString().split('T')[0];
      const dayBills = bills.filter(b => b.createdAt && b.createdAt.startsWith(dStr) && b.billStatus === 'completed');
      d.push({ 
        day: date.toLocaleDateString('en-IN', { weekday: 'short' }), 
        sales: dayBills.reduce((s, b) => s + (b.total || 0), 0),
        orders: dayBills.length 
      });
    }
    return d;
  }, [bills]);

  const totalRevenue = bills.filter(b => b.billStatus === 'completed').reduce((s, b) => s + (b.total || 0), 0);

  const categoryData = React.useMemo(() => {
    const cats = {};
    medicines.forEach(m => {
      const cat = (data.categories || []).find(c => c.id === m.categoryId)?.name || 'Other';
      cats[cat] = (cats[cat] || 0) + m.quantity;
    });
    return Object.entries(cats).map(([name, value]) => ({ name, value })).slice(0, 5);
  }, [medicines, data.categories]);

  const statCards = [
    { title: "Today's Sales", value: formatCurrency(stats.todaySales), subtitle: `${stats.todayOrders} orders today`, icon: DollarSign, color: 'from-emerald-500 to-emerald-600', trend: '+12%', up: true },
    { title: 'Total Revenue', value: formatCurrency(totalRevenue), subtitle: 'All time earnings', icon: TrendingUp, color: 'from-blue-500 to-blue-600', trend: '+8%', up: true },
    { title: 'Total Medicines', value: stats.totalMedicines, subtitle: 'In inventory', icon: Package, color: 'from-purple-500 to-purple-600', trend: '+3', up: true },
    { title: 'Customers', value: stats.totalCustomers, subtitle: 'Registered', icon: Users, color: 'from-amber-500 to-orange-500', trend: '+5', up: true },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500">Welcome back! Here is your pharmacy overview.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium flex items-center gap-2">
            <Clock className="w-4 h-4" />
            {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'short' })}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {statCards.map((stat, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-500">{stat.title}</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                <p className="text-xs text-slate-400 mt-1">{stat.subtitle}</p>
              </div>
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-3 pt-3 border-t border-slate-100">
              <span className={`text-xs font-medium flex items-center gap-0.5 ${stat.up ? 'text-emerald-600' : 'text-red-600'}`}>
                {stat.up ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                {stat.trend}
              </span>
              <span className="text-xs text-slate-400">vs last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-slate-900">Sales Overview</h3>
              <p className="text-sm text-slate-500">Last 7 days performance</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="flex items-center gap-2">
                <span className="w-3 h-3 bg-emerald-500 rounded-full" />
                Sales
              </span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip formatter={(v) => [formatCurrency(v), 'Sales']} contentStyle={{ backgroundColor: '#fff', border: '1px solid #f1f5f9', borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }} />
                <Area type="monotone" dataKey="sales" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <div className="mb-6">
            <h3 className="font-bold text-slate-900">Inventory by Category</h3>
            <p className="text-sm text-slate-500">Stock distribution</p>
          </div>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={4} dataKey="value">
                  {categoryData.map((entry, index) => (<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {categoryData.map((cat, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  {cat.name}
                </span>
                <span className="font-medium text-slate-700">{cat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900">Alerts</h3>
            <span className="px-2 py-1 bg-red-100 text-red-600 text-xs font-medium rounded-full">{(stats.lowStock.length + stats.expiringSoon.length) || 0}</span>
          </div>
          <div className="space-y-3">
            {stats.lowStock.slice(0, 2).map((m, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-amber-50 rounded-xl">
                <div className="w-8 h-8 bg-amber-100 rounded-lg flex items-center justify-center"><AlertTriangle className="w-4 h-4 text-amber-600" /></div>
                <div className="flex-1"><p className="font-medium text-amber-900 text-sm">{m.name}</p><p className="text-xs text-amber-700">Only {m.quantity} left</p></div>
              </div>
            ))}
            {stats.expiringSoon.slice(0, 1).map((m, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-red-50 rounded-xl">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center"><Clock className="w-4 h-4 text-red-600" /></div>
                <div className="flex-1"><p className="font-medium text-red-900 text-sm">{m.name}</p><p className="text-xs text-red-700">Expires: {m.expiryDate}</p></div>
              </div>
            ))}
            {stats.lowStock.length === 0 && stats.expiringSoon.length === 0 && (
              <div className="flex items-center gap-3 p-4 bg-emerald-50 rounded-xl">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center"><CheckCircle className="w-4 h-4 text-emerald-600" /></div>
                <div><p className="font-medium text-emerald-900 text-sm">All Good!</p><p className="text-xs text-emerald-700">No alerts at this time</p></div>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-900">Recent Transactions</h3>
            <button className="text-emerald-600 text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left py-3 text-xs font-semibold text-slate-500 uppercase">Bill No</th>
                  <th className="text-left py-3 text-xs font-semibold text-slate-500 uppercase">Customer</th>
                  <th className="text-left py-3 text-xs font-semibold text-slate-500 uppercase">Items</th>
                  <th className="text-right py-3 text-xs font-semibold text-slate-500 uppercase">Amount</th>
                  <th className="text-right py-3 text-xs font-semibold text-slate-500 uppercase">Status</th>
                </tr>
              </thead>
              <tbody>
                {bills.slice(0, 5).map((bill) => (
                  <tr key={bill.id} className="border-b border-slate-50 hover:bg-slate-50">
                    <td className="py-3"><span className="font-mono text-sm text-slate-700">{bill.billNumber || 'N/A'}</span></td>
                    <td className="py-3"><p className="text-sm font-medium text-slate-900">{bill.customerName || 'Walk-in'}</p></td>
                    <td className="py-3"><span className="text-sm text-slate-600">{bill.items?.length || 0} items</span></td>
                    <td className="py-3 text-right"><span className="font-semibold text-slate-900">{formatCurrency(bill.total || 0)}</span></td>
                    <td className="py-3 text-right"><span className={`px-2 py-1 rounded-full text-xs font-medium ${bill.billStatus === 'completed' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>{bill.billStatus || 'pending'}</span></td>
                  </tr>
                ))}
                {bills.length === 0 && (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-slate-400"><Receipt className="w-10 h-10 mx-auto mb-2 opacity-50" /><p>No transactions yet</p></td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};