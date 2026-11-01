import type {
  DirectionalLight,
  Object3D,
  PointLight,
  ShadowMapType,
  SpotLight,
  WebGLRenderer,
} from 'three'

export type ShadowLight = DirectionalLight | PointLight | SpotLight

export interface ShadowCameraOptions {
  left?: number
  right?: number
  top?: number
  bottom?: number
  near?: number
  far?: number
}

export interface Options {
  renderer: WebGLRenderer
  light: ShadowLight

  casters?: Object3D | Object3D[]
  receivers?: Object3D | Object3D[]

  type?: ShadowMapType
  mapSize?: [number, number]
  bias?: number
  normalBias?: number
  radius?: number
  intensity?: number

  camera?: ShadowCameraOptions
}
