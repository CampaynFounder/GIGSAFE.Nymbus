import Box from '@mui/joy/Box';
import CircularProgress from '@mui/joy/CircularProgress';

export default function LoadingState() {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
      <CircularProgress size="md" />
    </Box>
  );
}
