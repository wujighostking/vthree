import { Camera } from '@vthree/camera'
import { Renderer } from '@vthree/renderer'
import { Scene } from '@vthree/scene'

export class Viewer {
  private scene: Scene
  private camera: Camera
  private renderer: Renderer
  private animationId: number = 0

  constructor() {
    this.scene = new Scene()
    this.camera = new Camera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    this.renderer = new Renderer({
      antialias: true,
    })

    document.body.appendChild(this.renderer.domElement)
    this.loop()
  }

  render() {
    this.renderer.render(this.scene, this.camera)
  }

  loop() {
    this.render()
    this.animationId = requestAnimationFrame(this.loop.bind(this))
  }

  stop() {
    cancelAnimationFrame(this.animationId)
  }

  destroys() {
    this.stop()
    this.renderer.dispose()
  }
}
