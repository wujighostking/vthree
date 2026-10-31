import { PerspectiveCamera } from '@vthree/camera'
import { WebGLRenderer } from '@vthree/renderer'
import { Scene } from '@vthree/scene'
import { Camera } from 'three'

import { Options } from '../schema'

export class Viewer {
  private scene: Scene | undefined
  private camera: Camera | undefined
  private renderer: WebGLRenderer | undefined
  private animationId: number = 0
  private destroyed = false

  constructor(options: Options = {}) {
    this.scene = new Scene(options.sceneOptions)
    this.camera = new PerspectiveCamera(options.cameraOptions)

    this.renderer = new WebGLRenderer(
      (options.webGLRendererOptions = {
        ...options.webGLRendererOptions,
        antialias: true,
      }),
    )

    this.addDomElement(options.target ?? document.body, this.renderer!.domElement)

    if (options.webGLRendererOptions?.immediate) {
      this.loop()
    }
  }

  addDomElement(target: HTMLElement, canvas: HTMLCanvasElement) {
    target.appendChild(canvas)
  }

  render() {
    this.renderer!.render(this.scene!, this.camera!)
  }

  loop() {
    this.render()
    this.animationId = requestAnimationFrame(this.loop.bind(this))
  }

  stop() {
    cancelAnimationFrame(this.animationId)
  }

  destroys() {
    if (this.destroyed) return
    this.destroyed = true

    this.stop()
    this.animationId = 0

    this.renderer!.domElement.remove()
    this.renderer!.dispose()
    this.scene!.destroys()

    this.scene = undefined
    this.camera = undefined
    this.renderer = undefined
  }
}
