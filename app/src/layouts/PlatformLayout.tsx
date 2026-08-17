import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';
import Sheet from '@mui/joy/Sheet';
import Button from '@mui/joy/Button';
import { Outlet, useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

/**
 * PlatformLayout - Tier 1: Nymbus Platform Operator shell
 * Uses Nymbus design tokens: --ui-primary (#2569EC), DM Sans font,
 * --dashboard-background (#F9F9F9)
 */
export default function PlatformLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.body' }}>
      {/* Nymbus Platform Header */}
      <Sheet
        sx={{
          px: { xs: 2, md: 3 },
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.surface',
          flexWrap: 'wrap',
          gap: 1,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: 'sm',
                bgcolor: 'primary.500',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Typography level="body-xs" sx={{ color: '#FFFFFF', fontWeight: 700, fontSize: '0.65rem' }}>
                GS
              </Typography>
            </Box>
            <Typography level="title-lg" sx={{ fontWeight: 700, color: 'text.primary' }}>
              GIGSAFE
            </Typography>
            <Typography
              level="body-xs"
              sx={{ color: 'text.tertiary', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600, display: { xs: 'none', sm: 'block' } }}
            >
              Platform Console
            </Typography>
          </Box>
          <Box component={Link} to="/platform/applications" sx={{ textDecoration: 'none', display: { xs: 'none', md: 'block' } }}>
            <Typography level="body-sm" sx={{ color: 'text.secondary', fontWeight: 500 }}>
              Applications
            </Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography level="body-xs" sx={{ color: 'text.tertiary', display: { xs: 'none', sm: 'block' } }}>
            {user?.name}
          </Typography>
          <Button size="sm" variant="outlined" color="neutral" onClick={handleLogout}>
            Sign Out
          </Button>
        </Box>
      </Sheet>

      {/* Content — responsive padding */}
      <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, maxWidth: 1200, mx: 'auto' }}>
        <Outlet />
      </Box>
    </Box>
  );
}
