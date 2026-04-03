import { alpha, Box, Typography } from '@mui/material'

const messageStyles = {
  Preparados: {
    color: '#f97316',
    glow: 'rgba(249, 115, 22, 0.32)',
  },
  Listos: {
    color: '#0f766e',
    glow: 'rgba(15, 118, 110, 0.3)',
  },
  Ya: {
    color: '#1d4ed8',
    glow: 'rgba(29, 78, 216, 0.3)',
  },
}

export function CountdownOverlay({ message }) {
  const styles = messageStyles[message] ?? messageStyles.Preparados

  return (
    <Box
      role="status"
      aria-live="assertive"
      sx={{
        position: 'fixed',
        inset: 0,
        zIndex: 1400,
        display: 'grid',
        placeItems: 'center',
        px: 3,
        backgroundColor: alpha('#17322d', 0.52),
        backdropFilter: 'blur(10px)',
      }}
    >
      <Typography
        key={message}
        variant="h1"
        sx={{
          fontSize: { xs: '4.5rem', sm: '7rem' },
          color: styles.color,
          textAlign: 'center',
          textShadow: `0 0 36px ${styles.glow}`,
          animation: 'countdown-pop 900ms ease both',
          '@keyframes countdown-pop': {
            '0%': {
              opacity: 0,
              transform: 'scale(0.72)',
            },
            '20%': {
              opacity: 1,
            },
            '100%': {
              opacity: 1,
              transform: 'scale(1)',
            },
          },
        }}
      >
        {message}
      </Typography>
    </Box>
  )
}