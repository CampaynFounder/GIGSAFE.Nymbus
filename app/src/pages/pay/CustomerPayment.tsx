import { useState, useEffect } from 'react';
import Box from '@mui/joy/Box';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import Button from '@mui/joy/Button';
import Chip from '@mui/joy/Chip';
import Divider from '@mui/joy/Divider';
import Alert from '@mui/joy/Alert';
import Textarea from '@mui/joy/Textarea';
import CircularProgress from '@mui/joy/CircularProgress';
import { useParams } from 'react-router-dom';
import { api } from '../../lib/api';

const statusColor = (status: string) => {
  switch (status) {
    case 'funded': return 'success' as const;
    case 'pending': return 'warning' as const;
    case 'released': return 'primary' as const;
    case 'disputed': return 'danger' as const;
    default: return 'neutral' as const;
  }
};

export default function CustomerPayment() {
  const { token } = useParams<{ token: string }>();
  const [escrow, setEscrow] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [actionDone, setActionDone] = useState('');
  const [disputeNote, setDisputeNote] = useState('');
  const [showDispute, setShowDispute] = useState(false);

  useEffect(() => {
    if (!token) return;
    api.pay.getEscrow(token)
      .then((data) => setEscrow(data.escrow))
      .catch((err) => setError(err.message || 'Invalid or expired link'))
      .finally(() => setLoading(false));
  }, [token]);

  const handleAction = async (action: 'fund' | 'confirm' | 'dispute') => {
    if (!token) return;
    setActionLoading(true);
    try {
      const result = await api.pay.action(token, action, action === 'dispute' ? disputeNote : undefined);
      setEscrow({ ...escrow, status: result.new_status });
      setActionDone(action);
    } catch (err: any) {
      setError(err.message || 'Action failed');
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.body' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error && !escrow) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.body', p: 2 }}>
        <Card variant="plain" sx={{ maxWidth: 400, border: '1px solid', borderColor: 'divider' }}>
          <CardContent sx={{ p: 4, textAlign: 'center' }}>
            <Typography level="h4" sx={{ fontWeight: 700, color: 'text.primary', mb: 2 }}>
              Link Invalid
            </Typography>
            <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
              {error}
            </Typography>
          </CardContent>
        </Card>
      </Box>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.body', p: 2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Card variant="plain" sx={{ width: '100%', maxWidth: 480, border: '1px solid', borderColor: 'divider' }}>
        <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography level="body-xs" sx={{ color: 'text.tertiary', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {escrow.tenant_name} × GIGSAFE
            </Typography>
            <Typography level="h4" sx={{ fontWeight: 700, color: 'text.primary', mt: 1 }}>
              Payment Request
            </Typography>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* Escrow Details */}
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography level="body-sm" sx={{ color: 'text.secondary' }}>Status</Typography>
              <Chip size="sm" variant="soft" color={statusColor(escrow.status)} sx={{ fontWeight: 500 }}>
                {escrow.status}
              </Chip>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
              <Typography level="body-sm" sx={{ color: 'text.secondary' }}>From</Typography>
              <Typography level="body-sm" sx={{ fontWeight: 500, color: 'text.primary' }}>{escrow.worker_name}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
              <Typography level="body-sm" sx={{ color: 'text.secondary' }}>For</Typography>
              <Typography level="body-sm" sx={{ fontWeight: 500, color: 'text.primary', textAlign: 'right', maxWidth: '60%' }}>
                {escrow.description}
              </Typography>
            </Box>
            {escrow.due_date && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
                <Typography level="body-sm" sx={{ color: 'text.secondary' }}>Due</Typography>
                <Typography level="body-sm" sx={{ fontWeight: 500, color: 'text.primary' }}>
                  {new Date(escrow.due_date).toLocaleDateString()}
                </Typography>
              </Box>
            )}
          </Box>

          {/* Amount */}
          <Box sx={{ textAlign: 'center', py: 3, bgcolor: 'background.level1', borderRadius: 'md', mb: 3 }}>
            <Typography level="body-xs" sx={{ color: 'text.tertiary', fontWeight: 600, textTransform: 'uppercase', mb: 0.5 }}>
              Refundable Deposit
            </Typography>
            <Typography level="h2" sx={{ fontWeight: 700, color: 'text.primary', fontVariantNumeric: 'tabular-nums' }}>
              ${parseFloat(escrow.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </Typography>
          </Box>

          {/* Action Buttons */}
          {actionDone && (
            <Alert color="success" variant="soft" sx={{ mb: 2 }}>
              {actionDone === 'fund' && 'Payment submitted. Funds are now in escrow.'}
              {actionDone === 'confirm' && 'Work confirmed complete. Funds released to worker.'}
              {actionDone === 'dispute' && 'Dispute raised. The institution will review.'}
            </Alert>
          )}

          {error && escrow && <Alert color="danger" variant="soft" sx={{ mb: 2 }}>{error}</Alert>}

          {!actionDone && escrow.status === 'pending' && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Button
                fullWidth
                loading={actionLoading}
                onClick={() => handleAction('fund')}
                sx={{ bgcolor: '#08874A', fontWeight: 600, '&:hover': { bgcolor: '#06704d' } }}
              >
                Pay Refundable Deposit
              </Button>
              <Button
                fullWidth
                variant="outlined"
                color="danger"
                onClick={() => setShowDispute(true)}
              >
                Raise an Issue
              </Button>
            </Box>
          )}

          {!actionDone && escrow.status === 'funded' && (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Button
                fullWidth
                loading={actionLoading}
                onClick={() => handleAction('confirm')}
                sx={{ bgcolor: '#08874A', fontWeight: 600, '&:hover': { bgcolor: '#06704d' } }}
              >
                Work Complete — Release Funds
              </Button>
              <Button
                fullWidth
                variant="outlined"
                color="danger"
                onClick={() => setShowDispute(true)}
              >
                Raise an Issue
              </Button>
            </Box>
          )}

          {showDispute && !actionDone && (
            <Box sx={{ mt: 2 }}>
              <Textarea
                placeholder="Describe the issue..."
                value={disputeNote}
                onChange={(e) => setDisputeNote(e.target.value)}
                minRows={2}
                sx={{ mb: 1.5, bgcolor: 'background.level1' }}
              />
              <Button
                fullWidth
                color="danger"
                loading={actionLoading}
                onClick={() => handleAction('dispute')}
              >
                Submit Dispute
              </Button>
            </Box>
          )}

          {/* Footer */}
          <Divider sx={{ mt: 3, mb: 2 }} />
          <Typography level="body-xs" sx={{ color: 'text.tertiary', textAlign: 'center' }}>
            Secured by {escrow.tenant_name} • Powered by GIGSAFE
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
}
