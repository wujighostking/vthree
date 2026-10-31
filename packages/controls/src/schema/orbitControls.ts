import type { Camera } from 'three'
import type { OrbitControls } from 'three/addons/controls/OrbitControls.js'

export type OrbitControlsOptions = Partial<
  Pick<
    OrbitControls,
    | 'enableDamping'
    | 'dampingFactor'
    | 'autoRotate'
    | 'autoRotateSpeed'
    | 'enableZoom'
    | 'zoomSpeed'
    | 'enableRotate'
    | 'rotateSpeed'
    | 'enablePan'
    | 'panSpeed'
    | 'screenSpacePanning'
    | 'minDistance'
    | 'maxDistance'
    | 'minZoom'
    | 'maxZoom'
    | 'minPolarAngle'
    | 'maxPolarAngle'
    | 'minAzimuthAngle'
    | 'maxAzimuthAngle'
  >
>

export interface Options extends OrbitControlsOptions {
  camera: Camera
  domElement?: HTMLElement

  target?: [number, number, number]
}
