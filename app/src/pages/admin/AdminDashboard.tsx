import Box from '@mui/joy/Box';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { api } from '../../lib/api';
import { useAuthStore } from '../../store/authStore';
import LoadingState from '../../components/LoadingState';

export default function AdminDashboard() {
  const { clientId } = useParams<{ clientId: string }>();
  const { user } = useAuthStore();

  const { data, isLoading } = useQuery({
    queryKey: ['metrics', clientId],
    queryFn: () => api.tenants.getMetrics(clientId!),
    enabled: !!clientId,
  });

  const metrics = data?.metrics;
  const tenantName = user?.tenant_name || 'Institution';

  const metricCards = [
    { label: 'Escrow Volume', value: `$${parseFloat(metrics?.total_volume || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, sublabel: 'Total deposited' },
    { label: 'Active Escrows', value: metrics?.active_escrows ?? 0, sublabel: 'Currently open' },
    { label: 'Members', value: metrics?.member_count ?? 0, sublabel: 'Enrolled workers' },
    { label: 'Funding Rate', value: `${metrics?.funding_rate ?? 0}%`, sublabel: 'Escrows funded' },
    { label: 'Dispute Rate', value: `${metrics?.dispute_rate ?? 0}%`, sublabel: 'Of total escrows' },
    { label: 'Avg Escrow', value: `$${parseFloat(metrics?.avg_escrow_size || 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}`, sublabel: 'Per transaction' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography level="h3" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
          {tenantName} — Admin Dashboard
        </Typography>
        <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
          Escrow program oversight and member activity
        </Typography>
      </Box>

      {isLoading ? (
        <LoadingState />
      ) : (
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 2,
          }}
        >
          {metricCards.map((metric) => (
            <Card key={metric.label} variant="plain" sx={{ border: '1px solid', borderColor: 'divider' }}>
              <CardContent>
                <Typography level="body-xs" sx={{ color: 'text.secondary', fontWeight: 600, letterSpacing: '0.025em', textTransform: 'uppercase', mb: 0.5 }}>
                  {metric.label}
                </Typography>
                <Typography level="h4" sx={{ color: 'text.primary', fontWeight: 700, fontVariantNumeric: 'tabular-nums', mb: 0.25 }}>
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
    </Box>
  );
}
