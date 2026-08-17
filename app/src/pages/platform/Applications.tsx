import { useState } from 'react';
import Box from '@mui/joy/Box';
import Card from '@mui/joy/Card';
import CardContent from '@mui/joy/CardContent';
import Typography from '@mui/joy/Typography';
import Button from '@mui/joy/Button';
import Chip from '@mui/joy/Chip';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../../lib/api';
import LoadingState from '../../components/LoadingState';
import EmptyState from '../../components/EmptyState';

export default function Applications() {
  const queryClient = useQueryClient();
  const [processingId, setProcessingId] = useState<string | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ['applications'],
    queryFn: () => api.platform.getApplications(),
  });

  const decideMutation = useMutation({
    mutationFn: ({ tenantId, decision }: { tenantId: string; decision: 'approved' | 'rejected' }) =>
      api.platform.decideTenant(tenantId, decision),
    onMutate: ({ tenantId }) => setProcessingId(tenantId),
    onSettled: () => {
      setProcessingId(null);
      queryClient.invalidateQueries({ queryKey: ['applications'] });
      queryClient.invalidateQueries({ queryKey: ['tenants'] });
    },
  });

  const pendingTenants = data?.pending_tenants || [];

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography level="h3" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.5 }}>
          FI Applications
        </Typography>
        <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
          Review and approve financial institutions requesting to onboard
        </Typography>
      </Box>

      {isLoading && <LoadingState />}
      {error && <EmptyState title="Failed to load applications" message={(error as Error).message} />}
      {data && pendingTenants.length === 0 && (
        <EmptyState title="No pending applications" message="New FI applications will appear here for review" />
      )}

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {pendingTenants.map((tenant: any) => (
          <Card key={tenant.id} variant="plain" sx={{ border: '1px solid', borderColor: 'divider' }}>
            <CardContent>
              <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', gap: 2 }}>
                <Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                    <Typography level="title-md" sx={{ fontWeight: 700 }}>
                      {tenant.name}
                    </Typography>
                    <Chip size="sm" variant="soft" color="warning">
                      pending review
                    </Chip>
                  </Box>
                  <Typography level="body-sm" sx={{ color: 'text.secondary' }}>
                    Applicant: {tenant.admin_name} ({tenant.admin_email})
                  </Typography>
                  <Typography level="body-xs" sx={{ color: 'text.tertiary', mt: 0.5 }}>
                    Client ID: {tenant.client_id} · Applied {new Date(tenant.created_at).toLocaleDateString()}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                  <Button
                    size="sm"
                    color="success"
                    loading={processingId === tenant.id}
                    onClick={() => decideMutation.mutate({ tenantId: tenant.id, decision: 'approved' })}
                  >
                    Approve
                  </Button>
                  <Button
                    size="sm"
                    variant="outlined"
                    color="danger"
                    loading={processingId === tenant.id}
                    onClick={() => decideMutation.mutate({ tenantId: tenant.id, decision: 'rejected' })}
                  >
                    Reject
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
