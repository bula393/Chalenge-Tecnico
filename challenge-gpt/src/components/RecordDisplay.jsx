import EmojiEventsRoundedIcon from '@mui/icons-material/EmojiEventsRounded'
import LocalFireDepartmentRoundedIcon from '@mui/icons-material/LocalFireDepartmentRounded'
import { alpha, Box, Stack, Typography } from '@mui/material'

export function RecordDisplay({ record, clicks, phase }) {
  const isPlaying = phase === 'playing'
  const isFinished = phase === 'finished'

  return (
    <Stack
      direction={{ xs: 'column', sm: 'row' }}
      spacing={2}
      sx={{ width: '100%' }}
      alignItems="stretch"
      justifyContent="center"
    >
      <Box
        sx={{
          flex: 1,
          p: 2.5,
          borderRadius: 4,
          bgcolor: alpha('#fff', 0.56),
          border: '1px solid rgba(23, 50, 45, 0.08)',
        }}
      >
        <Stack spacing={0.75} alignItems="center">
          <EmojiEventsRoundedIcon sx={{ color: 'secondary.main', fontSize: 30 }} />
          <Typography variant="overline" color="text.secondary" letterSpacing="0.22em">
            Récord actual
          </Typography>
          <Typography variant="h3">{record}</Typography>
          <Typography color="text.secondary">guardado en localStorage</Typography>
        </Stack>
      </Box>

      <Box
        sx={{
          flex: 1,
          p: 2.5,
          borderRadius: 4,
          bgcolor: isPlaying || isFinished ? alpha('#0f766e', 0.08) : alpha('#fff', 0.56),
          border: '1px solid rgba(23, 50, 45, 0.08)',
        }}
      >
        <Stack spacing={0.75} alignItems="center">
          <LocalFireDepartmentRoundedIcon sx={{ color: 'primary.main', fontSize: 30 }} />
          <Typography variant="overline" color="text.secondary" letterSpacing="0.22em">
            Intento actual
          </Typography>
          <Typography variant="h3">{clicks}</Typography>
          <Typography color="text.secondary">
            {isPlaying ? 'sigue sumando' : 'se reinicia al empezar'}
          </Typography>
        </Stack>
      </Box>
    </Stack>
  )
}