import { Scene as ThreeScene } from 'three'

export class Scene extends ThreeScene {
  private animationId: number = 0

  constructor() {
    super()
  }

  stop() {
    cancelAnimationFrame(this.animationId)
  }

  destroys() {
    this.stop()
  }
}
