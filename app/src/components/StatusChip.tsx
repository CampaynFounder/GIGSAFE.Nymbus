import Chip from '@mui/joy/Chip';

export function statusColor(status: string) {
  switch (status) {
    case 'funded': return 'success' as const;
    case 'pending': return 'warning' as const;
    case 'released': return 'primary' as const;
    case 'disputed': return 'danger' as const;
    case 'expired': return 'neutral' as const;
    default: return 'neutral' as const;
  }
}

export default function StatusChip({ status }: { status: string }) {
  return (
    <Chip size="sm" variant="soft" color={statusColor(status)} sx={{ fontWeight: 500, fontSize: '0.75rem' }}>
      {status}
    </Chip>
  );
}
