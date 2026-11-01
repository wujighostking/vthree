import type { AnimationClip, Object3D } from 'three'

export interface AnimationOptions {
  object: Object3D
  clips?: AnimationClip[]
}

export interface PlayOptions {
  loop?: boolean
  clampWhenFinished?: boolean
  timeScale?: number
  fadeIn?: number
}
