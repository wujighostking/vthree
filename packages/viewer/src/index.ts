import { PerspectiveCamera, Scene, WebGLRenderer } from 'three'

export class Viewer {
  private scene: Scene
  private camera: PerspectiveCamera
  private renderer: WebGLRenderer
  private animationId: number = 0

  constructor() {
    this.scene = new Scene()
    this.camera = new PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
    this.renderer = new WebGLRenderer({
      antialias: true,
    })
    this.renderer.setSize(window.innerWidth, window.innerHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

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
