import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../store/DataContext';
import { Eye, EyeOff, Pill, Package, Truck, BarChart3, AlertCircle } from 'lucide-react';

const defaultUsers = [
  { id: 'u1', name: 'Dr. Rajesh Sharma', email: 'admin@medicarepro.in', phone: '+91 98765 43210', role: 'admin', password: 'admin123', avatar: 'RS' },
  { id: 'u2', name: 'Priya Singh', email: 'pharma@medicarepro.in', phone: '+91 98765 43211', role: 'pharmacist', password: 'pharma123', avatar: 'PS' },
  { id: 'u3', name: 'Amit Kumar', email: 'cashier@medicarepro.in', phone: '+91 98765 43212', role: 'cashier', password: 'cash123', avatar: 'AK' },
  { id: 'u4', name: 'Ravi Kumar', email: 'deliver@medicarepro.in', phone: '+91 98765 43213', role: 'delivery', password: 'deliver123', avatar: 'RK' },
];

const features = [
  { icon: Pill, title: 'Medicine Inventory', desc: 'Track all medicines with expiry & stock' },
  { icon: Package, title: 'Point of Sale', desc: 'Fast billing with GST calculation' },
  { icon: Truck, title: 'Delivery Tracking', desc: 'Real-time order delivery status' },
  { icon: BarChart3, title: 'Reports', desc: 'Sales & business analytics' },
];

export const Login = () => {
  const navigate = useNavigate();
  const { data, setData } = useData();
  const users = (data.users && data.users.length > 0) ? data.users : defaultUsers;
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (data.currentUser) {
      navigate('/dashboard', { replace: true });
    }
  }, [data.currentUser, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (user) {
      setLoading(true);
      setTimeout(() => {
        setData(prev => ({ ...prev, currentUser: user }));
        navigate('/dashboard', { replace: true });
      }, 300);
    } else {
      setError('Invalid email or password');
    }
  };

  const fillCredentials = (user) => {
    setEmail(user.email);
    setPassword(user.password);
    setError('');
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Visual */}
      <div className="hidden lg:flex lg:w-[55%] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700">
          <img 
            src="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&q=80" 
            alt="Pharmacy"
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-emerald-900/40 to-transparent" />
        </div>
        
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center">
              <Pill className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">MediCare Pro</h1>
              <p className="text-emerald-200 text-sm">Pharmacy Management System</p>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-white leading-tight">
                Manage Your Pharmacy<br/>
                <span className="text-emerald-300">Like Never Before</span>
              </h2>
              <p className="text-emerald-100/80 mt-4 text-lg max-w-md">
                Complete solution for inventory, billing, deliveries, and customer management.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {features.map((f, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-xl rounded-2xl p-5 border border-white/10">
                  <f.icon className="w-8 h-8 text-emerald-300 mb-3" />
                  <p className="font-semibold text-white">{f.title}</p>
                  <p className="text-sm text-emerald-200/70">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-6 text-emerald-200/60 text-sm">
            <span>Trusted by 500+ Pharmacies</span>
            <span className="w-1 h-1 bg-emerald-200/60 rounded-full" />
            <span>ISO 9001 Certified</span>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
            <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <Pill className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">MediCare Pro</h1>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-cyan-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Pill className="w-8 h-8 text-emerald-600" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900">Welcome Back</h2>
              <p className="text-slate-500 mt-1">Sign in to access your pharmacy</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError(''); }}
                  className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  placeholder="admin@medicarepro.in"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={show ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(''); }}
                    className="w-full px-4 py-3.5 pr-12 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {show ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-2xl font-semibold transition-all hover:shadow-lg hover:shadow-emerald-500/25 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:hover:scale-100"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Signing in...
                  </span>
                ) : 'Sign In'}
              </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <p className="text-center text-sm text-slate-500 mb-4">Quick Login - Click on user</p>
              <div className="grid grid-cols-4 gap-2">
                {users.map((u) => (
                  <button
                    key={u.id}
                    onClick={() => fillCredentials(u)}
                    className="p-3 bg-slate-50 hover:bg-emerald-50 hover:border-emerald-200 rounded-2xl text-center transition-all group border border-transparent"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold text-sm mx-auto mb-2 group-hover:scale-110 transition-transform">
                      {u.avatar || u.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <p className="text-xs font-medium text-slate-600 truncate">{u.name.split(' ')[0]}</p>
                    <p className="text-[9px] text-slate-400 uppercase">{u.role}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <p className="text-center text-sm text-slate-400 mt-6">
            © 2024 MediCare Pro. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};