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

export default function WorkerDashboard() {
  const navigate = useNavigate();
  const { clientId } = useParams<{ clientId: string }>();

  const { data: metricsData, isLoading: metricsLoading } = useQuery({
    queryKey: ['metrics', clientId],
    queryFn: () => api.tenants.getMetrics(clientId!),
    enabled: !!clientId,
  });

  const { data: escrowsData, isLoading: escrowsLoading } = useQuery({
    queryKey: ['escrows', clientId],
    queryFn: () => api.tenants.getEscrows(clientId!),
    enabled: !!clientId,
  });

  const metrics = metricsData?.metrics;
  const recentEscrows = (escrowsData?.escrows || []).slice(0, 5);

  return (
    <Box>
      {/* Page Header */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          gap: 2,
          mb: 3,
        }}
      >
        <Box>
          <Typography level="h3" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
            My Escrow Dashboard
          </Typography>
          <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
            Track your escrow deposits and get paid securely
          </Typography>
        </Box>
        <Button
          sx={{
            bgcolor: '#2569EC',
            fontWeight: 600,
            flexShrink: 0,
            width: { xs: '100%', sm: 'auto' },
            '&:hover': { bgcolor: '#1E54BD' },
          }}
          onClick={() => navigate(`/${clientId}/escrows/new`)}
        >
          + New Escrow
        </Button>
      </Box>

      {/* Metrics */}
      {metricsLoading ? (
        <LoadingState />
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
            gap: 2,
            mb: 4,
          }}
        >
          {[
            { label: 'Total in Escrow', value: `$${parseFloat(metrics?.total_in_escrow || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, sublabel: 'Across all active' },
            { label: 'Pending', value: metrics?.pending_count ?? 0, sublabel: 'Awaiting funding' },
            { label: 'Released (30d)', value: `$${parseFloat(metrics?.released_this_month || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, sublabel: 'Paid out to you' },
          ].map((metric) => (
            <Card key={metric.label} variant="plain" sx={{ border: '1px solid', borderColor: 'divider' }}>
              <CardContent>
                <Typography level="body-xs" sx={{ color: 'text.secondary', fontWeight: 600, letterSpacing: '0.025em', textTransform: 'uppercase', mb: 0.5 }}>
                  {metric.label}
                </Typography>
                <Typography level="h3" sx={{ color: 'text.primary', fontWeight: 700, fontVariantNumeric: 'tabular-nums', mb: 0.25 }}>
                  {metric.value}
                </Typography>
                <Typography level="body-xs" sx={{ color: 'text.tertiary' }}>
                  {metric.sublabel}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Recent Escrows */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography level="title-md" sx={{ fontWeight: 600, color: 'text.primary' }}>
          Recent Escrows
        </Typography>
        <Button variant="plain" size="sm" onClick={() => navigate(`/${clientId}/escrows`)}>
          View All
        </Button>
      </Box>

      {escrowsLoading && <LoadingState />}
      {!escrowsLoading && recentEscrows.length === 0 && (
        <EmptyState title="No escrows yet" message="Create your first escrow to get started" />
      )}

      {recentEscrows.length > 0 && (
        <Card variant="plain" sx={{ border: '1px solid', borderColor: 'divider', p: 0, overflow: 'hidden' }}>
          {recentEscrows.map((escrow: any, idx: number) => (
            <Box key={escrow.id}>
              <Box
                sx={{
                  px: { xs: 2, md: 2.5 },
                  py: 2,
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: { xs: 'flex-start', sm: 'center' },
                  justifyContent: 'space-between',
                  gap: { xs: 1, sm: 0 },
                  cursor: 'pointer',
                  transition: 'background-color 0.15s ease',
                  '&:hover': { bgcolor: 'background.level1' },
                }}
                onClick={() => navigate(`/${clientId}/escrows/${escrow.id}`)}
              >
                <Box sx={{ minWidth: 0, flex: 1 }}>
                  <Typography level="body-sm" sx={{ fontWeight: 500, color: 'text.primary' }} noWrap>
                    {escrow.description}
                  </Typography>
                  <Typography level="body-xs" sx={{ color: 'text.tertiary', mt: 0.25 }}>
                    {escrow.due_date ? `Due: ${new Date(escrow.due_date).toLocaleDateString()}` : 'No due date'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
                  <Typography level="body-sm" sx={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: 'text.primary' }}>
                    ${parseFloat(escrow.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </Typography>
                  <StatusChip status={escrow.status} />
                </Box>
              </Box>
              {idx < recentEscrows.length - 1 && <Divider />}
            </Box>
          ))}
        </Card>
      )}
    </Box>
  );
}
