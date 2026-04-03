import {
  alpha,
  Box,
  Chip,
  Container,
  CssBaseline,
  Paper,
  Stack,
  Typography,
} from '@mui/material'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { ClickerButton } from './components/ClickerButton'
import { CongratulationsModal } from './components/CongratulationsModal'
import { CountdownOverlay } from './components/CountdownOverlay'
import { RecordDisplay } from './components/RecordDisplay'
import { Timer } from './components/Timer'
import { useGameLogic } from './hooks/useGameLogic'

const phaseCopy = {
  idle: {
    badge: 'Listo para empezar',
    helper: 'Presioná el botón y comenzará la cuenta regresiva de 3 segundos.',
  },
  countdown: {
    badge: 'Cuenta regresiva',
    helper: 'Preparados, Listos, Ya. El cronómetro arranca cuando desaparece el último mensaje.',
  },
  playing: {
    badge: 'Partida activa',
    helper: 'Tenés 5 minutos para hacer la mayor cantidad de clicks posible.',
  },
  finished: {
    badge: 'Tiempo agotado',
    helper: 'Si querés intentarlo otra vez, presioná el botón central para reiniciar.',
  },
}

const theme = createTheme({
  palette: {
    primary: {
      main: '#0f766e',
      dark: '#115e59',
      light: '#d9f3ef',
    },
    secondary: {
      main: '#f97316',
      dark: '#c2410c',
      light: '#ffedd5',
    },
    background: {
      default: '#f7efe4',
      paper: '#fffaf3',
    },
    text: {
      primary: '#17322d',
      secondary: '#556b66',
    },
  },
  shape: {
    borderRadius: 28,
  },
  typography: {
    fontFamily: 'Work Sans, sans-serif',
    h1: {
      fontFamily: 'Space Grotesk, sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.04em',
    },
    h2: {
      fontFamily: 'Space Grotesk, sans-serif',
      fontWeight: 700,
      letterSpacing: '-0.03em',
    },
    h3: {
      fontFamily: 'Space Grotesk, sans-serif',
      fontWeight: 700,
    },
    button: {
      fontFamily: 'Space Grotesk, sans-serif',
      fontWeight: 700,
      textTransform: 'none',
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background:
            'radial-gradient(circle at top left, rgba(15, 118, 110, 0.18), transparent 28%), radial-gradient(circle at bottom right, rgba(249, 115, 22, 0.16), transparent 24%), #f7efe4',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
})

function App() {
  const {
    phase,
    countdownMessage,
    clicks,
    timeLeft,
    record,
    previousRecord,
    showCongrats,
    startGame,
    registerClick,
    dismissCongrats,
  } = useGameLogic()

  const copy = phaseCopy[phase]

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {countdownMessage && <CountdownOverlay message={countdownMessage} />}

      <Box
        sx={{
          minHeight: '100dvh',
          position: 'relative',
          overflow: 'hidden',
          py: { xs: 3, md: 5 },
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 36,
              right: { xs: -48, md: 72 },
              width: 180,
              height: 180,
              borderRadius: '36px',
              bgcolor: alpha('#0f766e', 0.1),
              transform: 'rotate(18deg)',
            },
            '&::after': {
              content: '""',
              position: 'absolute',
              bottom: 48,
              left: { xs: -64, md: 80 },
              width: 220,
              height: 220,
              borderRadius: '50%',
              bgcolor: alpha('#f97316', 0.12),
            },
          }}
        />

        <Container maxWidth="sm" sx={{ position: 'relative' }}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 4 },
              border: '1px solid',
              borderColor: alpha('#17322d', 0.08),
              bgcolor: alpha('#fffaf3', 0.82),
              backdropFilter: 'blur(18px)',
              boxShadow: '0 24px 60px rgba(23, 50, 45, 0.12)',
            }}
          >
            <Stack spacing={4} alignItems="center">
              <Stack spacing={1.5} alignItems="center" textAlign="center">
                <Chip
                  label={copy.badge}
                  color={phase === 'playing' ? 'primary' : 'default'}
                  sx={{
                    bgcolor:
                      phase === 'playing'
                        ? alpha(theme.palette.primary.main, 0.12)
                        : alpha('#17322d', 0.06),
                    color:
                      phase === 'playing'
                        ? theme.palette.primary.dark
                        : theme.palette.text.secondary,
                    borderRadius: '999px',
                  }}
                />
                <Typography variant="overline" color="text.secondary" letterSpacing="0.28em">
                  challenge-gpt
                </Typography>
                <Typography variant="h2" sx={{ fontSize: { xs: '2.5rem', sm: '3.2rem' } }}>
                  Clicker Game
                </Typography>
                <Typography sx={{ maxWidth: 480, color: 'text.secondary' }}>
                  Botón central, cronómetro de 5 minutos, cuenta regresiva de 3 segundos y récord persistente con localStorage.
                </Typography>
              </Stack>

              <Timer timeLeft={timeLeft} isRunning={phase === 'playing'} />

              <ClickerButton
                phase={phase}
                clicks={clicks}
                onPress={phase === 'playing' ? registerClick : startGame}
              />

              <Typography
                align="center"
                sx={{
                  maxWidth: 440,
                  minHeight: 48,
                  color: 'text.secondary',
                  textWrap: 'balance',
                }}
              >
                {copy.helper}
              </Typography>

              <RecordDisplay record={record} clicks={clicks} phase={phase} />
            </Stack>
          </Paper>
        </Container>

        <CongratulationsModal
          open={showCongrats}
          newRecord={record}
          previousRecord={previousRecord}
          onClose={dismissCongrats}
        />
      </Box>
    </ThemeProvider>
  )
}

export default App
