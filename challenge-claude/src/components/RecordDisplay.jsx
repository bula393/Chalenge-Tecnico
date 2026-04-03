import { Box, Typography, Chip } from '@mui/material'
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents'

export function RecordDisplay({ record }) {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
      <Typography variant="subtitle2" color="text.secondary" letterSpacing={1} textTransform="uppercase">
        Récord actual
      </Typography>
      <Chip
        icon={<EmojiEventsIcon sx={{ color: 'warning.main !important' }} />}
        label={
          <Typography variant="h6" fontWeight="bold">
            {record} clicks
          </Typography>
        }
        variant="outlined"
        sx={{ px: 1, py: 2.5, borderColor: 'warning.main', color: 'warning.dark', fontSize: '1rem' }}
      />
    </Box>
  )
}
