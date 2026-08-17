import { Navigate, useParams, Outlet } from 'react-router-dom';
import Box from '@mui/joy/Box';
import CircularProgress from '@mui/joy/CircularProgress';
import { useAuthStore, type AuthUser } from '../store/authStore';

/**
 * RequireAuth — guards real (non-demo) routes.
 *
 * Ensures:
 * 1. User is authenticated (else -> /login)
 * 2. User has one of the allowed roles (else -> their real home)
 * 3. If :clientId is in the URL, it matches the user's own tenant
 *    (prevents a worker/admin from typing another tenant's slug in the URL
 *    and seeing that tenant's data)
 * 4. FI admins whose tenant isn't approved yet are routed to the pending screen
 */
export function homeForUser(user: AuthUser): string {
  switch (user.role) {
    case 'platform_admin':
      return '/';
    case 'fi_admin':
      if (user.onboarding_status !== 'approved') return '/onboarding-pending';
      return `/${user.tenant_client_id}/admin`;
    case 'worker':
      return `/${user.tenant_client_id}/dashboard`;
    default:
      return '/login';
  }
}

export default function RequireAuth({
  allowedRoles,
}: {
  allowedRoles: Array<AuthUser['role']>;
}) {
  const { isAuthenticated, isInitializing, user } = useAuthStore();
  const { clientId } = useParams<{ clientId?: string }>();

  if (isInitializing) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.body' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to={homeForUser(user)} replace />;
  }

  // FI admins with a pending/rejected tenant can't reach the real admin experience
  if (user.role === 'fi_admin' && user.onboarding_status !== 'approved') {
    return <Navigate to="/onboarding-pending" replace />;
  }

  // Tenant-scoped routes: force the URL to match the user's own tenant.
  // This is what makes multi-tenancy real instead of cosmetic — a Summit CU
  // worker can never load /harbor-fcu/dashboard and see Harbor's data.
  if (clientId && user.role !== 'platform_admin' && clientId !== user.tenant_client_id) {
    return <Navigate to={homeForUser(user)} replace />;
  }

  return <Outlet />;
}
