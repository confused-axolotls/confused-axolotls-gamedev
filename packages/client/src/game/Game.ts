import { Player } from './Player'

export class Game {
  private canvasCtx: CanvasRenderingContext2D
  private player: Player
  private isArrowRightPress = false
  private isArrowLeftPress = false
  private isArrowUpPress = false
  private isArrowDownPress = false
  private currentAnimationFrame = -1

  constructor(canvasCtx: CanvasRenderingContext2D) {
    this.canvasCtx = canvasCtx
    this.player = new Player()

    this.canvasCtx.canvas.width = window.innerWidth
    this.canvasCtx.canvas.height = window.innerHeight
  }

  start() {
    this.player.draw(this.canvasCtx)

    window.addEventListener('keydown', this.keyDown)
    window.addEventListener('keyup', this.keyUp)

    this.currentAnimationFrame = requestAnimationFrame(this.tick.bind(this))
  }

  clear() {
    window.removeEventListener('keydown', this.keyDown)
    window.removeEventListener('keyup', this.keyUp)
    cancelAnimationFrame(this.currentAnimationFrame)
  }

  private tick() {
    if (this.isArrowLeftPress) {
      this.player.erase(this.canvasCtx)
      this.player.moveLeft()
      this.player.draw(this.canvasCtx)
    }

    if (this.isArrowRightPress) {
      this.player.erase(this.canvasCtx)
      this.player.moveRight()
      this.player.draw(this.canvasCtx)
    }

    if (this.isArrowUpPress) {
      this.player.erase(this.canvasCtx)
      this.player.moveUp()
      this.player.draw(this.canvasCtx)
    }

    if (this.isArrowDownPress) {
      this.player.erase(this.canvasCtx)
      this.player.moveDown()
      this.player.draw(this.canvasCtx)
    }

    console.log(1)
    this.currentAnimationFrame = requestAnimationFrame(this.tick.bind(this))
  }

  private keyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowLeft':
        this.isArrowLeftPress = true
        break
      case 'ArrowRight':
        this.isArrowRightPress = true
        break
      case 'ArrowUp':
        this.isArrowUpPress = true
        break
      case 'ArrowDown':
        this.isArrowDownPress = true
        break
    }
  }

  private keyUp = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowLeft':
        this.isArrowLeftPress = false
        break
      case 'ArrowRight':
        this.isArrowRightPress = false
        break
      case 'ArrowUp':
        this.isArrowUpPress = false
        break
      case 'ArrowDown':
        this.isArrowDownPress = false
        break
    }
  }
}
