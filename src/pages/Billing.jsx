import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useData } from '../store/DataContext';
import { formatCurrency, searchItems } from '../lib/utils';
import { Search, Plus, Minus, Trash2, Receipt, User, Check, QrCode, CreditCard, Banknote } from 'lucide-react';

export const Billing = () => {
  const { data, addBill, addDelivery } = useData();
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState([]);
  const [customer, setCustomer] = useState(null);
  const [showCust, setShowCust] = useState(false);
  const [custSearch, setCustSearch] = useState('');
  const [showPay, setShowPay] = useState(false);
  const [method, setMethod] = useState('cash');
  const [paid, setPaid] = useState(0);
  const searchRef = useRef(null);

  useEffect(() => searchRef.current?.focus(), []);

  const results = useMemo(() => search.length >= 2 ? searchItems(data.medicines.filter(m => m.quantity > 0), search, ['name', 'batchNumber', 'manufacturer']).slice(0, 8) : [], [search, data.medicines]);

  const add = (m) => {
    const existing = cart.find(c => c.id === m.id);
    if (existing) setCart(cart.map(c => c.id === m.id ? { ...c, qty: c.qty + 1 } : c));
    else setCart([...cart, { ...m, qty: 1, discount: 0 }]);
    setSearch('');
  };

  const updateQty = (id, delta) => setCart(cart.map(c => c.id === id ? { ...c, qty: Math.max(1, c.qty + delta) } : c));
  const updateDisc = (id, v) => setCart(cart.map(c => c.id === id ? { ...c, discount: Math.min(100, Math.max(0, v)) } : c));
  const remove = (id) => setCart(cart.filter(c => c.id !== id));

  const subtotal = cart.reduce((s, c) => s + c.sellingPrice * c.qty, 0);
  const disc = cart.reduce((s, c) => s + (c.sellingPrice * c.qty * c.discount / 100), 0);
  const gst = (subtotal - disc) * 0.12;
  const total = Math.round(subtotal - disc + gst);

  const complete = () => {
    const bill = {
      customerId: customer?.id, customerName: customer?.name || 'Walk-in', customerPhone: customer?.phone || '',
      items: cart.map(c => ({ medicineId: c.id, medicineName: c.name, batchNumber: c.batchNumber, packSize: c.packSize, quantity: c.qty, rate: c.sellingPrice, discountPercent: c.discount, taxableAmount: c.sellingPrice * c.qty * (1 - c.discount / 100), gstAmount: c.sellingPrice * c.qty * (1 - c.discount / 100) * 0.12, total: c.sellingPrice * c.qty * (1 - c.discount / 100) * 1.12 })),
      subtotal, discountAmount: disc, gstAmount: gst, roundOff: Math.round(total) - (subtotal - disc + gst), total,
      paymentMethod: method, amountPaid: paid, changeAmount: paid - total, billStatus: 'completed'
    };
    addBill(bill);
    
    if (customer && paid > 0) {
      addDelivery({ billId: bill.id, customerName: customer.name, customerPhone: customer.phone, customerAddress: customer.address || '', items: cart.map(c => `${c.name} (${c.qty})`).join(', '), totalAmount: total });
    }
    
    setCart([]); setCustomer(null); setShowPay(false); setMethod('cash'); setPaid(0);
    searchRef.current?.focus();
  };

  return (
    <div className="h-[calc(100vh-5rem)] flex gap-4 p-4">
      <div className="flex-1 flex flex-col gap-4">
        <div className="soft-card p-3">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input ref={searchRef} value={search} onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && results[0] && add(results[0])}
                placeholder="Search medicines..." className="input-field pl-10" />
              {results.length > 0 && search && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl shadow-lg border z-50 max-h-64 overflow-y-auto">
                  {results.map(m => (
                    <button key={m.id} onClick={() => add(m)} className="w-full flex justify-between p-3 hover:bg-slate-50 text-left">
                      <div><p className="font-medium text-slate-900">{m.name}</p><p className="text-xs text-slate-500">{m.manufacturer} • {m.packSize}</p></div>
                      <div className="text-right"><p className="font-bold text-slate-900">{formatCurrency(m.sellingPrice)}</p><p className="text-xs text-slate-500">Stock: {m.quantity}</p></div>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button onClick={() => setShowCust(true)} className="btn-secondary px-4"><User className="h-4 w-4 mr-2" />{customer?.name || 'Customer'}</button>
          </div>
        </div>

        <div className="soft-card flex-1 overflow-auto">
          <div className="p-4 border-b flex justify-between items-center">
            <h3 className="font-bold text-slate-900">Cart ({cart.length})</h3>
            {cart.length > 0 && <button onClick={() => setCart([])} className="text-sm text-red-500 hover:underline">Clear</button>}
          </div>
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-slate-400"><Receipt className="h-16 w-16 mb-4 opacity-30" /><p>Cart is empty</p></div>
          ) : (
            <table className="w-full">
              <thead className="bg-slate-50 sticky top-0"><tr className="text-xs text-slate-500">
                <th className="p-3 text-left">Medicine</th><th className="p-3 text-center w-24">Batch</th><th className="p-3 text-right w-20">Rate</th>
                <th className="p-3 text-center w-28">Qty</th><th className="p-3 text-center w-20">Disc%</th><th className="p-3 text-right w-24">Total</th><th className="p-3 w-10"></th>
              </tr></thead>
              <tbody>{cart.map((c, i) => (
                <tr key={c.id} className="border-t">
                  <td className="p-3"><p className="font-medium">{c.name}</p><p className="text-xs text-slate-500">{c.packSize}</p></td>
                  <td className="p-3 text-center text-sm text-slate-600">{c.batchNumber}</td>
                  <td className="p-3 text-right font-medium">{formatCurrency(c.sellingPrice)}</td>
                  <td className="p-3"><div className="flex items-center justify-center gap-1">
                    <button onClick={() => updateQty(c.id, -1)} className="w-7 h-7 border rounded hover:bg-slate-100">-</button>
                    <input type="number" value={c.qty} onChange={(e) => setCart(cart.map(x => x.id === c.id ? { ...x, qty: parseInt(e.target.value) || 1 } : x))} className="w-12 h-7 text-center border rounded" />
                    <button onClick={() => updateQty(c.id, 1)} className="w-7 h-7 border rounded hover:bg-slate-100">+</button>
                  </div></td>
                  <td className="p-3"><input type="number" value={c.discount} onChange={(e) => updateDisc(c.id, parseInt(e.target.value))} className="w-14 h-7 text-center border rounded" /></td>
                  <td className="p-3 text-right font-bold">{formatCurrency(c.sellingPrice * c.qty * (1 - c.discount / 100))}</td>
                  <td className="p-3"><button onClick={() => remove(c.id)} className="p-1 text-red-500 hover:bg-red-50 rounded"><Trash2 className="h-4 w-4" /></button></td>
                </tr>
              ))}</tbody>
            </table>
          )}
        </div>
      </div>

      <div className="w-80 flex flex-col gap-4">
        {customer && <div className="soft-card p-4">
          <div className="flex justify-between items-center"><div><p className="font-medium">{customer.name}</p><p className="text-sm text-slate-500">{customer.phone}</p></div><button onClick={() => setCustomer(null)} className="text-slate-400 hover:text-slate-600">✕</button></div>
        </div>}

        <div className="soft-card p-4 space-y-3">
          <div className="flex justify-between text-slate-600"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
          <div className="flex justify-between text-red-500"><span>Discount</span><span>-{formatCurrency(disc)}</span></div>
          <div className="flex justify-between text-slate-600"><span>GST (12%)</span><span>{formatCurrency(gst)}</span></div>
          <div className="flex justify-between font-bold text-lg pt-3 border-t"><span>Total</span><span>{formatCurrency(total)}</span></div>
        </div>

        <button onClick={() => { setPaid(total); setShowPay(true); }} disabled={cart.length === 0} className="btn-primary w-full h-12 text-base">
          Generate Bill • {formatCurrency(total)}
        </button>
      </div>

      {showCust && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" onClick={() => setShowCust(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md animate-slide-up" onClick={e => e.stopPropagation()}>
            <h3 className="font-bold text-lg mb-4">Select Customer</h3>
            <input value={custSearch} onChange={(e) => setCustSearch(e.target.value)} placeholder="Search..." className="input-field mb-4" />
            <div className="space-y-2 max-h-64 overflow-y-auto">
              <button onClick={() => { setCustomer(null); setShowCust(false); }} className="w-full p-3 text-left hover:bg-slate-50 rounded-xl">Walk-in Customer</button>
              {data.customers.filter(c => c.name.toLowerCase().includes(custSearch.toLowerCase()) || c.phone?.includes(custSearch)).map(c => (
                <button key={c.id} onClick={() => { setCustomer(c); setShowCust(false); }} className="w-full p-3 text-left hover:bg-slate-50 rounded-xl flex justify-between">
                  <div><p className="font-medium">{c.name}</p><p className="text-sm text-slate-500">{c.phone}</p></div>
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">{c.loyaltyPoints} pts</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {showPay && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center" onClick={() => setShowPay(false)}>
          <div className="bg-white rounded-2xl p-6 w-full max-w-md animate-slide-up" onClick={e => e.stopPropagation()}>
            <h3 className="font-bold text-lg mb-4">Complete Payment</h3>
            <div className="text-center p-6 bg-slate-50 rounded-xl mb-4"><p className="text-sm text-slate-500">Amount to Pay</p><p className="text-4xl font-bold">{formatCurrency(total)}</p></div>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[{ m: 'cash', i: Banknote }, { m: 'upi', i: QrCode }, { m: 'card', i: CreditCard }].map(payment => (
                <button key={payment.m} onClick={() => setMethod(payment.m)} className={`p-4 rounded-xl border-2 ${method === payment.m ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200'}`}>
                  <span className="capitalize font-medium">{payment.m}</span>
                </button>
              ))}
            </div>
            <input type="number" value={paid} onChange={(e) => setPaid(parseInt(e.target.value) || 0)} className="input-field mb-4 text-center text-xl" placeholder="Amount Received" />
            {paid >= total && <div className="p-3 bg-emerald-50 rounded-xl flex justify-between mb-4"><span className="text-emerald-700">Change</span><span className="font-bold text-emerald-700">{formatCurrency(paid - total)}</span></div>}
            <div className="flex gap-2">
              <button onClick={() => setShowPay(false)} className="btn-secondary flex-1">Cancel</button>
              <button onClick={complete} disabled={paid < total} className="btn-primary flex-1 flex items-center justify-center gap-2"><Check className="h-4 w-4" />Complete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};