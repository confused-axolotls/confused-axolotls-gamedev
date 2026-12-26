import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const INITIAL_SECONDS = 3

const formatSeconds = (totalSeconds: number) => {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0')
  const secs = String(totalSeconds % 60).padStart(2, '0')
  return `${mins}:${secs}`
}

export const useGameStart = () => {
  const navigate = useNavigate()
  const [secondsLeft, setSecondsLeft] = useState(INITIAL_SECONDS)
  const [isCounting, setIsCounting] = useState(false)
  const [isStarted, setIsStarted] = useState(false)

  useEffect(() => {
    if (!isCounting) return

    if (secondsLeft <= 0) {
      setIsCounting(false)
      setIsStarted(true)
      navigate('/game-playground')
      return
    }

    const timerId = window.setTimeout(() => {
      setSecondsLeft(prev => prev - 1)
    }, 1000)

    return () => window.clearTimeout(timerId)
  }, [isCounting, secondsLeft])

  const handleStart = () => {
    setSecondsLeft(INITIAL_SECONDS)
    setIsStarted(false)
    setIsCounting(true)
  }

  return {
    formattedTime: formatSeconds(secondsLeft),
    isCounting,
    isStarted,
    handleStart,
  }
}
