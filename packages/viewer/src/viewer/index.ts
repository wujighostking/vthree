import { OrthographicCamera, PerspectiveCamera } from '@vthree/camera'
import { ArcballControls, OrbitControls } from '@vthree/controls'
import { Raycaster } from '@vthree/raycaster'
import { WebGLRenderer } from '@vthree/renderer'
import { Scene } from '@vthree/scene'
import { Camera, Object3D, type Intersection } from 'three'

import type { CameraOptions, ControlsOptions, Options } from '../schema'

export class Viewer {
  private scene: Scene | undefined
  private camera: Camera | undefined
  private renderer: WebGLRenderer | undefined
  private controls: OrbitControls | ArcballControls | undefined

  private handlePointerMove: ((event: MouseEvent) => void) | undefined

  private animationId: number = 0
  private destroyed = false

  constructor(options: Options = {}) {
    this.scene = new Scene(options.sceneOptions)
    this.camera = this.createCamera(options.cameraOptions)

    this.renderer = new WebGLRenderer(
      (options.webGLRendererOptions = {
        ...options.webGLRendererOptions,
        antialias: true,
      }),
    )

    this.controls = this.createControls(options.controlsOptions)

    this.addDomElement(options.target ?? document.body, this.renderer!.domElement)

    if (options.raycaster) {
      this.initRaycaster(options.onPick)
    }

    if (options.webGLRendererOptions?.immediate) {
      this.loop()
    } else {
      this.render()
    }
  }

  private createCamera(options?: CameraOptions): Camera {
    switch (options?.type) {
      case 'orthographic':
        return new OrthographicCamera(options)
      case 'perspective':
      default:
        return new PerspectiveCamera(options)
    }
  }

  add(...objects: Object3D[]) {
    this.scene?.add(...objects)
  }

  getScene() {
    return this.scene
  }

  getCamera() {
    return this.camera
  }

  getRenderer() {
    return this.renderer
  }

  private createControls(options?: ControlsOptions): OrbitControls | ArcballControls {
    switch (options?.type) {
      case 'arcball':
        return new ArcballControls({
          camera: this.camera!,
          domElement: this.renderer!.domElement,
          scene: this.scene ?? null,
          ...options,
        })
      case 'orbit':
      default:
        return new OrbitControls({
          camera: this.camera!,
          domElement: this.renderer!.domElement,
          ...options,
        })
    }
  }

  addDomElement(target: HTMLElement, canvas: HTMLCanvasElement) {
    target.appendChild(canvas)
  }

  private initRaycaster(onPick?: (intersection?: Intersection) => void) {
    const raycaster = new Raycaster()
    const domElement = this.renderer!.domElement
    const camera = this.camera!
    const scene = this.scene!

    this.handlePointerMove = (event: MouseEvent) => {
      raycaster.setFromEvent(event, domElement, camera)
      const hit = raycaster.intersect(scene.children, true)[0]
      onPick?.(hit)
    }

    domElement.addEventListener('pointermove', this.handlePointerMove)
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

    if (this.handlePointerMove) {
      this.renderer?.domElement?.removeEventListener('pointermove', this.handlePointerMove)
      this.handlePointerMove = undefined
    }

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
