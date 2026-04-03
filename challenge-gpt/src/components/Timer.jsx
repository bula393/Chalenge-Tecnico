import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded'
import { alpha, Box, Stack, Typography } from '@mui/material'

function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60)
  const remainingSeconds = seconds % 60

  return `${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`
}

export function Timer({ timeLeft, isRunning }) {
  return (
    <Box
      sx={{
        width: '100%',
        p: { xs: 2.5, sm: 3 },
        borderRadius: 4,
        border: '1px solid',
        borderColor: isRunning ? alpha('#0f766e', 0.18) : alpha('#17322d', 0.08),
        bgcolor: isRunning ? alpha('#0f766e', 0.08) : alpha('#fff', 0.52),
        boxShadow: isRunning ? 'inset 0 0 0 1px rgba(15, 118, 110, 0.06)' : 'none',
      }}
    >
      <Stack spacing={1} alignItems="center">
        <Stack direction="row" spacing={1} alignItems="center" color={isRunning ? 'primary.main' : 'text.secondary'}>
          <AccessTimeRoundedIcon />
          <Typography variant="overline" letterSpacing="0.24em">
            {isRunning ? 'Tiempo restante' : 'Cronómetro inactivo'}
          </Typography>
        </Stack>

        <Typography
          variant="h1"
          sx={{
            fontSize: { xs: '3.2rem', sm: '4.2rem' },
            lineHeight: 1,
            color: isRunning ? 'primary.dark' : 'text.primary',
          }}
        >
          {formatTime(timeLeft)}
        </Typography>
      </Stack>
    </Box>
  )
}