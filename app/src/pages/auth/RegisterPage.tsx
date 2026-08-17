import { useState, useEffect } from 'react';
import Box from '@mui/joy/Box';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import Input from '@mui/joy/Input';
import Button from '@mui/joy/Button';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Select from '@mui/joy/Select';
import Option from '@mui/joy/Option';
import Alert from '@mui/joy/Alert';
import Divider from '@mui/joy/Divider';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { api } from '../../lib/api';
import { homeForUser } from '../../components/RequireAuth';

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'fi_admin' as 'fi_admin' | 'worker',
    tenant_client_id: '',
  });
  const [tenants, setTenants] = useState<{ client_id: string; name: string }[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();

  // Real list of approved institutions — not hardcoded, so newly approved
  // FIs immediately show up as options for worker signup.
  useEffect(() => {
    api.publicTenants.list()
      .then((data) => setTenants(data.tenants))
      .catch(() => setTenants([]));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { token, user } = await api.auth.register({
        email: form.email,
        password: form.password,
        name: form.name,
        role: form.role,
        tenant_client_id: form.role === 'worker' ? form.tenant_client_id : undefined,
      });
      login(token, user);
      navigate(homeForUser(user));
    } catch (err: any) {
      setError(err.message || 'Registration failed');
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
      <Card variant="plain" sx={{ width: '100%', maxWidth: 440, border: '1px solid', borderColor: 'divider' }}>
        <CardContent sx={{ p: 4 }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography level="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
              Join GIGSAFE
            </Typography>
            <Typography level="body-sm" sx={{ color: 'text.secondary', mt: 0.5 }}>
              {form.role === 'fi_admin'
                ? 'Register your institution for escrow services'
                : 'Join your credit union to start using escrow'}
            </Typography>
          </Box>

          {error && <Alert color="danger" variant="soft" sx={{ mb: 2 }}>{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <FormControl sx={{ mb: 2 }}>
              <FormLabel sx={{ color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                I am a...
              </FormLabel>
              <Select
                value={form.role}
                onChange={(_, v) => v && setForm({ ...form, role: v as any })}
                sx={{
                  backgroundColor: '#1B2028',
                  color: '#FFFFFF',
                  borderColor: '#5C6066',
                }}
                slotProps={{
                  listbox: {
                    sx: {
                      backgroundColor: '#1B2028',
                      border: '1px solid #37393D',
                      '--ListItem-radius': '6px',
                    },
                  },
                }}
              >
                <Option value="fi_admin" sx={{ color: '#FFFFFF', '&:hover': { backgroundColor: '#37393D' } }}>
                  Financial Institution (New FI Onboarding)
                </Option>
                <Option value="worker" sx={{ color: '#FFFFFF', '&:hover': { backgroundColor: '#37393D' } }}>
                  Gig Worker (Join existing FI)
                </Option>
              </Select>
            </FormControl>

            <FormControl sx={{ mb: 2 }}>
              <FormLabel sx={{ color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                {form.role === 'fi_admin' ? 'Institution Name' : 'Full Name'}
              </FormLabel>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder={form.role === 'fi_admin' ? 'e.g., Valley Credit Union' : 'e.g., Jane Smith'}
                required
                sx={{ bgcolor: 'background.level1' }}
              />
            </FormControl>

            {form.role === 'worker' && (
              <FormControl sx={{ mb: 2 }}>
                <FormLabel sx={{ color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                  Your Credit Union
                </FormLabel>
                <Select
                  value={form.tenant_client_id}
                  onChange={(_, v) => v && setForm({ ...form, tenant_client_id: v })}
                  placeholder="Select your institution"
                  sx={{
                    backgroundColor: '#1B2028',
                    color: '#FFFFFF',
                    borderColor: '#5C6066',
                  }}
                  slotProps={{
                    listbox: {
                      sx: {
                        backgroundColor: '#1B2028',
                        border: '1px solid #37393D',
                        '--ListItem-radius': '6px',
                      },
                    },
                  }}
                >
                  {tenants.map((t) => (
                    <Option
                      key={t.client_id}
                      value={t.client_id}
                      sx={{ color: '#FFFFFF', '&:hover': { backgroundColor: '#37393D' } }}
                    >
                      {t.name}
                    </Option>
                  ))}
                </Select>
              </FormControl>
            )}

            <FormControl sx={{ mb: 2 }}>
              <FormLabel sx={{ color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                Email
              </FormLabel>
              <Input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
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
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Create a password"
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
              {form.role === 'fi_admin' ? 'Submit Application' : 'Create Account'}
            </Button>
          </form>

          <Divider sx={{ my: 3 }} />

          <Box sx={{ textAlign: 'center' }}>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#2569EC', textDecoration: 'none', fontWeight: 500 }}>
                Sign in
              </Link>
            </Typography>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}
