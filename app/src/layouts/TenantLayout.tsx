import { useState } from 'react';
import Box from '@mui/joy/Box';
import Sheet from '@mui/joy/Sheet';
import Typography from '@mui/joy/Typography';
import Divider from '@mui/joy/Divider';
import IconButton from '@mui/joy/IconButton';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

/**
 * TenantLayout - Tier 2 & 3: Co-branded sidebar + header
 * Driven entirely by the authenticated user's real profile (role, tenant) —
 * not a demo switcher. Responsive: sidebar collapses to hamburger on mobile.
 */
export default function TenantLayout() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  if (!user) return null; // RequireAuth guards this, but keeps TS/runtime safe

  const isAdmin = user.role === 'fi_admin';
  const clientId = user.tenant_client_id;
  const tenantName = user.tenant_name || 'Institution';

  const adminNav = [
    { label: 'Dashboard', path: `/${clientId}/admin` },
    { label: 'Members', path: `/${clientId}/admin/members` },
    { label: 'All Escrows', path: `/${clientId}/admin/escrows` },
  ];

  const workerNav = [
    { label: 'Dashboard', path: `/${clientId}/dashboard` },
    { label: 'My Escrows', path: `/${clientId}/escrows` },
    { label: 'New Escrow', path: `/${clientId}/escrows/new` },
  ];

  const navItems = isAdmin ? adminNav : workerNav;

  const handleNavClick = (path: string) => {
    navigate(path);
    setMobileNavOpen(false);
  };

  const SidebarContent = () => (
    <>
      {/* Tenant Header */}
      <Box sx={{ p: 2, pb: 1.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.5 }}>
          <Box
            sx={{
              width: 28,
              height: 28,
              borderRadius: 'xs',
              bgcolor: 'primary.500',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Typography
              level="body-xs"
              sx={{ color: '#FFFFFF', fontWeight: 700, fontSize: '0.6rem' }}
            >
              {tenantName.split(' ').map(w => w[0]).join('').slice(0, 2)}
            </Typography>
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              level="title-sm"
              sx={{ fontWeight: 700, color: 'text.primary' }}
              noWrap
            >
              {tenantName}
            </Typography>
            <Typography
              level="body-xs"
              sx={{ color: 'text.tertiary', fontSize: '0.7rem' }}
            >
              {isAdmin ? 'Admin Portal' : 'Member Portal'}
            </Typography>
          </Box>
        </Box>
      </Box>

      <Divider />

      {/* Navigation Section Header */}
      <Box sx={{ pt: 2, px: 2, pb: 0.5 }}>
        <Typography
          level="body-xs"
          sx={{
            fontSize: '0.6875rem',
            fontWeight: 600,
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            color: 'text.tertiary',
          }}
        >
          {isAdmin ? 'Administration' : 'Escrow'}
        </Typography>
      </Box>

      {/* Navigation Items */}
      <Box component="nav" sx={{ px: 0, py: 0.5 }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Box
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              sx={{
                display: 'flex',
                alignItems: 'center',
                px: 2,
                py: 1,
                pl: 3,
                cursor: 'pointer',
                fontSize: '0.9375rem',
                fontWeight: isActive ? 500 : 400,
                color: isActive ? 'primary.500' : 'text.secondary',
                bgcolor: isActive ? 'background.level1' : 'transparent',
                borderLeft: '3px solid',
                borderLeftColor: isActive ? 'primary.500' : 'transparent',
                transition: 'background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease',
                minHeight: 44, // touch target
                '&:hover': {
                  bgcolor: 'background.level1',
                  color: 'text.primary',
                },
              }}
            >
              {item.label}
            </Box>
          );
        })}
      </Box>

      {/* Footer: real user identity + sign out */}
      <Box sx={{ mt: 'auto', p: 2 }}>
        <Divider sx={{ mb: 1.5 }} />
        <Typography level="body-sm" sx={{ color: 'text.primary', fontWeight: 500 }} noWrap>
          {user.name}
        </Typography>
        <Typography level="body-xs" sx={{ color: 'text.tertiary', mb: 1.5 }} noWrap>
          {user.email}
        </Typography>
        <Box
          onClick={logout}
          sx={{
            fontSize: '0.8125rem',
            color: 'text.secondary',
            cursor: 'pointer',
            fontWeight: 500,
            '&:hover': { color: 'text.primary' },
          }}
        >
          Sign Out
        </Box>
        <Typography level="body-xs" sx={{ color: 'text.tertiary', fontSize: '0.6875rem', mt: 1.5 }}>
          Powered by GIGSAFE × Nymbus
        </Typography>
      </Box>
    </>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Desktop Sidebar — hidden below 768px */}
      <Sheet
        sx={{
          width: 280,
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          borderRight: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.surface',
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          overflowY: 'auto',
          zIndex: 40,
        }}
      >
        <SidebarContent />
      </Sheet>

      {/* Mobile Header — visible below 768px */}
      <Sheet
        sx={{
          display: { xs: 'flex', md: 'none' },
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2,
          py: 1.5,
          borderBottom: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.surface',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <IconButton
            variant="plain"
            color="neutral"
            onClick={() => setMobileNavOpen(true)}
            sx={{ borderRadius: 'sm' }}
          >
            <Typography level="body-lg">☰</Typography>
          </IconButton>
          <Typography level="title-sm" sx={{ fontWeight: 700 }}>
            {tenantName}
          </Typography>
        </Box>
        <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>
          {isAdmin ? 'Admin' : 'Member'}
        </Typography>
      </Sheet>

      {/* Mobile Nav Overlay */}
      {mobileNavOpen && (
        <Box
          sx={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            display: { xs: 'flex', md: 'none' },
          }}
        >
          {/* Backdrop */}
          <Box
            onClick={() => setMobileNavOpen(false)}
            sx={{
              position: 'fixed',
              inset: 0,
              bgcolor: 'rgba(0,0,0,0.5)',
            }}
          />
          {/* Panel */}
          <Sheet
            sx={{
              position: 'fixed',
              top: 0,
              left: 0,
              bottom: 0,
              width: '100%',
              maxWidth: 320,
              bgcolor: 'background.surface',
              boxShadow: '4px 0 16px rgba(0,0,0,0.15)',
              overflowY: 'auto',
              zIndex: 101,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {/* Close button */}
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1.5 }}>
              <IconButton
                variant="plain"
                color="neutral"
                onClick={() => setMobileNavOpen(false)}
                sx={{ borderRadius: 'sm' }}
              >
                <Typography level="body-lg">✕</Typography>
              </IconButton>
            </Box>
            <SidebarContent />
          </Sheet>
        </Box>
      )}

      {/* Main Content */}
      <Box
        sx={{
          flex: 1,
          ml: { xs: 0, md: '280px' },
          mt: { xs: '60px', md: 0 }, // offset for mobile header
          p: { xs: 2, sm: 3, md: 4 },
          bgcolor: 'background.body',
          minHeight: '100vh',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
