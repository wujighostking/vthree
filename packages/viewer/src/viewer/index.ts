import { OrthographicCamera, PerspectiveCamera } from '@vthree/camera'
import { ArcballControls, OrbitControls } from '@vthree/controls'
import {
  AmbientLight,
  DirectionalLight,
  HemisphereLight,
  PointLight,
  RectAreaLight,
  SpotLight,
} from '@vthree/lighting'
import { Model, type ModelOptions } from '@vthree/model'
import { Raycaster } from '@vthree/raycaster'
import { WebGLRenderer } from '@vthree/renderer'
import { Scene } from '@vthree/scene'
import type { Camera, Intersection, Light, Object3D } from 'three'

import type { CameraOptions, ControlsOptions, LightingOptions, Options } from '../schema'

export class Viewer {
  private scene: Scene | undefined
  private camera: Camera | undefined
  private renderer: WebGLRenderer | undefined
  private controls: OrbitControls | ArcballControls | undefined
  private raycaster: Raycaster | undefined
  private lights: Light[] = []
  private models: Model[] = []
  private target: HTMLElement | undefined

  private handlePointerMove: ((event: MouseEvent) => void) | undefined

  private animationId = 0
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

    if (options.lights?.length) {
      this.initLights(options.lights)
    }

    if (options.models?.length) {
      this.initModels(options.models)
    }

    this.target = options.target ?? document.body
    this.addDomElement(this.target, this.renderer.domElement)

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

  getControls() {
    return this.controls
  }

  getRaycaster() {
    return this.raycaster
  }

  getLights() {
    return this.lights
  }

  getModels() {
    return this.models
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

  private initLights(lights: LightingOptions[]) {
    for (const lightOptions of lights) {
      const light = this.createLight(lightOptions)
      this.scene?.add(light)
      this.lights.push(light)
    }
  }

  private createLight(options: LightingOptions): Light {
    switch (options.type) {
      case 'directional':
        return new DirectionalLight(options)
      case 'point':
        return new PointLight(options)
      case 'spot':
        return new SpotLight(options)
      case 'hemisphere':
        return new HemisphereLight(options)
      case 'rectArea':
        return new RectAreaLight(options)
      case 'ambient':
      default:
        return new AmbientLight(options)
    }
  }

  private initModels(models: ModelOptions[]) {
    for (const modelOptions of models) {
      const model = new Model(modelOptions)
      this.scene?.add(model)
      this.models.push(model)
    }
  }

  addDomElement(target: HTMLElement, canvas: HTMLCanvasElement) {
    target.appendChild(canvas)
  }

  private initRaycaster(onPick?: (intersection?: Intersection) => void) {
    this.raycaster = new Raycaster()

    const raycaster = this.raycaster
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
    if (!this.scene || !this.camera || !this.renderer) return

    this.controls?.update()
    this.renderer.render(this.scene, this.camera)
  }

  resize() {
    if (!this.renderer || !this.camera) return

    const width = this.target?.clientWidth ?? window.innerWidth
    const height = this.target?.clientHeight ?? window.innerHeight

    if (!width || !height) return

    this.renderer.setSize(width, height)

    if (this.camera instanceof PerspectiveCamera) {
      this.camera.aspect = width / height
      this.camera.updateProjectionMatrix()
    } else if (this.camera instanceof OrthographicCamera) {
      const aspect = width / height
      const frustumHeight = this.camera.top - this.camera.bottom
      this.camera.left = (-frustumHeight * aspect) / 2
      this.camera.right = (frustumHeight * aspect) / 2
      this.camera.updateProjectionMatrix()
    }

    this.render()
  }

  loop() {
    this.stop()
    this.tick()
  }

  stop() {
    cancelAnimationFrame(this.animationId)
    this.animationId = 0
  }

  destroys() {
    if (this.destroyed) return
    this.destroyed = true

    this.stop()

    if (this.handlePointerMove) {
      this.renderer?.domElement?.removeEventListener('pointermove', this.handlePointerMove)
      this.handlePointerMove = undefined
    }

    this.renderer?.domElement?.remove()
    this.controls?.dispose()
    this.renderer?.dispose()
    this.scene?.destroys()

    this.scene = undefined
    this.camera = undefined
    this.renderer = undefined
    this.controls = undefined
    this.raycaster = undefined
    this.lights = []
    this.models = []
  }

  private tick = () => {
    this.render()
    this.animationId = requestAnimationFrame(this.tick)
  }
}
