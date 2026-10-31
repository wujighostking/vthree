import { PerspectiveCamera } from '@vthree/camera'
import { ArcballControls, OrbitControls } from '@vthree/controls'
import { WebGLRenderer } from '@vthree/renderer'
import { Scene } from '@vthree/scene'
import { Camera, Object3D } from 'three'

import type { ControlsOptions, Options } from '../schema'

export class Viewer {
  private scene: Scene | undefined
  private camera: Camera | undefined
  private renderer: WebGLRenderer | undefined
  private controls: OrbitControls | ArcballControls | undefined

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

    this.setControl(options.controlsOptions)

    this.addDomElement(options.target ?? document.body, this.renderer!.domElement)

    if (options.webGLRendererOptions?.immediate) {
      this.loop()
    } else {
      this.render()
    }
  }

  add(...objects: Object3D[]) {
    this.scene?.add(...objects)
  }

  setControl(options: ControlsOptions = {}) {
    const { type = 'orbit', ...controlsOptions } = options

    switch (type) {
      case 'orbit':
        this.controls = new OrbitControls({
          camera: this.camera!,
          domElement: this.renderer!.domElement,
          ...controlsOptions,
        })
        break
      case 'arcball':
        this.controls = new ArcballControls({
          camera: this.camera!,
          domElement: this.renderer!.domElement,
          scene: this.scene ?? null,
          ...controlsOptions,
        })
        break
      default:
        break
    }
  }

  addDomElement(target: HTMLElement, canvas: HTMLCanvasElement) {
    target.appendChild(canvas)
  }

  render() {
    this.renderer?.render(this.scene!, this.camera!)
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

    this.renderer?.domElement?.remove?.()
    this.controls?.dispose?.()
    this.renderer?.dispose?.()
    this.scene?.destroys?.()

    this.scene = undefined
    this.camera = undefined
    this.renderer = undefined
    this.controls = undefined
    this.destroyed = false
  }
}
