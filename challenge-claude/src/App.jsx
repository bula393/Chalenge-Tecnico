import { Box, Container, Typography, CssBaseline } from '@mui/material'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { useGameLogic } from './hooks/useGameLogic'
import { Timer } from './components/Timer'
import { ClickerButton } from './components/ClickerButton'
import { CountdownOverlay } from './components/CountdownOverlay'
import { RecordDisplay } from './components/RecordDisplay'
import { CongratulationsModal } from './components/CongratulationsModal'

const theme = createTheme({
  palette: {
    background: { default: '#f0f4ff' },
  },
  typography: {
    fontFamily: '"Segoe UI", "Roboto", sans-serif',
  },
})

function App() {
  const {
    gameState,
    countdownMessage,
    clicks,
    timeLeft,
    record,
    showCongrats,
    startGame,
    handleClick,
    dismissCongrats,
  } = useGameLogic()

  const isPlaying = gameState === 'playing'
  const isCountdown = gameState === 'countdown'

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {isCountdown && <CountdownOverlay message={countdownMessage} />}
      <Container maxWidth="sm">
        <Box
          sx={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 5,
            py: 4,
          }}
        >
          {/* Title */}
          <Typography variant="h4" fontWeight="bold" color="primary" letterSpacing={2}>
            CLICKER GAME
          </Typography>

          {/* Timer */}
          <Timer timeLeft={timeLeft} active={isPlaying} />

          {/* Main button */}
          <ClickerButton
            gameState={gameState}
            clicks={clicks}
            onStart={startGame}
            onClick={handleClick}
          />

          {/* Record */}
          <RecordDisplay record={record} />

          {/* Congratulations modal */}
          <CongratulationsModal
            open={showCongrats}
            newRecord={record}
            onClose={dismissCongrats}
          />
        </Box>
      </Container>
    </ThemeProvider>
  )
}

export default App
