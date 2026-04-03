import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

const STORAGE_KEY = 'challenge-gpt-record'
const GAME_DURATION_SECONDS = 5 * 60
const COUNTDOWN_MESSAGES = ['Preparados', 'Listos', 'Ya']

function getStoredRecord() {
  if (typeof window === 'undefined') {
    return 0
  }

  const storedValue = window.localStorage.getItem(STORAGE_KEY)
  const parsed = Number.parseInt(storedValue ?? '0', 10)

  return Number.isNaN(parsed) ? 0 : parsed
}

export function useGameLogic() {
  const [phase, setPhase] = useState('idle')
  const [countdownMessage, setCountdownMessage] = useState(null)
  const [clicks, setClicks] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION_SECONDS)
  const [record, setRecord] = useState(getStoredRecord)
  const [previousRecord, setPreviousRecord] = useState(0)
  const [showCongrats, setShowCongrats] = useState(false)

  const clicksRef = useRef(0)
  const gameTimerRef = useRef(null)

  const clearGameTimer = useCallback(() => {
    if (gameTimerRef.current !== null) {
      window.clearInterval(gameTimerRef.current)
      gameTimerRef.current = null
    }
  }, [])

  const resetRound = useCallback(() => {
    clearGameTimer()
    clicksRef.current = 0
    setClicks(0)
    setTimeLeft(GAME_DURATION_SECONDS)
    setCountdownMessage(null)
  }, [clearGameTimer])

  const persistRecord = useCallback((value) => {
    window.localStorage.setItem(STORAGE_KEY, String(value))
  }, [])

  useEffect(() => {
    return () => {
      clearGameTimer()
    }
  }, [clearGameTimer])

  useEffect(() => {
    if (phase !== 'countdown') {
      return undefined
    }

    const timeoutIds = COUNTDOWN_MESSAGES.map((message, index) => {
      return window.setTimeout(() => {
        setCountdownMessage(message)
      }, index * 1000)
    })

    const startId = window.setTimeout(() => {
      clicksRef.current = 0
      setClicks(0)
      setTimeLeft(GAME_DURATION_SECONDS)
      setCountdownMessage(null)
      setPhase('playing')
    }, COUNTDOWN_MESSAGES.length * 1000)

    return () => {
      timeoutIds.forEach((timeoutId) => window.clearTimeout(timeoutId))
      window.clearTimeout(startId)
    }
  }, [phase])

  useEffect(() => {
    if (phase !== 'playing') {
      return undefined
    }

    gameTimerRef.current = window.setInterval(() => {
      setTimeLeft((currentTime) => Math.max(currentTime - 1, 0))
    }, 1000)

    return () => {
      clearGameTimer()
    }
  }, [clearGameTimer, phase])

  useEffect(() => {
    if (phase !== 'playing' || timeLeft !== 0) {
      return
    }

    clearGameTimer()
    setPhase('finished')

    const finalClicks = clicksRef.current

    if (finalClicks > record) {
      setPreviousRecord(record)
      setRecord(finalClicks)
      setShowCongrats(true)
      persistRecord(finalClicks)
    }
  }, [clearGameTimer, persistRecord, phase, record, timeLeft])

  const startGame = useCallback(() => {
    if (phase === 'countdown' || phase === 'playing') {
      return
    }

    setShowCongrats(false)
    resetRound()
    setPhase('countdown')
  }, [phase, resetRound])

  const registerClick = useCallback(() => {
    if (phase !== 'playing') {
      return
    }

    setClicks((currentClicks) => {
      const nextClicks = currentClicks + 1
      clicksRef.current = nextClicks
      return nextClicks
    })
  }, [phase])

  const dismissCongrats = useCallback(() => {
    setShowCongrats(false)
    setPhase('idle')
    resetRound()
  }, [resetRound])

  const api = useMemo(
    () => ({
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
    }),
    [
      clicks,
      countdownMessage,
      dismissCongrats,
      phase,
      previousRecord,
      record,
      registerClick,
      showCongrats,
      startGame,
      timeLeft,
    ],
  )

  return api
}