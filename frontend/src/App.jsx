import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Navbar from './pages/Navbar'; 
import Login from './pages/Login.jsx'; 
import Register from './pages/register.jsx';
import ForgotPassword from './pages/ForgetPassword.jsx'
import SupplierForm from './pages/SupplierForm';
import ShipmentForm from './pages/ShipmentForm';
import DeliveryForm from './pages/DeliveryForm';
import Reports from "./pages/report.jsx";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    } else {
      setIsAuthenticated(false);
    }
    setLoading(false);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    setIsAuthenticated(false);
    navigate('/login', { replace: true });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center font-bold text-slate-500">
        Loading System Interface...
      </div>
    );
  }

  const ProtectedLayout = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return (
      <div className="flex flex-col md:flex-row min-h-screen bg-slate-50 text-slate-900 font-sans antialiased">
        <Navbar handleLogout={handleLogout} />
        <main className="flex-1 p-6 md:p-10 max-w-7xl mx-auto w-full overflow-x-hidden">
          {children}
        </main>
      </div>
    );
  };

  return (
    <Routes>
      {/* 🔓 PUBLIC ACCESSIBLE INTERFACES */}
      <Route 
        path="/login" 
        element={isAuthenticated ? <Navigate to="/delivery" replace /> : <Login />} 
      />
      <Route 
        path="/register" 
        element={isAuthenticated ? <Navigate to="/delivery" replace /> : <Register />} 
      />
      <Route 
        path="/forgot-password" 
        element={isAuthenticated ? <Navigate to="/delivery" replace /> : <ForgotPassword />} 
      />

      {/* 🔒 DASHBOARD ENFORCED CHANNELS */}
      <Route path="/supplier" element={<ProtectedLayout><SupplierForm /></ProtectedLayout>} />
      <Route path="/shipment" element={<ProtectedLayout><ShipmentForm /></ProtectedLayout>} />
      <Route path="/delivery" element={<ProtectedLayout><DeliveryForm /></ProtectedLayout>} />
      <Route path="/reports" element={<ProtectedLayout><Reports /></ProtectedLayout>} />

      {/* Route Cleaner Catchall Triggers */}
      <Route path="/" element={<Navigate to="/delivery" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}