import { useEffect } from 'react';
import { CssVarsProvider, useColorScheme } from '@mui/joy/styles';
import CssBaseline from '@mui/joy/CssBaseline';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import nymbusTheme from './theme';
import ProtectedRoute from './components/ProtectedRoute';
import PlatformLayout from './layouts/PlatformLayout';
import TenantLayout from './layouts/TenantLayout';
import PlatformDashboard from './pages/platform/PlatformDashboard';
import Applications from './pages/platform/Applications';
import AdminDashboard from './pages/admin/AdminDashboard';
import MemberList from './pages/admin/MemberList';
import AdminEscrowList from './pages/admin/AdminEscrowList';
import WorkerDashboard from './pages/worker/WorkerDashboard';
import EscrowList from './pages/worker/EscrowList';
import EscrowDetail from './pages/worker/EscrowDetail';
import CreateEscrow from './pages/worker/CreateEscrow';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import CustomerPayment from './pages/pay/CustomerPayment';
import { useAuthStore } from './store/authStore';

const queryClient = new QueryClient();

/**
 * Forces dark mode on mount — Nymbus design system defaults to dark/charcoal
 */
function ForceDarkMode() {
  const { setMode } = useColorScheme();
  useEffect(() => {
    setMode('dark');
  }, [setMode]);
  return null;
}

function AppRoutes() {
  const { loadFromStorage } = useAuthStore();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  return (
    <Routes>
      {/* Public: Auth */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      {/* Public: Customer payment (no auth) */}
      <Route path="/pay/:token" element={<CustomerPayment />} />

      {/* Tier 1: Nymbus Platform (platform_admin only) */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['platform_admin']}>
            <PlatformLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<PlatformDashboard />} />
        <Route path="platform/tenants" element={<PlatformDashboard />} />
        <Route path="platform/applications" element={<Applications />} />
      </Route>

      {/* Tier 2 & 3: Tenant-scoped views */}
      <Route
        path=":clientId"
        element={
          <ProtectedRoute allowedRoles={['fi_admin', 'worker', 'platform_admin']} requireTenantMatch>
            <TenantLayout />
          </ProtectedRoute>
        }
      >
        {/* FI Admin (Tier 2) */}
        <Route path="admin" element={<AdminDashboard />} />
        <Route path="admin/members" element={<MemberList />} />
        <Route path="admin/escrows" element={<AdminEscrowList />} />

        {/* Gig Worker (Tier 3) */}
        <Route path="dashboard" element={<WorkerDashboard />} />
        <Route path="escrows" element={<EscrowList />} />
        <Route path="escrows/new" element={<CreateEscrow />} />
        <Route path="escrows/:escrowId" element={<EscrowDetail />} />

        {/* Default redirect */}
        <Route index element={<Navigate to="dashboard" replace />} />
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <CssVarsProvider theme={nymbusTheme} defaultMode="dark">
      <CssBaseline />
      <ForceDarkMode />
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </QueryClientProvider>
    </CssVarsProvider>
  );
}
