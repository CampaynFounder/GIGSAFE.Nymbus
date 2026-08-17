import { useEffect } from 'react';
import Box from '@mui/joy/Box';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import Button from '@mui/joy/Button';
import Chip from '@mui/joy/Chip';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { homeForUser } from '../../components/RequireAuth';

/**
 * Shown to an fi_admin whose tenant application is still pending (or was
 * rejected) with Nymbus. Polls /api/auth/me periodically so the moment a
 * platform admin approves the application, the FI is automatically routed
 * into their real admin experience without needing to log in again.
 */
export default function OnboardingPending() {
  const { user, logout, refreshUser } = useAuthStore();

  useEffect(() => {
    const interval = setInterval(() => {
      refreshUser();
    }, 8000);
    return () => clearInterval(interval);
  }, [refreshUser]);

  if (!user) return <Navigate to="/login" replace />;

  // Application decided — send them to their real destination
  if (user.role !== 'fi_admin' || user.onboarding_status === 'approved') {
    return <Navigate to={homeForUser(user)} replace />;
  }

  const isRejected = user.onboarding_status === 'rejected';

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.body', p: 2 }}>
      <Card variant="plain" sx={{ width: '100%', maxWidth: 480, border: '1px solid', borderColor: 'divider' }}>
        <CardContent sx={{ p: 4, textAlign: 'center' }}>
          <Chip
            size="sm"
            variant="soft"
            color={isRejected ? 'danger' : 'warning'}
            sx={{ fontWeight: 500, mb: 2 }}
          >
            {isRejected ? 'Application Not Approved' : 'Pending Review'}
          </Chip>

          <Typography level="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 1.5 }}>
            {user.tenant_name}
          </Typography>

          {isRejected ? (
            <Typography level="body-sm" sx={{ color: 'text.secondary', mb: 3 }}>
              Nymbus was unable to approve this institution's onboarding application.
              Please contact GIGSAFE support for details on next steps.
            </Typography>
          ) : (
            <Typography level="body-sm" sx={{ color: 'text.secondary', mb: 3 }}>
              Your institution's KYB/CIP application has been submitted and is under
              review by the Nymbus onboarding team. You'll gain access to your admin
              dashboard as soon as it's approved — this page updates automatically.
            </Typography>
          )}

          <Button variant="outlined" color="neutral" onClick={logout}>
            Sign Out
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
