import type { Camera, Scene } from 'three'
import type { ArcballControls } from 'three/addons/controls/ArcballControls.js'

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
