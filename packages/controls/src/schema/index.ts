import type { Camera, Scene } from 'three'
import type { ArcballControls } from 'three/addons/controls/ArcballControls.js'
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

export type ArcballControlsOptions = Partial<
  Pick<
    ArcballControls,
    | 'radiusFactor'
    | 'focusAnimationTime'
    | 'adjustNearFar'
    | 'scaleFactor'
    | 'dampingFactor'
    | 'wMax'
    | 'enableAnimations'
    | 'enableFocus'
    | 'enableGrid'
    | 'cursorZoom'
    | 'rotateSpeed'
    | 'enablePan'
    | 'enableRotate'
    | 'enableZoom'
    | 'minDistance'
    | 'maxDistance'
    | 'minZoom'
    | 'maxZoom'
  >
>

export interface ArcballControlsParameters extends ArcballControlsOptions {
  camera: Camera
  domElement?: HTMLElement | SVGElement | null
  scene?: Scene | null

  target?: [number, number, number]
}
