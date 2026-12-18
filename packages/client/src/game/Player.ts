export class Player {
  private width = 32
  private height = 48
  private x = 0
  private y = 0
  private step = 10

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillRect(this.x, this.y, this.width, this.height)
  }

  erase(ctx: CanvasRenderingContext2D) {
    ctx.clearRect(this.x, this.y, this.width, this.height)
  }

  moveRight() {
    this.x = Math.min(this.x + this.step, window.innerWidth - this.width)
  }

  moveLeft() {
    this.x = Math.max(this.x - this.step, 0)
  }

  moveUp() {
    this.y = Math.max(this.y - this.step, 0)
  }

  moveDown() {
    this.y = Math.min(this.y + this.step, window.innerHeight - this.height)
  }
}
