export const cn = (...classes) => classes.filter(Boolean).join(' ');

export const formatCurrency = (amount) => {
  if (amount == null || isNaN(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(amount);
};

export const formatDate = (date) => {
  if (!date) return '-';
  try {
    const d = new Date(date);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  } catch { return '-'; }
};

export const getDaysUntil = (expiryDate) => {
  if (!expiryDate) return 999;
  try {
    const d = new Date(expiryDate);
    if (isNaN(d.getTime())) return 999;
    return Math.ceil((d - new Date()) / (1000 * 60 * 60 * 24));
  } catch { return 999; }
};

export const searchItems = (items, query, keys) => {
  if (!query) return items;
  const q = query.toLowerCase();
  return items.filter(item => keys.some(key => String(item[key] || '').toLowerCase().includes(q)));
};