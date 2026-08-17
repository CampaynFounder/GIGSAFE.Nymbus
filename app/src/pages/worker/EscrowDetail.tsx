import Box from '@mui/joy/Box';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import Button from '@mui/joy/Button';
import Divider from '@mui/joy/Divider';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../lib/api';
import StatusChip from '../../components/StatusChip';
import LoadingState from '../../components/LoadingState';
import EmptyState from '../../components/EmptyState';

export default function EscrowDetail() {
  const { clientId, escrowId } = useParams<{ clientId: string; escrowId: string }>();
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ['escrow', clientId, escrowId],
    queryFn: () => api.tenants.getEscrow(clientId!, escrowId!),
    enabled: !!clientId && !!escrowId,
  });

  if (isLoading) return <LoadingState />;
  if (error) return <EmptyState title="Failed to load escrow" message={(error as Error).message} />;
  if (!data) return null;

  const { escrow, events, share_token } = data;
  const shareLink = share_token ? `${window.location.origin}/pay/${share_token}` : null;

  return (
    <Box>
      <Button
        variant="plain"
        color="neutral"
        size="sm"
        onClick={() => navigate(`/${clientId}/escrows`)}
        sx={{ mb: 2, px: 0 }}
      >
        ← Back to Escrows
      </Button>

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', gap: 2, mb: 3 }}>
        <Box>
          <Typography level="h3" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
            {escrow.description}
          </Typography>
          <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
            Created {new Date(escrow.created_at).toLocaleDateString()}
          </Typography>
        </Box>
        <StatusChip status={escrow.status} />
      </Box>

      {/* Amount Card */}
      <Card variant="plain" sx={{ border: '1px solid', borderColor: 'divider', mb: 3 }}>
        <CardContent sx={{ textAlign: 'center', py: 3 }}>
          <Typography level="body-xs" sx={{ color: 'text.tertiary', fontWeight: 600, textTransform: 'uppercase', mb: 0.5 }}>
            Escrow Amount
          </Typography>
          <Typography level="h2" sx={{ fontWeight: 700, color: 'text.primary', fontVariantNumeric: 'tabular-nums' }}>
            ${parseFloat(escrow.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </Typography>
        </CardContent>
      </Card>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
        {/* Details */}
        <Card variant="plain" sx={{ border: '1px solid', borderColor: 'divider' }}>
          <CardContent>
            <Typography level="title-sm" sx={{ fontWeight: 600, mb: 2 }}>
              Details
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
              <Typography level="body-sm" sx={{ color: 'text.secondary' }}>Customer</Typography>
              <Typography level="body-sm" sx={{ fontWeight: 500 }}>{escrow.payer_name}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
              <Typography level="body-sm" sx={{ color: 'text.secondary' }}>Email</Typography>
              <Typography level="body-sm" sx={{ fontWeight: 500 }}>{escrow.payer_email}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5 }}>
              <Typography level="body-sm" sx={{ color: 'text.secondary' }}>Due Date</Typography>
              <Typography level="body-sm" sx={{ fontWeight: 500 }}>
                {escrow.due_date ? new Date(escrow.due_date).toLocaleDateString() : '—'}
              </Typography>
            </Box>

            {shareLink && escrow.status !== 'released' && (
              <>
                <Divider sx={{ my: 2 }} />
                <Typography level="body-xs" sx={{ fontWeight: 600, textTransform: 'uppercase', color: 'text.tertiary', mb: 1 }}>
                  Payment Link
                </Typography>
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 'sm',
                    bgcolor: 'background.level1',
                    fontSize: '0.75rem',
                    fontFamily: 'code',
                    color: 'text.secondary',
                    wordBreak: 'break-all',
                    mb: 1,
                  }}
                >
                  {shareLink}
                </Box>
                <Button
                  size="sm"
                  variant="outlined"
                  color="neutral"
                  fullWidth
                  onClick={() => navigator.clipboard.writeText(shareLink)}
                >
                  Copy Link
                </Button>
              </>
            )}
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card variant="plain" sx={{ border: '1px solid', borderColor: 'divider' }}>
          <CardContent>
            <Typography level="title-sm" sx={{ fontWeight: 600, mb: 2 }}>
              Activity Timeline
            </Typography>
            {events.length === 0 ? (
              <Typography level="body-sm" sx={{ color: 'text.tertiary' }}>
                No activity yet.
              </Typography>
            ) : (
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {events.map((event: any) => (
                  <Box key={event.id} sx={{ display: 'flex', gap: 1.5 }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        bgcolor: '#2569EC',
                        mt: 0.75,
                        flexShrink: 0,
                      }}
                    />
                    <Box>
                      <Typography level="body-sm" sx={{ fontWeight: 500 }}>
                        {event.old_status ? `${event.old_status} → ${event.new_status}` : event.new_status}
                      </Typography>
                      {event.metadata?.note && (
                        <Typography level="body-xs" sx={{ color: 'text.secondary' }}>
                          {event.metadata.note}
                        </Typography>
                      )}
                      <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>
                        {new Date(event.created_at).toLocaleString()}
                      </Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
}
