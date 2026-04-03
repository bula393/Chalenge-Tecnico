import { Button, Typography } from '@mui/material'
import AdsClickIcon from '@mui/icons-material/AdsClick'

export function ClickerButton({ gameState, clicks, onStart, onClick }) {
  const isIdle = gameState === 'idle' || gameState === 'finished'
  const isPlaying = gameState === 'playing'
  const isCountdown = gameState === 'countdown'

  const handlePress = () => {
    if (isIdle) onStart()
    else if (isPlaying) onClick()
  }

  return (
    <Button
      variant="contained"
      disabled={isCountdown}
      onClick={handlePress}
      sx={{
        width: 200,
        height: 200,
        borderRadius: '50%',
        flexDirection: 'column',
        gap: 1,
        fontSize: '1.2rem',
        fontWeight: 'bold',
        boxShadow: isPlaying
          ? '0 0 0 8px rgba(25, 118, 210, 0.2), 0 6px 20px rgba(0,0,0,0.3)'
          : '0 6px 20px rgba(0,0,0,0.25)',
        transition: 'all 0.3s ease',
        bgcolor: isPlaying ? 'success.main' : 'primary.main',
        '&:hover': {
          bgcolor: isPlaying ? 'success.dark' : 'primary.dark',
          transform: 'scale(1.04)',
        },
        '&:active': {
          transform: 'scale(0.96)',
        },
        '&.Mui-disabled': {
          bgcolor: 'grey.400',
          color: 'white',
        },
      }}
    >
      {isPlaying ? (
        <>
          <AdsClickIcon sx={{ fontSize: 40 }} />
          <Typography variant="h4" fontWeight="bold" lineHeight={1}>
            {clicks}
          </Typography>
        </>
      ) : (
        <Typography variant="h6" fontWeight="bold">
          {isCountdown ? '...' : 'Click me'}
        </Typography>
      )}
    </Button>
  )
}
