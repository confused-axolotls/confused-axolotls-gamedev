import { Enemy } from './Enemy'
import { Player } from './Player'
import { Platform } from './Platform'
import type { WorldSettings } from './types'

// сделал singleton, потому что Game может быть только 1
export class Game {
  private static instance: Game | null = null
  private worldSettings: WorldSettings = {
    width: window.innerWidth,
    height: window.innerHeight,
    canvasCtx: null,
  }
  private player: Player
  private platforms: Platform[]
  private enemies: Enemy[]
  private isArrowRightPress = false
  private isArrowLeftPress = false
  private currentAnimationFrame = -1

  private constructor(canvasCtx: CanvasRenderingContext2D) {
    this.player = new Player(this.worldSettings)
    this.worldSettings.canvasCtx = canvasCtx

    this.platforms = [
      new Platform(
        0,
        this.worldSettings.height - 10,
        this.worldSettings.width,
        10,
        this.worldSettings
      ),
      new Platform(
        600,
        this.worldSettings.height - 100,
        100,
        20,
        this.worldSettings
      ),
      new Platform(
        800,
        this.worldSettings.height - 200,
        100,
        20,
        this.worldSettings
      ),
    ]

    this.enemies = [
      new Enemy(this.worldSettings),
      new Enemy(this.worldSettings),
      new Enemy(this.worldSettings),
      new Enemy(this.worldSettings),
    ]

    this.worldSettings.canvasCtx.canvas.width = this.worldSettings.width
    this.worldSettings.canvasCtx.canvas.height = this.worldSettings.height
  }

  static getInstance(canvasCtx: CanvasRenderingContext2D) {
    if (Game.instance) {
      return Game.instance
    }

    return (Game.instance = new Game(canvasCtx))
  }

  start() {
    this.platforms.forEach(platform => platform.draw())
    this.enemies.forEach(enemy => enemy.draw())
    this.player.draw()

    window.addEventListener('keydown', this.keyDown)
    window.addEventListener('keyup', this.keyUp)

    this.currentAnimationFrame = requestAnimationFrame(this.tick.bind(this))
  }

  clear() {
    window.removeEventListener('keydown', this.keyDown)
    window.removeEventListener('keyup', this.keyUp)
    cancelAnimationFrame(this.currentAnimationFrame)

    Game.instance = null
  }

  private tick() {
    this.worldSettings.canvasCtx?.clearRect(
      0,
      0,
      this.worldSettings.canvasCtx?.canvas.width,
      this.worldSettings.canvasCtx?.canvas.height
    )

    if (this.isArrowLeftPress) this.player.moveLeft()
    if (this.isArrowRightPress) this.player.moveRight()

    this.enemies.forEach(enemy => enemy.updateState(this.platforms))
    this.player.updateState(
      this.platforms,
      this.enemies.map(enemy => enemy.getBullet())
    )

    this.draw()

    this.currentAnimationFrame = requestAnimationFrame(this.tick.bind(this))
  }

  private draw() {
    this.platforms.forEach(platform => platform.draw())
    this.enemies.forEach(enemy => enemy.draw())
    this.player.draw()
  }

  private keyDown = (e: KeyboardEvent) => {
    switch (e.code) {
      case 'ArrowLeft':
        this.isArrowLeftPress = true
        break
      case 'ArrowRight':
        this.isArrowRightPress = true
        break
      case 'Space':
        this.player.jump()
        break
    }
  }

  private keyUp = (e: KeyboardEvent) => {
    switch (e.code) {
      case 'ArrowLeft':
        this.isArrowLeftPress = false
        break
      case 'ArrowRight':
        this.isArrowRightPress = false
        break
    }
  }
}
