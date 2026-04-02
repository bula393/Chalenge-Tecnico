import { Box, Typography, Fade } from '@mui/material'

const messageColors = {
  Preparados: '#f57c00',
  Listos: '#1976d2',
  Ya: '#2e7d32',
}

export function CountdownOverlay({ message }) {
  return (
    <Box
      sx={{
        position: 'fixed',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'rgba(0, 0, 0, 0.55)',
        zIndex: 1300,
        pointerEvents: 'none',
      }}
    >
      <Fade in={Boolean(message)} timeout={300}>
        <Typography
          variant="h1"
          fontWeight="bold"
          sx={{
            color: message ? messageColors[message] ?? 'white' : 'white',
            textShadow: '0 4px 20px rgba(0,0,0,0.6)',
            fontSize: { xs: '4rem', sm: '7rem' },
            userSelect: 'none',
          }}
        >
          {message}
        </Typography>
      </Fade>
    </Box>
  )
}
