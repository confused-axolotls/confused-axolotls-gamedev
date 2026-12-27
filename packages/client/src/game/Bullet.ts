import { PhysicalObject } from './PhysicalObject'
import type { WorldSettings } from './types'

type Direction = 'left' | 'right'

export class Bullet extends PhysicalObject {
  static readonly width = 10
  static readonly height = 2
  static readonly xSpeed = 5

  private direction: Direction

  constructor(x: number, y: number, worldSettings: WorldSettings) {
    super(x, y, Bullet.width, Bullet.height, worldSettings)
    this.direction = Math.random() > 0.5 ? 'left' : 'right'
  }

  updateState() {
    const directionMultiplier = this.direction === 'left' ? -1 : 1

    this.x += directionMultiplier * Bullet.xSpeed
  }
}
