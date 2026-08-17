import { Navigate, useParams } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Array<'platform_admin' | 'fi_admin' | 'worker'>;
  requireTenantMatch?: boolean; // Ensures the URL's clientId matches the user's tenant
}

/**
 * Guards routes based on auth state and role.
 * Redirects to /login if not authenticated, or to the user's home if role doesn't match.
 */
export default function ProtectedRoute({ children, allowedRoles, requireTenantMatch }: ProtectedRouteProps) {
  const { isAuthenticated, user } = useAuthStore();
  const { clientId } = useParams<{ clientId: string }>();

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // Redirect to their appropriate home
    if (user.role === 'platform_admin') return <Navigate to="/" replace />;
    if (user.role === 'fi_admin') return <Navigate to={`/${user.tenant_client_id}/admin`} replace />;
    return <Navigate to={`/${user.tenant_client_id}/dashboard`} replace />;
  }

  if (requireTenantMatch && clientId && user.tenant_client_id && clientId !== user.tenant_client_id) {
    // Platform admins can view any tenant; others are locked to their own
    if (user.role !== 'platform_admin') {
      return <Navigate to={`/${user.tenant_client_id}/${user.role === 'fi_admin' ? 'admin' : 'dashboard'}`} replace />;
    }
  }

  return <>{children}</>;
}
