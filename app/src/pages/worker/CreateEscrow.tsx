import { useState } from 'react';
import Box from '@mui/joy/Box';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import Input from '@mui/joy/Input';
import Button from '@mui/joy/Button';
import FormControl from '@mui/joy/FormControl';
import FormLabel from '@mui/joy/FormLabel';
import Textarea from '@mui/joy/Textarea';
import Alert from '@mui/joy/Alert';
import Divider from '@mui/joy/Divider';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../lib/api';

export default function CreateEscrow() {
  const { clientId } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    amount: '',
    description: '',
    payer_name: '',
    payer_email: '',
    due_date: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [shareLink, setShareLink] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await api.tenants.createEscrow(clientId!, {
        amount: parseFloat(form.amount),
        description: form.description,
        payer_name: form.payer_name,
        payer_email: form.payer_email,
        due_date: form.due_date || undefined,
      });

      const link = `${window.location.origin}/pay/${result.share_token}`;
      setShareLink(link);
    } catch (err: any) {
      setError(err.message || 'Failed to create escrow');
    } finally {
      setLoading(false);
    }
  };

  if (shareLink) {
    return (
      <Box>
        <Typography level="h3" sx={{ fontWeight: 700, color: 'text.primary', mb: 3 }}>
          Escrow Created
        </Typography>
        <Card variant="plain" sx={{ border: '1px solid', borderColor: 'divider', maxWidth: 600 }}>
          <CardContent sx={{ p: 3 }}>
            <Alert color="success" variant="soft" sx={{ mb: 3 }}>
              Your escrow has been created. Share this link with your customer to collect payment.
            </Alert>

            <Typography level="body-xs" sx={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em', color: 'text.secondary', mb: 1 }}>
              Payment Link
            </Typography>
            <Box
              sx={{
                p: 2,
                borderRadius: 'sm',
                bgcolor: 'background.level1',
                border: '1px solid',
                borderColor: 'divider',
                wordBreak: 'break-all',
                fontFamily: 'code',
                fontSize: '0.8rem',
                color: 'text.primary',
                mb: 2,
              }}
            >
              {shareLink}
            </Box>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                variant="solid"
                sx={{ bgcolor: '#2569EC', '&:hover': { bgcolor: '#1E54BD' } }}
                onClick={() => navigator.clipboard.writeText(shareLink)}
              >
                Copy Link
              </Button>
              <Button
                variant="outlined"
                color="neutral"
                onClick={() => navigate(`/${clientId}/escrows`)}
              >
                View My Escrows
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box>
      <Typography level="h3" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
        New Escrow
      </Typography>
      <Typography level="body-sm" sx={{ color: 'text.secondary', mb: 3 }}>
        Create an escrow deposit request for your customer
      </Typography>

      <Card variant="plain" sx={{ border: '1px solid', borderColor: 'divider', maxWidth: 600 }}>
        <CardContent sx={{ p: 3 }}>
          {error && <Alert color="danger" variant="soft" sx={{ mb: 2 }}>{error}</Alert>}

          <form onSubmit={handleSubmit}>
            <FormControl sx={{ mb: 2 }}>
              <FormLabel sx={{ color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                Amount ($)
              </FormLabel>
              <Input
                type="number"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
                placeholder="0.00"
                required
                slotProps={{ input: { min: 0.01, step: 0.01 } }}
                sx={{ bgcolor: 'background.level1' }}
              />
            </FormControl>

            <FormControl sx={{ mb: 2 }}>
              <FormLabel sx={{ color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                Description
              </FormLabel>
              <Textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="e.g., HVAC installation - 123 Main St"
                required
                minRows={2}
                sx={{ bgcolor: 'background.level1' }}
              />
            </FormControl>

            <Divider sx={{ my: 2 }} />
            <Typography level="body-xs" sx={{ fontWeight: 600, textTransform: 'uppercase', color: 'text.tertiary', mb: 1.5 }}>
              Customer Details
            </Typography>

            <FormControl sx={{ mb: 2 }}>
              <FormLabel sx={{ color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                Customer Name
              </FormLabel>
              <Input
                value={form.payer_name}
                onChange={(e) => setForm({ ...form, payer_name: e.target.value })}
                placeholder="e.g., Robert Johnson"
                required
                sx={{ bgcolor: 'background.level1' }}
              />
            </FormControl>

            <FormControl sx={{ mb: 2 }}>
              <FormLabel sx={{ color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                Customer Email
              </FormLabel>
              <Input
                type="email"
                value={form.payer_email}
                onChange={(e) => setForm({ ...form, payer_email: e.target.value })}
                placeholder="customer@email.com"
                required
                sx={{ bgcolor: 'background.level1' }}
              />
            </FormControl>

            <FormControl sx={{ mb: 3 }}>
              <FormLabel sx={{ color: 'text.secondary', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                Due Date (Optional)
              </FormLabel>
              <Input
                type="date"
                value={form.due_date}
                onChange={(e) => setForm({ ...form, due_date: e.target.value })}
                sx={{ bgcolor: 'background.level1' }}
              />
            </FormControl>

            <Button
              type="submit"
              fullWidth
              loading={loading}
              sx={{ bgcolor: '#2569EC', fontWeight: 600, '&:hover': { bgcolor: '#1E54BD' } }}
            >
              Create Escrow & Generate Link
            </Button>
          </form>
        </CardContent>
      </Card>
    </Box>
  );
}
