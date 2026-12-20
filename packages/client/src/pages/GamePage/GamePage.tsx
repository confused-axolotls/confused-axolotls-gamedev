import { useEffect, useRef } from 'react'
import { Game } from '@/game/Game'

export const GamePage = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvasCtx = canvasRef.current?.getContext('2d')

    if (!canvasCtx) {
      throw new Error('Canvas нет!')
    }

    const game = Game.getInstance(canvasCtx)
    game.start()

    return () => {
      game.clear()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        display: 'block',
      }}></canvas>
  )
}
