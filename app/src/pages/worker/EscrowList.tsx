import Box from '@mui/joy/Box';
import Card from '@mui/joy/Card';
import Typography from '@mui/joy/Typography';
import Button from '@mui/joy/Button';
import Divider from '@mui/joy/Divider';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../lib/api';
import StatusChip from '../../components/StatusChip';
import LoadingState from '../../components/LoadingState';
import EmptyState from '../../components/EmptyState';

export default function EscrowList() {
  const { clientId } = useParams<{ clientId: string }>();
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ['escrows', clientId],
    queryFn: () => api.tenants.getEscrows(clientId!),
    enabled: !!clientId,
  });

  return (
    <Box>
      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', gap: 2, mb: 3 }}>
        <Box>
          <Typography level="h3" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
            My Escrows
          </Typography>
          <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
            All escrow deposits you've created
          </Typography>
        </Box>
        <Button
          sx={{ bgcolor: '#2569EC', fontWeight: 600, '&:hover': { bgcolor: '#1E54BD' } }}
          onClick={() => navigate(`/${clientId}/escrows/new`)}
        >
          + New Escrow
        </Button>
      </Box>

      {isLoading && <LoadingState />}
      {error && <EmptyState title="Failed to load escrows" message={(error as Error).message} />}
      {data && data.escrows.length === 0 && (
        <EmptyState title="No escrows yet" message="Create your first escrow to get started" />
      )}

      {data && data.escrows.length > 0 && (
        <Card variant="plain" sx={{ border: '1px solid', borderColor: 'divider', p: 0, overflow: 'hidden' }}>
          {data.escrows.map((escrow: any, idx: number) => (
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
                  <Typography level="body-sm" sx={{ fontWeight: 500, color: 'text.primary' }}>
                    {escrow.description}
                  </Typography>
                  <Typography level="body-xs" sx={{ color: 'text.tertiary', mt: 0.25 }}>
                    {escrow.payer_name} · {escrow.due_date ? new Date(escrow.due_date).toLocaleDateString() : 'No due date'}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
                  <Typography level="body-sm" sx={{ fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: 'text.primary' }}>
                    ${parseFloat(escrow.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </Typography>
                  <StatusChip status={escrow.status} />
                </Box>
              </Box>
              {idx < data.escrows.length - 1 && <Divider />}
            </Box>
          ))}
        </Card>
      )}
    </Box>
  );
}
