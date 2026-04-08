import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { DataProvider, useData } from './store/DataContext';
import { Layout } from './components/layout/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Billing } from './pages/Billing';
import { Inventory } from './pages/Inventory';
import { Customers } from './pages/Customers';
import { Suppliers } from './pages/Suppliers';
import { Deliveries } from './pages/Deliveries';
import { Expiry } from './pages/Expiry';
import { Reports } from './pages/Reports';
import { Staff } from './pages/Staff';
import { Settings } from './pages/Settings';

const ProtectedRoute = () => {
  const { data } = useData();
  if (!data.currentUser) {
    return <Navigate to="/login" replace />;
  }
  return <Layout />;
};

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginWrapper />} />
      <Route path="/" element={<ProtectedRoute />}>
        <Route index element={<Dashboard />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="billing" element={<Billing />} />
        <Route path="inventory" element={<Inventory />} />
        <Route path="customers" element={<Customers />} />
        <Route path="suppliers" element={<Suppliers />} />
        <Route path="deliveries" element={<Deliveries />} />
        <Route path="expiry" element={<Expiry />} />
        <Route path="reports" element={<Reports />} />
        <Route path="staff" element={<Staff />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

const LoginWrapper = () => {
  const { data } = useData();
  const navigate = useNavigate();
  
  React.useEffect(() => {
    if (data.currentUser) {
      navigate('/dashboard', { replace: true });
    }
  }, [data.currentUser, navigate]);
  
  return <Login />;
};

const App = () => {
  return (
    <DataProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </DataProvider>
  );
};

export default App;