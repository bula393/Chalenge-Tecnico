import { Typography, Box } from '@mui/material'
import AccessTimeIcon from '@mui/icons-material/AccessTime'

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export function Timer({ timeLeft, active }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        px: 3,
        py: 1.5,
        borderRadius: 3,
        border: '2px solid',
        borderColor: active ? 'primary.main' : 'grey.400',
        bgcolor: active ? 'primary.light' : 'grey.100',
        transition: 'all 0.4s ease',
      }}
    >
      <AccessTimeIcon sx={{ color: active ? 'primary.main' : 'grey.500', fontSize: 32 }} />
      <Typography
        variant="h3"
        fontFamily="monospace"
        fontWeight="bold"
        sx={{ color: active ? 'primary.dark' : 'grey.600', letterSpacing: 4 }}
      >
        {formatTime(timeLeft)}
      </Typography>
    </Box>
  )
}
