import { useState, useEffect, useRef, useCallback } from 'react'

const GAME_DURATION = 5 * 60 // 5 minutes in seconds
const COUNTDOWN_MESSAGES = ['Preparados', 'Listos', 'Ya']

export function useGameLogic() {
  const [gameState, setGameState] = useState('idle') // idle | countdown | playing | finished
  const [countdownMessage, setCountdownMessage] = useState(null)
  const [clicks, setClicks] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION)
  const [showCongrats, setShowCongrats] = useState(false)
  const [record, setRecord] = useState(() => {
    const saved = localStorage.getItem('clicker-record')
    return saved ? parseInt(saved, 10) : 0
  })

  const gameTimerRef = useRef(null)
  const countdownTimerRef = useRef(null)

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearInterval(gameTimerRef.current)
      clearTimeout(countdownTimerRef.current)
    }
  }, [])

  const endGame = useCallback((finalClicks) => {
    clearInterval(gameTimerRef.current)
    setGameState('finished')
    if (finalClicks > record) {
      setRecord(finalClicks)
      localStorage.setItem('clicker-record', String(finalClicks))
      setShowCongrats(true)
    }
  }, [record])

  const startPlaying = useCallback(() => {
    setGameState('playing')
    setClicks(0)
    setTimeLeft(GAME_DURATION)

    gameTimerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(gameTimerRef.current)
          // Use functional update to get the latest clicks value
          setClicks((currentClicks) => {
            setRecord((currentRecord) => {
              if (currentClicks > currentRecord) {
                localStorage.setItem('clicker-record', String(currentClicks))
                setShowCongrats(true)
                return currentClicks
              }
              return currentRecord
            })
            return currentClicks
          })
          setGameState('finished')
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }, [])

  const startGame = useCallback(() => {
    if (gameState !== 'idle' && gameState !== 'finished') return
    setGameState('countdown')
    setCountdownMessage(null)

    let step = 0
    const showNext = () => {
      if (step < COUNTDOWN_MESSAGES.length) {
        setCountdownMessage(COUNTDOWN_MESSAGES[step])
        step++
        countdownTimerRef.current = setTimeout(showNext, 1000)
      } else {
        setCountdownMessage(null)
        startPlaying()
      }
    }
    // Small initial delay so state settles before first message
    countdownTimerRef.current = setTimeout(showNext, 100)
  }, [gameState, startPlaying])

  const handleClick = useCallback(() => {
    if (gameState === 'playing') {
      setClicks((c) => c + 1)
    }
  }, [gameState])

  const dismissCongrats = useCallback(() => {
    setShowCongrats(false)
    setGameState('idle')
    setTimeLeft(GAME_DURATION)
    setClicks(0)
  }, [])

  const resetToIdle = useCallback(() => {
    clearInterval(gameTimerRef.current)
    clearTimeout(countdownTimerRef.current)
    setGameState('idle')
    setTimeLeft(GAME_DURATION)
    setClicks(0)
    setCountdownMessage(null)
    setShowCongrats(false)
  }, [])

  return {
    gameState,
    countdownMessage,
    clicks,
    timeLeft,
    record,
    showCongrats,
    startGame,
    handleClick,
    dismissCongrats,
    resetToIdle,
  }
}
