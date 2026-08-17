import Box from '@mui/joy/Box';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import Table from '@mui/joy/Table';
import Sheet from '@mui/joy/Sheet';
import Chip from '@mui/joy/Chip';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { api } from '../../lib/api';
import LoadingState from '../../components/LoadingState';
import EmptyState from '../../components/EmptyState';

export default function PlatformDashboard() {
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ['tenants'],
    queryFn: () => api.platform.getTenants(),
  });

  const tenants = data?.tenants || [];
  const approvedTenants = tenants.filter((t: any) => t.status === 'approved');

  const totals = approvedTenants.reduce(
    (acc: any, t: any) => ({
      volume: acc.volume + parseFloat(t.total_volume || 0),
      members: acc.members + parseInt(t.member_count || 0),
      escrows: acc.escrows + parseInt(t.active_escrows || 0),
    }),
    { volume: 0, members: 0, escrows: 0 }
  );

  const metricCards = [
    { label: 'Active FIs', value: approvedTenants.length, sublabel: 'Financial institutions' },
    { label: 'Total Volume', value: `$${totals.volume.toLocaleString('en-US', { minimumFractionDigits: 2 })}`, sublabel: 'All-time escrow' },
    { label: 'Total Members', value: totals.members, sublabel: 'Across all tenants' },
    { label: 'Active Escrows', value: totals.escrows, sublabel: 'Currently open' },
  ];

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography level="h3" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
          Platform Overview
        </Typography>
        <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
          Monitor all financial institutions and escrow activity
        </Typography>
      </Box>

      {isLoading && <LoadingState />}
      {error && <EmptyState title="Failed to load platform data" message={(error as Error).message} />}

      {data && (
        <>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
              gap: 2,
              mb: 4,
            }}
          >
            {metricCards.map((metric) => (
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

          <Box sx={{ mb: 2 }}>
            <Typography level="title-md" sx={{ fontWeight: 600, color: 'text.primary' }}>
              Financial Institutions
            </Typography>
          </Box>

          {tenants.length === 0 ? (
            <EmptyState title="No institutions yet" message="FIs will appear here once they register" />
          ) : (
            <Sheet variant="plain" sx={{ borderRadius: 'lg', overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
              <Box sx={{ overflowX: 'auto' }}>
                <Table hoverRow sx={{ minWidth: 500 }}>
                  <thead>
                    <tr>
                      <th>Institution</th>
                      <th>Members</th>
                      <th>Active Escrows</th>
                      <th>Volume</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {tenants.map((tenant: any) => (
                      <tr
                        key={tenant.client_id}
                        onClick={() => tenant.status === 'approved' && navigate(`/${tenant.client_id}/admin`)}
                        style={{ cursor: tenant.status === 'approved' ? 'pointer' : 'default' }}
                      >
                        <td>
                          <Typography level="body-sm" sx={{ fontWeight: 500 }}>
                            {tenant.name}
                          </Typography>
                        </td>
                        <td>
                          <Typography level="body-sm" sx={{ fontVariantNumeric: 'tabular-nums' }}>
                            {tenant.member_count}
                          </Typography>
                        </td>
                        <td>
                          <Typography level="body-sm" sx={{ fontVariantNumeric: 'tabular-nums' }}>
                            {tenant.active_escrows}
                          </Typography>
                        </td>
                        <td>
                          <Typography level="body-sm" sx={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>
                            ${parseFloat(tenant.total_volume).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                          </Typography>
                        </td>
                        <td>
                          <Chip
                            size="sm"
                            variant="soft"
                            color={tenant.status === 'approved' ? 'success' : tenant.status === 'pending' ? 'warning' : 'danger'}
                            sx={{ fontWeight: 500, fontSize: '0.75rem' }}
                          >
                            {tenant.status}
                          </Chip>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Box>
            </Sheet>
          )}
        </>
      )}
    </Box>
  );
}
