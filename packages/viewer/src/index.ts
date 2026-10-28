import { Camera } from '@vthree/camera'
import { Renderer } from '@vthree/renderer'
import { Scene, Options as SceneOptions } from '@vthree/scene'

export interface Options {
  sceneOptions?: SceneOptions
  // camera?: CameraOptions
  // renderer?: RendererOptions
}

export class Viewer {
  private scene: Scene
  private camera: Camera
  private renderer: Renderer
  private animationId: number = 0

  constructor(options: Options = {}) {
    this.scene = new Scene(options.sceneOptions)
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
