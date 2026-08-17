import { useState } from 'react';
import Box from '@mui/joy/Box';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import Input from '@mui/joy/Input';
import Button from '@mui/joy/Button';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Alert from '@mui/joy/Alert';
import Divider from '@mui/joy/Divider';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';
import { homeForUser } from '../../components/RequireAuth';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { token, user } = await api.auth.login(email, password);
      login(token, user);
      // homeForUser routes fi_admins with an unapproved tenant to the
      // pending screen instead of their admin dashboard.
      navigate(homeForUser(user));
    } catch (err: any) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.body',
        p: 2,
      }}
    >
      <Card
        variant="plain"
        sx={{
          width: '100%',
          maxWidth: 400,
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Box
              sx={{
                width: 40,
                height: 40,
                borderRadius: 'sm',
                bgcolor: '#2569EC',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                mb: 2,
              }}
            >
              <Typography sx={{ color: '#FFFFFF', fontWeight: 700, fontSize: '0.75rem' }}>
                GS
              </Typography>
            </Box>
            <Typography level="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
              Sign in to GIGSAFE
            </Typography>
            <Typography level="body-sm" sx={{ color: 'text.secondary', mt: 0.5 }}>
              Deposit verification for gig workers
            </Typography>
          </Box>

          {error && (
            <Alert color="danger" variant="soft" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <form onSubmit={handleSubmit}>
            <FormControl sx={{ mb: 2 }}>
              <FormLabel sx={{ color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                Email
              </FormLabel>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                sx={{ bgcolor: 'background.level1' }}
              />
            </FormControl>

            <FormControl sx={{ mb: 3 }}>
              <FormLabel sx={{ color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                Password
              </FormLabel>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
                sx={{ bgcolor: 'background.level1' }}
              />
            </FormControl>

            <Button
              type="submit"
              fullWidth
              loading={loading}
              sx={{ bgcolor: '#2569EC', fontWeight: 600, '&:hover': { bgcolor: '#1E54BD' } }}
            >
              Sign In
            </Button>
          </form>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ textAlign: 'center' }}>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              New financial institution?{' '}
              <Link to="/register" style={{ color: '#2569EC', textDecoration: 'none', fontWeight: 500 }}>
                Apply to onboard
              </Link>
            </Typography>
          </Box>

          {/* Demo credentials hint */}
          <Box sx={{ mt: 3, p: 2, borderRadius: 'sm', bgcolor: 'background.level1' }}>
            <Typography level="body-xs" sx={{ color: 'text.tertiary', fontWeight: 600, textTransform: 'uppercase', mb: 1 }}>
              Demo Accounts (password: password123)
            </Typography>
            <Typography level="body-xs" sx={{ color: 'text.secondary', fontFamily: 'code' }}>
              admin@gigsafe.io (Platform)<br />
              sarah@summitcu.org (FI Admin)<br />
              mike@hvacpro.com (Worker)
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
