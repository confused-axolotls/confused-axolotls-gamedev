import { PhysicalObject } from './PhysicalObject'
import { Bullet } from './Bullet'
import type { WorldSettings } from './types'

export class Enemy extends PhysicalObject {
  static readonly width = 20
  static readonly height = 40

  private readonly step = 2
  private readonly ySpeedAcceleration = 0.1
  private readonly ySpeedMax = 10

  private bullet: Bullet | null = null
  private ySpeed = this.ySpeedAcceleration
  private isGrounded = false

  constructor(worldSettings: WorldSettings) {
    const x = Math.round(Math.random() * worldSettings.width)
    super(x, 0, Enemy.width, Enemy.height, worldSettings)
  }

  draw() {
    super.draw()
    this.bullet?.draw()
  }

  getBullet() {
    return this.bullet
  }

  fire() {
    if (this.bullet) {
      this.bullet.updateState()
      if (
        this.bullet.getLeftEdge() <= 0 ||
        this.bullet.getRightEdge() >= this.worldSettings.width
      ) {
        this.bullet = null
      }
    }

    if (this.bullet || Math.random() < 0.99) {
      return
    }

    this.bullet = new Bullet(this.x, this.y, this.worldSettings)
  }

  updateState(physicalObjects: PhysicalObject[]) {
    const previousBottom = this.getBottomEdge()

    this.fire()

    this.isGrounded = false

    this.ySpeed = Math.min(
      this.ySpeed + this.ySpeedAcceleration,
      this.ySpeedMax
    )

    this.y += this.ySpeed

    if (this.ySpeed <= 0) {
      return
    }

    const landingPlatform = physicalObjects.find(
      physicalObject =>
        this.intersects(physicalObject) &&
        previousBottom <= physicalObject.getTopEdge() &&
        this.getRightEdge() > physicalObject.getLeftEdge() &&
        this.getLeftEdge() < physicalObject.getRightEdge()
    )

    if (landingPlatform) {
      this.y = landingPlatform.getTopEdge() - this.height
      this.ySpeed = 0
      this.isGrounded = true
    }
  }
}
