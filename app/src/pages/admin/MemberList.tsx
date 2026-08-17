import Box from '@mui/joy/Box';
import Sheet from '@mui/joy/Sheet';
import Table from '@mui/joy/Table';
import Typography from '@mui/joy/Typography';
import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { api } from '../../lib/api';
import LoadingState from '../../components/LoadingState';
import EmptyState from '../../components/EmptyState';

export default function MemberList() {
  const { clientId } = useParams<{ clientId: string }>();

  const { data, isLoading, error } = useQuery({
    queryKey: ['members', clientId],
    queryFn: () => api.tenants.getMembers(clientId!),
    enabled: !!clientId,
  });

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography level="h3" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
          Members
        </Typography>
        <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
          Gig workers enrolled in your escrow program
        </Typography>
      </Box>

      {isLoading && <LoadingState />}
      {error && <EmptyState title="Failed to load members" message={(error as Error).message} />}
      {data && data.members.length === 0 && (
        <EmptyState title="No members yet" message="Workers will appear here once they join" />
      )}

      {data && data.members.length > 0 && (
        <Sheet variant="plain" sx={{ borderRadius: 'lg', overflow: 'hidden', border: '1px solid', borderColor: 'divider' }}>
          <Box sx={{ overflowX: 'auto' }}>
            <Table hoverRow sx={{ minWidth: 500 }}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Active Escrows</th>
                  <th>Total Volume</th>
                  <th>Joined</th>
                </tr>
              </thead>
              <tbody>
                {data.members.map((member: any) => (
                  <tr key={member.id}>
                    <td>
                      <Typography level="body-sm" sx={{ fontWeight: 500 }}>
                        {member.name}
                      </Typography>
                    </td>
                    <td>
                      <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                        {member.email}
                      </Typography>
                    </td>
                    <td>
                      <Typography level="body-sm" sx={{ fontVariantNumeric: 'tabular-nums' }}>
                        {member.active_escrows}
                      </Typography>
                    </td>
                    <td>
                      <Typography level="body-sm" sx={{ fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>
                        ${parseFloat(member.total_volume).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </Typography>
                    </td>
                    <td>
                      <Typography level="body-sm" sx={{ color: 'text.tertiary' }}>
                        {new Date(member.created_at).toLocaleDateString()}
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
