import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Dispatch } from './pages/Dispatch';
import { Delivery } from './pages/Delivery';
import { Tracking } from './pages/Tracking';
import { Clients } from './pages/Clients';
import { Inventory } from './pages/Inventory';
import { Orders } from './pages/Orders';
import { Layout } from './components/Layout';
import { useStore } from './store/useStore';

const ProtectedRoute = ({ children }: { children?: React.ReactNode }) => {
  const { user } = useStore();
  if (!user) return <Navigate to="/login" replace />;
  return <Layout>{children}</Layout>;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        <Route path="/" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />
        
        <Route path="/orders" element={
          <ProtectedRoute>
            <Orders />
          </ProtectedRoute>
        } />

        <Route path="/inventory" element={
          <ProtectedRoute>
             <Inventory />
          </ProtectedRoute>
        } />

        <Route path="/clients" element={
          <ProtectedRoute>
             <Clients />
          </ProtectedRoute>
        } />

        <Route path="/dispatch" element={
          <ProtectedRoute>
            <Dispatch />
          </ProtectedRoute>
        } />

        <Route path="/delivery" element={
          <ProtectedRoute>
            <Delivery />
          </ProtectedRoute>
        } />

        <Route path="/tracking" element={
          <ProtectedRoute>
            <Tracking />
          </ProtectedRoute>
        } />
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;