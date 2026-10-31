import { PerspectiveCamera } from '@vthree/camera'
import { WebGLRenderer } from '@vthree/renderer'
import { Scene } from '@vthree/scene'
import { Camera } from 'three'

import { Options } from '../schema'

export class Viewer {
  private scene: Scene
  private camera: Camera
  private renderer: WebGLRenderer
  private animationId: number = 0

  constructor(options: Options = {}) {
    this.scene = new Scene(options.sceneOptions)
    this.camera = new PerspectiveCamera(options.cameraOptions)
    this.renderer = new WebGLRenderer({
      ...options.webGLRendererOptions,
      antialias: true,
    })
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
