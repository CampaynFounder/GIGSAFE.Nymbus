import Box from '@mui/joy/Box';
import Sheet from '@mui/joy/Sheet';
import Table from '@mui/joy/Table';
import Typography from '@mui/joy/Typography';
import { useQuery } from '@tanstack/react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../lib/api';
import StatusChip from '../../components/StatusChip';
import LoadingState from '../../components/LoadingState';
import EmptyState from '../../components/EmptyState';

export default function AdminEscrowList() {
  const { clientId } = useParams<{ clientId: string }>();
  const navigate = useNavigate();

  const { data, isLoading, error } = useQuery({
    queryKey: ['escrows', clientId],
    queryFn: () => api.tenants.getEscrows(clientId!),
    enabled: !!clientId,
  });

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography level="h3" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
          All Escrows
        </Typography>
        <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
          Full oversight of escrow activity across your institution
        </Typography>
      </Box>

      {isLoading && <LoadingState />}
      {error && <EmptyState title="Failed to load escrows" message={(error as Error).message} />}
      {data && data.escrows.length === 0 && (
        <EmptyState title="No escrows yet" message="Escrows created by members will appear here" />
      )}

      {data && data.escrows.length > 0 && (
        <Sheet variant="plain" sx={{ borderRadius: 'lg', overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
          <Box sx={{ overflowX: 'auto' }}>
            <Table hoverRow sx={{ minWidth: 600 }}>
              <thead>
                <tr>
                  <th>Description</th>
                  <th>Worker</th>
                  <th>Customer</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Due Date</th>
                </tr>
              </thead>
              <tbody>
                {data.escrows.map((escrow: any) => (
                  <tr
                    key={escrow.id}
                    onClick={() => navigate(`/${clientId}/escrows/${escrow.id}`)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td>
                      <Typography level="body-sm" sx={{ fontWeight: 500 }} noWrap>
                        {escrow.description}
                      </Typography>
                    </td>
                    <td>
                      <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                        {escrow.worker_name}
                      </Typography>
                    </td>
                    <td>
                      <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                        {escrow.payer_name}
                      </Typography>
                    </td>
                    <td>
                      <Typography level="body-sm" sx={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>
                        ${parseFloat(escrow.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </Typography>
                    </td>
                    <td>
                      <StatusChip status={escrow.status} />
                    </td>
                    <td>
                      <Typography level="body-sm" sx={{ color: 'text.tertiary' }}>
                        {escrow.due_date ? new Date(escrow.due_date).toLocaleDateString() : '—'}
                      </Typography>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Box>
        </Sheet>
      )}
    </Box>
  );
}
