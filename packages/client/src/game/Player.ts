import { PhysicalObject } from './PhysicalObject'
import type { WorldSettings } from './types'

export class Player extends PhysicalObject {
  static readonly startX = 0
  static readonly startY = 0
  static readonly width = 32
  static readonly height = 48

  private readonly step = 4
  private readonly ySpeedAcceleration = 0.1
  private readonly ySpeedMax = 10

  private ySpeed = this.ySpeedAcceleration
  private isGrounded = false

  constructor(worldSettings: WorldSettings) {
    super(
      Player.startX,
      Player.startY,
      Player.width,
      Player.height,
      worldSettings
    )
  }

  moveRight() {
    this.x = Math.min(this.x + this.step, this.xMax)
  }

  moveLeft() {
    this.x = Math.max(this.x - this.step, 0)
  }

  jump() {
    if (!this.isGrounded) {
      return
    }

    this.isGrounded = false
    this.ySpeed = -6
  }

  updateState(platforms: PhysicalObject[], bullets: (PhysicalObject | null)[]) {
    const previousBottom = this.getBottomEdge()

    const bulletIntersection = bullets.some(
      bullet => bullet && this.intersects(bullet)
    )

    if (bulletIntersection) {
      alert('Вы погибли...')
    }

    this.isGrounded = false

    this.ySpeed = Math.min(
      this.ySpeed + this.ySpeedAcceleration,
      this.ySpeedMax
    )
    this.y += this.ySpeed

    if (this.ySpeed <= 0) {
      return
    }

    const landingPlatform = platforms.find(
      platform =>
        this.intersects(platform) &&
        previousBottom <= platform.getTopEdge() &&
        this.getRightEdge() > platform.getLeftEdge() &&
        this.getLeftEdge() < platform.getRightEdge()
    )

    if (landingPlatform) {
      this.y = landingPlatform.getTopEdge() - this.height
      this.ySpeed = 0
      this.isGrounded = true
    }
  }
}
