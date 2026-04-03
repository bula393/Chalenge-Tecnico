import AdsClickRoundedIcon from '@mui/icons-material/AdsClickRounded'
import ReplayRoundedIcon from '@mui/icons-material/ReplayRounded'
import { Button, Stack, Typography } from '@mui/material'

function getButtonCopy(phase) {
  if (phase === 'playing') {
    return {
      title: 'Seguí clickeando',
      subtitle: 'cada click suma',
      icon: <AdsClickRoundedIcon sx={{ fontSize: 40 }} />,
    }
  }

  if (phase === 'finished') {
    return {
      title: 'Play again',
      subtitle: 'intentá romper tu récord',
      icon: <ReplayRoundedIcon sx={{ fontSize: 34 }} />,
    }
  }

  return {
    title: 'Click me',
    subtitle: 'comenzar desafío',
    icon: <AdsClickRoundedIcon sx={{ fontSize: 34 }} />,
  }
}

export function ClickerButton({ phase, clicks, onPress }) {
  const isCountdown = phase === 'countdown'
  const isPlaying = phase === 'playing'
  const copy = getButtonCopy(phase)

  return (
    <Button
      onClick={onPress}
      disabled={isCountdown}
      variant="contained"
      aria-label={isPlaying ? 'Registrar click' : 'Iniciar partida'}
      sx={{
        width: { xs: 220, sm: 256 },
        height: { xs: 220, sm: 256 },
        borderRadius: '50%',
        px: 4,
        textAlign: 'center',
        color: '#fffaf3',
        background: isPlaying
          ? 'linear-gradient(180deg, #0f766e 0%, #115e59 100%)'
          : 'linear-gradient(180deg, #f97316 0%, #ea580c 100%)',
        boxShadow: isPlaying
          ? '0 0 0 14px rgba(15, 118, 110, 0.12), 0 20px 38px rgba(15, 118, 110, 0.24)'
          : '0 0 0 14px rgba(249, 115, 22, 0.12), 0 20px 38px rgba(249, 115, 22, 0.22)',
        transition: 'transform 150ms ease, box-shadow 180ms ease, filter 180ms ease',
        '&:hover': {
          transform: isCountdown ? 'none' : 'translateY(-2px) scale(1.01)',
          boxShadow: isPlaying
            ? '0 0 0 16px rgba(15, 118, 110, 0.12), 0 24px 44px rgba(15, 118, 110, 0.26)'
            : '0 0 0 16px rgba(249, 115, 22, 0.13), 0 24px 44px rgba(249, 115, 22, 0.24)',
        },
        '&:active': {
          transform: 'scale(0.98)',
        },
        '&.Mui-disabled': {
          color: '#fffaf3',
          background: 'linear-gradient(180deg, #9ca3af 0%, #6b7280 100%)',
        },
      }}
    >
      <Stack spacing={1.25} alignItems="center">
        {isPlaying ? (
          <>
            {copy.icon}
            <Typography variant="h1" sx={{ fontSize: { xs: '4rem', sm: '4.8rem' }, lineHeight: 0.9 }}>
              {clicks}
            </Typography>
            <Typography sx={{ opacity: 0.9 }}>clicks</Typography>
          </>
        ) : (
          <>
            {copy.icon}
            <Typography variant="h3" sx={{ fontSize: { xs: '2.1rem', sm: '2.4rem' } }}>
              {isCountdown ? '...' : copy.title}
            </Typography>
            <Typography sx={{ opacity: 0.85 }}>{isCountdown ? 'esperá un instante' : copy.subtitle}</Typography>
          </>
        )}
      </Stack>
    </Button>
  )
}