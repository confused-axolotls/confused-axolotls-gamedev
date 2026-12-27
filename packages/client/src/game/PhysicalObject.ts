import type { WorldSettings } from './types'

export class PhysicalObject {
  protected x: number
  protected y: number
  protected width: number
  protected height: number
  protected xMax: number
  protected yMax: number
  protected worldSettings: WorldSettings

  constructor(
    x: number,
    y: number,
    width: number,
    height: number,
    worldSettings: WorldSettings
  ) {
    this.x = x
    this.y = y
    this.width = width
    this.height = height
    this.xMax = worldSettings.width - this.width
    this.yMax = worldSettings.height - this.height
    this.worldSettings = worldSettings
  }

  draw() {
    this.worldSettings.canvasCtx?.fillRect(
      this.x,
      this.y,
      this.width,
      this.height
    )
  }

  getLeftEdge() {
    return this.x
  }

  getTopEdge() {
    return this.y
  }

  getRightEdge() {
    return this.x + this.width
  }

  getBottomEdge() {
    return this.y + this.height
  }

  intersects(other: PhysicalObject): boolean {
    if (
      this.getBottomEdge() >= other.getTopEdge() &&
      this.getLeftEdge() <= other.getRightEdge() &&
      this.getTopEdge() <= other.getBottomEdge() &&
      this.getRightEdge() >= other.getLeftEdge()
    ) {
      return true
    }

    return false
  }
}
