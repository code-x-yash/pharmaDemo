import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

const STORAGE_KEY = 'medicare_pro_data';

const generateId = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

const generateBillNo = () => {
  const now = new Date();
  return `MCP${now.getFullYear()}${String(now.getMonth()+1).padStart(2,'0')}${String(now.getDate()).padStart(2,'0')}${String(Math.floor(Math.random()*10000)).padStart(4,'0')}`;
};

const initialData = {
  currentUser: null,
  shop: {
    id: 'shop_001', name: 'MediCare Pro Pharmacy', ownerName: 'Dr. Rajesh Sharma',
    phone: '+91 98765 43210', email: 'contact@medicarepro.in',
    address: 'Shop 15, Prime Market, Karol Bagh', city: 'New Delhi', state: 'Delhi',
    pincode: '110005', gstin: '07AAGCM1234C1Z5', dlNumber: 'DL-123456789',
  },
  users: [
    { id: 'u1', name: 'Dr. Rajesh Sharma', email: 'admin@medicarepro.in', phone: '+91 98765 43210', role: 'admin', password: 'admin123', avatar: null },
    { id: 'u2', name: 'Priya Singh', email: 'pharma@medicarepro.in', phone: '+91 98765 43211', role: 'pharmacist', password: 'pharma123', avatar: null },
    { id: 'u3', name: 'Amit Kumar', email: 'cashier@medicarepro.in', phone: '+91 98765 43212', role: 'cashier', password: 'cash123', avatar: null },
    { id: 'u4', name: 'Delivery Boy 1', email: 'deliver@medicarepro.in', phone: '+91 98765 43213', role: 'delivery', password: 'deliver123', avatar: null },
  ],
  categories: [
    { id: 'c1', name: 'Analgesics', color: '#ef4444', count: 45 },
    { id: 'c2', name: 'Antibiotics', color: '#22c55e', count: 62 },
    { id: 'c3', name: 'Antipyretics', color: '#f59e0b', count: 28 },
    { id: 'c4', name: 'Antihistamines', color: '#8b5cf6', count: 35 },
    { id: 'c5', name: 'Vitamins', color: '#06b6d4', count: 52 },
    { id: 'c6', name: 'Cardiovascular', color: '#ec4899', count: 41 },
    { id: 'c7', name: 'Gastrointestinal', color: '#84cc16', count: 38 },
    { id: 'c8', name: 'Respiratory', color: '#14b8a6', count: 33 },
  ],
  medicines: [
    { id: 'm1', name: 'Paracetamol 500mg', genericName: 'Acetaminophen', manufacturer: 'Cipla', batchNumber: 'PCM2024A', expiryDate: '2026-06', purchasePrice: 12, mrp: 30, sellingPrice: 28, quantity: 500, reorderLevel: 50, rack: 'A-01', hsnCode: '3004', gstRate: 12, packSize: '10 Tablets', categoryId: 'c3', requiresPrescription: false },
    { id: 'm2', name: 'Azithromycin 500mg', genericName: 'Azithromycin', manufacturer: 'Sun Pharma', batchNumber: 'AZT2024B', expiryDate: '2025-08', purchasePrice: 85, mrp: 180, sellingPrice: 165, quantity: 120, reorderLevel: 20, rack: 'B-12', hsnCode: '3004', gstRate: 12, packSize: '3 Tablets', categoryId: 'c2', requiresPrescription: true },
    { id: 'm3', name: 'Amoxicillin 500mg', genericName: 'Amoxicillin', manufacturer: 'Lupin', batchNumber: 'AMX2024C', expiryDate: '2025-12', purchasePrice: 75, mrp: 145, sellingPrice: 135, quantity: 200, reorderLevel: 30, rack: 'B-15', hsnCode: '3004', gstRate: 12, packSize: '10 Capsules', categoryId: 'c2', requiresPrescription: true },
    { id: 'm4', name: 'Cetirizine 10mg', genericName: 'Cetirizine HCl', manufacturer: 'Mankind', batchNumber: 'CTZ2024D', expiryDate: '2026-03', purchasePrice: 8, mrp: 25, sellingPrice: 22, quantity: 450, reorderLevel: 50, rack: 'C-08', hsnCode: '3004', gstRate: 12, packSize: '10 Tablets', categoryId: 'c4', requiresPrescription: false },
    { id: 'm5', name: 'Metformin 500mg', genericName: 'Metformin HCl', manufacturer: 'USV', batchNumber: 'MTF2024E', expiryDate: '2025-11', purchasePrice: 28, mrp: 65, sellingPrice: 58, quantity: 380, reorderLevel: 40, rack: 'D-03', hsnCode: '3004', gstRate: 12, packSize: '10 Tablets', categoryId: 'c6', requiresPrescription: true },
    { id: 'm6', name: 'Omeprazole 20mg', genericName: 'Omeprazole', manufacturer: 'Dr.Reddys', batchNumber: 'OMP2024F', expiryDate: '2026-01', purchasePrice: 18, mrp: 45, sellingPrice: 40, quantity: 290, reorderLevel: 35, rack: 'E-07', hsnCode: '3004', gstRate: 12, packSize: '14 Capsules', categoryId: 'c7', requiresPrescription: false },
    { id: 'm7', name: 'Ibuprofen 400mg', genericName: 'Ibuprofen', manufacturer: 'Zydus', batchNumber: 'IBU2024G', expiryDate: '2026-04', purchasePrice: 22, mrp: 55, sellingPrice: 48, quantity: 320, reorderLevel: 40, rack: 'A-05', hsnCode: '3004', gstRate: 12, packSize: '10 Tablets', categoryId: 'c1', requiresPrescription: false },
    { id: 'm8', name: 'Cough Syrup Dextro', genericName: 'Dextromethorphan', manufacturer: 'Piramal', batchNumber: 'DXC2024H', expiryDate: '2025-09', purchasePrice: 45, mrp: 95, sellingPrice: 88, quantity: 150, reorderLevel: 25, rack: 'F-02', hsnCode: '3004', gstRate: 12, packSize: '100ml', categoryId: 'c8', requiresPrescription: false },
    { id: 'm9', name: 'Vitamin D3 60K', genericName: 'Cholecalciferol', manufacturer: 'Abbott', batchNumber: 'VTD2024I', expiryDate: '2026-07', purchasePrice: 120, mrp: 280, sellingPrice: 250, quantity: 85, reorderLevel: 15, rack: 'G-11', hsnCode: '2936', gstRate: 12, packSize: '4 Capsules', categoryId: 'c5', requiresPrescription: false },
    { id: 'm10', name: 'Atorvastatin 20mg', genericName: 'Atorvastatin', manufacturer: 'Lupin', batchNumber: 'ATV2024J', expiryDate: '2025-10', purchasePrice: 48, mrp: 110, sellingPrice: 98, quantity: 5, reorderLevel: 30, rack: 'D-08', hsnCode: '3004', gstRate: 12, packSize: '10 Tablets', categoryId: 'c6', requiresPrescription: true },
    { id: 'm11', name: 'Pantoprazole 40mg', genericName: 'Pantoprazole', manufacturer: 'Sun', batchNumber: 'PNT2024K', expiryDate: '2026-02', purchasePrice: 35, mrp: 85, sellingPrice: 75, quantity: 180, reorderLevel: 25, rack: 'E-12', hsnCode: '3004', gstRate: 12, packSize: '15 Tablets', categoryId: 'c7', requiresPrescription: false },
    { id: 'm12', name: 'ORS Sachets', genericName: 'Oral Rehydration', manufacturer: 'Pedialyte', batchNumber: 'ORS2024L', expiryDate: '2027-01', purchasePrice: 6, mrp: 15, sellingPrice: 12, quantity: 600, reorderLevel: 100, rack: 'H-01', hsnCode: '3004', gstRate: 12, packSize: '1 Sachet', categoryId: 'c3', requiresPrescription: false },
    { id: 'm13', name: 'Diclofenac Gel 1%', genericName: 'Diclofenac', manufacturer: 'GSK', batchNumber: 'DCF2024M', expiryDate: '2026-05', purchasePrice: 28, mrp: 65, sellingPrice: 58, quantity: 95, reorderLevel: 20, rack: 'A-10', hsnCode: '3004', gstRate: 12, packSize: '30g Tube', categoryId: 'c1', requiresPrescription: false },
    { id: 'm14', name: 'Multivitamin Complete', genericName: 'Multiple Vitamins', manufacturer: 'Centrum', batchNumber: 'MVT2024N', expiryDate: '2026-08', purchasePrice: 180, mrp: 450, sellingPrice: 399, quantity: 45, reorderLevel: 10, rack: 'G-05', hsnCode: '2936', gstRate: 12, packSize: '30 Tablets', categoryId: 'c5', requiresPrescription: false },
    { id: 'm15', name: 'Amlodipine 5mg', genericName: 'Amlodipine', manufacturer: 'Cipla', batchNumber: 'AML2024O', expiryDate: '2025-12', purchasePrice: 18, mrp: 45, sellingPrice: 40, quantity: 310, reorderLevel: 40, rack: 'D-15', hsnCode: '3004', gstRate: 12, packSize: '10 Tablets', categoryId: 'c6', requiresPrescription: true },
    { id: 'm16', name: 'Azithromycin Susp', genericName: 'Azithromycin', manufacturer: 'Alkem', batchNumber: 'AZS2024Q', expiryDate: '2025-07', purchasePrice: 95, mrp: 195, sellingPrice: 175, quantity: 8, reorderLevel: 15, rack: 'B-18', hsnCode: '3004', gstRate: 12, packSize: '15ml', categoryId: 'c2', requiresPrescription: true },
  ],
  customers: [
    { id: 'cust1', name: 'Vikram Malhotra', phone: '+91 98100 12345', email: 'vikram.m@email.com', address: '42, Lodhi Road', city: 'New Delhi', loyaltyPoints: 450, totalPurchases: 12500, lastVisit: '2024-01-15' },
    { id: 'cust2', name: 'Sunita Devi', phone: '+91 98200 23456', email: 'sunita.devi@email.com', address: '15, Connaught Place', city: 'New Delhi', loyaltyPoints: 280, totalPurchases: 7800, lastVisit: '2024-01-14' },
    { id: 'cust3', name: 'Rahul Agarwal', phone: '+91 98300 34567', email: 'rahul.a@company.in', address: '78, Janpath', city: 'New Delhi', loyaltyPoints: 1200, totalPurchases: 45000, lastVisit: '2024-01-16' },
    { id: 'cust4', name: 'Meena Kumari', phone: '+91 98400 45678', email: '', address: '23, Rajendra Place', city: 'New Delhi', loyaltyPoints: 150, totalPurchases: 3200, lastVisit: '2024-01-10' },
    { id: 'cust5', name: 'Suresh Patel', phone: '+91 98500 56789', email: 'suresh.p@business.in', address: '56, Karol Bagh', city: 'New Delhi', loyaltyPoints: 890, totalPurchases: 28900, lastVisit: '2024-01-17' },
  ],
  suppliers: [
    { id: 'sup1', name: 'MedSupply Distributors', contactPerson: 'Anil Sharma', phone: '+91 99100 11111', email: 'orders@medsupply.in', address: 'Warehouse 5, Mayapuri', city: 'Delhi', area: 'Mayapuri', gstin: '07AAGCM5678C1Z5', paymentTerms: 'Net 30', outstanding: 45000, lastOrder: '2024-01-10' },
    { id: 'sup2', name: 'PharmaCare Enterprises', contactPerson: 'Neha Verma', phone: '+91 99200 22222', email: 'purchase@pharmacare.in', address: 'Block B, Okhla', city: 'Delhi', area: 'Okhla', gstin: '07AAGCZ1234D2Z5', paymentTerms: 'Net 45', outstanding: 32000, lastOrder: '2024-01-08' },
  ],
  bills: [
    { id: 'b1', billNumber: 'MCP202401170001', customerId: 'cust1', customerName: 'Vikram Malhotra', customerPhone: '+91 98100 12345', items: [{ medicineId: 'm1', medicineName: 'Paracetamol 500mg', batchNumber: 'PCM2024A', packSize: '10 Tablets', quantity: 3, rate: 28, discountPercent: 0, taxableAmount: 84, gstAmount: 10.08, total: 94.08 }, { medicineId: 'm4', medicineName: 'Cetirizine 10mg', packSize: '10 Tablets', quantity: 2, rate: 22, taxableAmount: 44, gstAmount: 5.28, total: 49.28 }], subtotal: 128, discountAmount: 0, gstAmount: 15.36, roundOff: -0.44, total: 143, paymentMethod: 'cash', amountPaid: 150, changeAmount: 7, billStatus: 'completed', createdAt: '2024-01-17T10:30:00' },
    { id: 'b2', billNumber: 'MCP202401170002', customerId: 'cust3', customerName: 'Rahul Agarwal', customerPhone: '+91 98300 34567', items: [{ medicineId: 'm2', medicineName: 'Azithromycin 500mg', batchNumber: 'AZT2024B', packSize: '3 Tablets', quantity: 1, rate: 165, discountPercent: 5, taxableAmount: 156.75, gstAmount: 18.81, total: 175.56 }, { medicineId: 'm5', medicineName: 'Metformin 500mg', packSize: '10 Tablets', quantity: 2, rate: 58, taxableAmount: 116, gstAmount: 13.92, total: 129.92 }], subtotal: 272.75, discountAmount: 8.25, gstAmount: 32.73, roundOff: 0.52, total: 298, paymentMethod: 'upi', amountPaid: 298, changeAmount: 0, billStatus: 'completed', createdAt: '2024-01-17T11:15:00' },
  ],
  deliveries: [
    { id: 'd1', billId: 'b1', customerName: 'Vikram Malhotra', customerPhone: '+91 98100 12345', customerAddress: '42, Lodhi Road, New Delhi', items: 'Paracetamol 500mg (3), Cetirizine 10mg (2)', status: 'delivered', totalAmount: 143, deliveryBoyId: 'u4', deliveryBoyName: 'Delivery Boy 1', assignedAt: '2024-01-17T10:35:00', deliveredAt: '2024-01-17T11:15:00', notes: '' },
    { id: 'd2', billId: 'b2', customerName: 'Rahul Agarwal', customerPhone: '+91 98300 34567', customerAddress: '78, Janpath, New Delhi', items: 'Azithromycin 500mg (1), Metformin 500mg (2)', status: 'in_transit', totalAmount: 298, deliveryBoyId: 'u4', deliveryBoyName: 'Delivery Boy 1', assignedAt: '2024-01-17T11:20:00', deliveredAt: null, notes: 'Ring doorbell' },
  ],
  expenses: [
    { id: 'e1', category: 'Rent', description: 'Shop Rent - January 2024', amount: 45000, date: '2024-01-01', paymentMode: 'bank' },
    { id: 'e2', category: 'Electricity', description: 'Electricity Bill', amount: 8500, date: '2024-01-05', paymentMode: 'online' },
    { id: 'e3', category: 'Salaries', description: 'Staff Salary', amount: 85000, date: '2024-01-01', paymentMode: 'bank' },
  ],
  settings: {
    shopName: 'MediCare Pro Pharmacy', defaultDiscount: 0, roundOff: true, lowStockAlert: true, expiryAlertDays: 30,
  }
};

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      const parsed = saved ? JSON.parse(saved) : null;
      return parsed && parsed.users ? parsed : initialData;
    } catch { return initialData; }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const login = useCallback((email, password) => {
    const defaultUsers = [
      { id: 'u1', name: 'Dr. Rajesh Sharma', email: 'admin@medicarepro.in', phone: '+91 98765 43210', role: 'admin', password: 'admin123', avatar: null },
      { id: 'u2', name: 'Priya Singh', email: 'pharma@medicarepro.in', phone: '+91 98765 43211', role: 'pharmacist', password: 'pharma123', avatar: null },
      { id: 'u3', name: 'Amit Kumar', email: 'cashier@medicarepro.in', phone: '+91 98765 43212', role: 'cashier', password: 'cash123', avatar: null },
      { id: 'u4', name: 'Delivery Boy 1', email: 'deliver@medicarepro.in', phone: '+91 98765 43213', role: 'delivery', password: 'deliver123', avatar: null },
    ];
    const users = data.users && data.users.length > 0 ? data.users : defaultUsers;
    const user = users.find(u => u.email === email && u.password === password);
    if (user) { setData(p => ({ ...p, currentUser: user })); return { success: true, user }; }
    return { success: false, error: 'Invalid credentials' };
  }, [data.users]);

  const logout = useCallback(() => setData(p => ({ ...p, currentUser: null })), []);

  const addBill = useCallback((billData) => {
    const newBill = { ...billData, id: 'b' + generateId(), billNumber: generateBillNo(), createdAt: new Date().toISOString(), createdBy: data.currentUser?.id };
    const updatedMedicines = data.medicines.map(m => {
      const bi = billData.items.find(i => i.medicineId === m.id);
      return bi ? { ...m, quantity: m.quantity - bi.quantity } : m;
    });
    setData(p => ({ ...p, bills: [newBill, ...p.bills], medicines: updatedMedicines }));
    return newBill;
  }, [data.medicines, data.currentUser]);

  const addDelivery = useCallback((deliveryData) => {
    const newDelivery = { ...deliveryData, id: 'd' + generateId(), status: 'pending', assignedAt: new Date().toISOString() };
    setData(p => ({ ...p, deliveries: [newDelivery, ...p.deliveries] }));
    return newDelivery;
  }, []);

  const updateDeliveryStatus = useCallback((id, status, deliveredAt = null) => {
    setData(p => ({ ...p, deliveries: p.deliveries.map(d => d.id === id ? { ...d, status, deliveredAt: deliveredAt || new Date().toISOString() } : d) }));
  }, []);

  const addMedicine = useCallback((medicine) => setData(p => ({ ...p, medicines: [...p.medicines, { ...medicine, id: 'm' + generateId() }] })), []);
  const updateMedicine = useCallback((id, updates) => setData(p => ({ ...p, medicines: p.medicines.map(m => m.id === id ? { ...m, ...updates } : m) })), []);
  const deleteMedicine = useCallback((id) => setData(p => ({ ...p, medicines: p.medicines.filter(m => m.id !== id) })), []);
  const addCustomer = useCallback((customer) => setData(p => ({ ...p, customers: [...p.customers, { ...customer, id: 'cust' + generateId() }] })), []);
  const updateCustomer = useCallback((id, updates) => setData(p => ({ ...p, customers: p.customers.map(c => c.id === id ? { ...c, ...updates } : c) })), []);
  const deleteCustomer = useCallback((id) => setData(p => ({ ...p, customers: p.customers.filter(c => c.id !== id) })), []);
  const addSupplier = useCallback((supplier) => setData(p => ({ ...p, suppliers: [...p.suppliers, { ...supplier, id: 'sup' + generateId() }] })), []);
  const updateSupplier = useCallback((id, updates) => setData(p => ({ ...p, suppliers: p.suppliers.map(s => s.id === id ? { ...s, ...updates } : s) })), []);
  const deleteSupplier = useCallback((id) => setData(p => ({ ...p, suppliers: p.suppliers.filter(s => s.id !== id) })), []);
  const addUser = useCallback((user) => setData(p => ({ ...p, users: [...p.users, { ...user, id: 'u' + generateId() }] })), []);
  const updateUser = useCallback((id, updates) => setData(p => ({ ...p, users: p.users.map(u => u.id === id ? { ...u, ...updates } : u) })), []);
  const deleteUser = useCallback((id) => setData(p => ({ ...p, users: p.users.filter(u => u.id !== id) })), []);
  const updateShop = useCallback((updates) => setData(p => ({ ...p, shop: { ...p.shop, ...updates } })), []);

  const getStats = useCallback(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayBills = data.bills.filter(b => b.createdAt.startsWith(today) && b.billStatus === 'completed');
    const todaySales = todayBills.reduce((sum, b) => sum + b.total, 0);
    const lowStock = data.medicines.filter(m => m.quantity <= m.reorderLevel);
    const expiringSoon = data.medicines.filter(m => {
      const exp = new Date(m.expiryDate);
      const now = new Date();
      const days = Math.ceil((exp - now) / (1000 * 60 * 60 * 24));
      return days > 0 && days <= 90;
    });
    const pendingDeliveries = data.deliveries.filter(d => d.status !== 'delivered').length;
    return { todaySales, todayOrders: todayBills.length, lowStock, expiringSoon, pendingDeliveries, totalMedicines: data.medicines.length, totalCustomers: data.customers.length };
  }, [data]);

  return (
    <DataContext.Provider value={{
      data, setData, login, logout, addBill, addDelivery, updateDeliveryStatus,
      addMedicine, updateMedicine, deleteMedicine, addCustomer, updateCustomer, deleteCustomer,
      addSupplier, updateSupplier, deleteSupplier, addUser, updateUser, deleteUser,
      updateShop, getStats
    }}>
      {children}
    </DataContext.Provider>
  );
};