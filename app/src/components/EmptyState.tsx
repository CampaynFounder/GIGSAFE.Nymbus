import Box from '@mui/joy/Box';
import Typography from '@mui/joy/Typography';

export default function EmptyState({ title, message }: { title: string; message?: string }) {
  return (
    <Box sx={{ textAlign: 'center', py: 6 }}>
      <Typography level="title-md" sx={{ color: 'text.secondary', mb: 0.5 }}>
        {title}
      </Typography>
      {message && (
        <Typography level="body-sm" sx={{ color: 'text.tertiary' }}>
          {message}
        </Typography>
      )}
    </Box>
  );
}
