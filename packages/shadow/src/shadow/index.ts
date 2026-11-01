import { OrthographicCamera, PCFShadowMap, type Object3D, type WebGLRenderer } from 'three'

import type { Options, ShadowCameraOptions, ShadowLight } from '../schema'

export class Shadow {
  readonly renderer: WebGLRenderer
  readonly light: ShadowLight

  private readonly casters: Object3D[]
  private readonly receivers: Object3D[]

  constructor(options: Options) {
    const {
      renderer,
      light,
      casters = [],
      receivers = [],
      type = PCFShadowMap,
      mapSize = [1024, 1024],
      bias = 0,
      normalBias = 0,
      radius,
      intensity,
      camera,
    } = options

    this.renderer = renderer
    this.light = light
    this.casters = Array.isArray(casters) ? casters : [casters]
    this.receivers = Array.isArray(receivers) ? receivers : [receivers]

    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = type

    light.castShadow = true
    light.shadow.mapSize.set(...mapSize)
    light.shadow.bias = bias
    light.shadow.normalBias = normalBias

    if (radius !== undefined) light.shadow.radius = radius
    if (intensity !== undefined) light.shadow.intensity = intensity

    if (camera) this.configureCamera(camera)

    this.applyShadows()
  }

  private configureCamera(camera: ShadowCameraOptions) {
    const { left, right, top, bottom, near, far } = camera
    const shadowCamera = this.light.shadow.camera

    if (near !== undefined) shadowCamera.near = near
    if (far !== undefined) shadowCamera.far = far

    if (shadowCamera instanceof OrthographicCamera) {
      if (left !== undefined) shadowCamera.left = left
      if (right !== undefined) shadowCamera.right = right
      if (top !== undefined) shadowCamera.top = top
      if (bottom !== undefined) shadowCamera.bottom = bottom
    }

    shadowCamera.updateProjectionMatrix()
  }

  private applyShadows() {
    this.casters.forEach((object) => this.setFlag(object, 'castShadow'))
    this.receivers.forEach((object) => this.setFlag(object, 'receiveShadow'))
  }

  private setFlag(object: Object3D, flag: 'castShadow' | 'receiveShadow') {
    object.traverse((child) => {
      child[flag] = true
    })
    object[flag] = true
  }
}
